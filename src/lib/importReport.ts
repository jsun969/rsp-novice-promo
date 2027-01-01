import { CHECKLIST } from "../data/checklist";
import { PLAN } from "../data/pools";
import { QUESTIONS } from "../data/questions";
import type { Answer, InterviewState, Slot, Verdict } from "../state/types";
import { isVerdict } from "./suggestMark";

type Row = Record<string, unknown>;

const row = (value: unknown): Row => (typeof value === "object" && value !== null ? (value as Row) : {});
const rows = (value: unknown): Row[] => (Array.isArray(value) ? value.map(row) : []);
const text = (value: unknown): string => (typeof value === "string" ? value : "");

/** Results by position. Rows are found by wording, or by position when a row was reworded since the export. */
function readResults(saved: Row[], key: string, wording: string[]): Record<number, Verdict> {
  const results: Record<number, Verdict> = {};
  wording.forEach((words, i) => {
    const reworded = saved.length === wording.length && !wording.includes(text(saved[i][key]));
    const result = (saved.find((r) => r[key] === words) ?? (reworded ? saved[i] : undefined))?.result;
    if (isVerdict(result)) results[i] = result;
  });
  return results;
}

export interface ImportedReport {
  state: Omit<InterviewState, "tab" | "hush">;
  /** Questions in the file that have left the bank. */
  missing: number;
}

/** Reads a file made by `buildReport`. Undefined when it is something else, or none of its questions are left. */
export function parseReport(json: string): ImportedReport | undefined {
  let report: Row;
  try {
    report = row(JSON.parse(json));
  } catch {
    return undefined;
  }
  const interview = row(report.interview);

  const tasks = rows(report.checklist).flatMap((section) => rows(section.items));
  const checks: InterviewState["checks"] = {};
  for (const item of CHECKLIST.flatMap((section) => section.items)) {
    // Files exported before ids were added only have the wording.
    const task = tasks.find((t) => t.id === item.id) ?? tasks.find((t) => t.task === item.text);
    if (task?.done === true) checks[item.id] = true;
  }

  const slots: Slot[] = [];
  const answers: InterviewState["answers"] = {};
  const planned = [...PLAN];
  const saved = rows(interview.questions);
  for (const entry of saved) {
    const question = QUESTIONS.find((q) => q.id === entry.id) ?? QUESTIONS.find((q) => q.ask === entry.question);
    if (!question || slots.some((slot) => slot.id === question.id)) continue;

    const { id, pool } = question;
    const place = planned.indexOf(pool);
    if (place >= 0) planned.splice(place, 1);
    slots.push({ pool, id, seen: [id], ...(place < 0 && { added: true }) });

    const mark = Number(entry.mark);
    const answer: Answer = {
      mark: Number.isInteger(mark) && mark >= 1 && mark <= 10 ? mark : 0,
      why: readResults(rows(entry.followUps), "question", question.why.map(([ask]) => ask)),
      cost: readResults(rows(entry.complexity), "operation", question.cost.map(([operation]) => operation)),
      note: text(entry.notes),
    };
    if (isVerdict(entry.result)) answer.main = entry.result;
    answers[id] = answer;
  }
  if (!slots.length) return undefined;

  const minutes = Number(interview.minutes);
  return {
    state: {
      name: text(report.student),
      checks,
      slots,
      answers,
      elapsed: minutes > 0 && Number.isFinite(minutes) ? minutes * 60_000 : 0,
      since: null,
    },
    missing: saved.length - slots.length,
  };
}
