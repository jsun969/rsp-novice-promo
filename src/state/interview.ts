import { batch, createEffect, createRoot, createSignal } from "solid-js";
import { createStore, produce, unwrap } from "solid-js/store";
import { getQuestion } from "../data/questions";
import type { ChecklistSection } from "../data/types";
import { averageDifficulty, balanceSlots, extraSlot, newSlots, swapQuestion } from "../lib/picker";
import { parseReport } from "../lib/importReport";
import { buildReport, downloadJson, reportFilename } from "../lib/report";
import { suggestMark } from "../lib/suggestMark";
import { askConfirm } from "./confirm";
import { freshState, loadState, saveState } from "./storage";
import type { Answer, Part, Tab, Verdict } from "./types";
import { dismissUndo, offerUndo } from "./undo";

const [state, setState] = createStore(loadState());
export { state };

// Stringifying reads every field, so any change saves.
createRoot(() => createEffect(() => saveState(state)));

/* ---------- Derived ---------- */

export const markOf = (questionId: string) => state.answers[questionId]?.mark ?? 0;
export const verdictOf = (questionId: string, part: Part) => {
  const answer = state.answers[questionId];
  return part === "main" ? answer?.main : answer?.[part[0]]?.[part[1]];
};
/** Whether there is anything to clear. */
export const isAnswered = (questionId: string) => {
  const answer = state.answers[questionId];
  return Boolean(answer && (answer.mark || answer.note || suggestMark(answer) !== null));
};
/** How many parts of a question have a result, out of the main question, its follow-ups and its big Os. */
export function progressOf(questionId: string): { judged: number; total: number } {
  const { why, cost } = getQuestion(questionId);
  const parts: Part[] = ["main", ...why.map((_, i): Part => ["why", i]), ...cost.map((_, i): Part => ["cost", i])];
  return { judged: parts.filter((part) => verdictOf(questionId, part)).length, total: parts.length };
}
export const suggestedMarkOf = (questionId: string) => suggestMark(state.answers[questionId]);
export const noteOf = (questionId: string) => state.answers[questionId]?.note ?? "";

export const setDifficulty = () => averageDifficulty(state.slots);

/** Averages the mentor's own marks, each question counting equally. Suggested marks never count. */
export function overallMark(): { average: number | null; percent: number | null; marked: number } {
  const marks = state.slots.map((slot) => markOf(slot.id)).filter(Boolean);
  if (!marks.length) return { average: null, percent: null, marked: 0 };
  const total = marks.reduce((a, b) => a + b);
  return {
    average: Math.round((total * 10) / marks.length) / 10,
    percent: Math.round((total * 10) / marks.length),
    marked: marks.length,
  };
}

/* ---------- Clock ---------- */

const [now, setNow] = createSignal(Date.now());
setInterval(() => state.since && setNow(Date.now()), 1000);

export const elapsedMs = () => state.elapsed + (state.since ? Math.max(0, now() - state.since) : 0);

export function toggleClock() {
  const time = Date.now();
  setNow(time);
  setState({ elapsed: elapsedMs(), since: state.since ? null : time });
}

/* ---------- Student and checklist ---------- */

export const setName = (name: string) => setState("name", name);
export const setTab = (tab: Tab) => setState("tab", tab);
export const setHush = (hush: boolean) => setState("hush", hush);
export const setCheck = (itemId: string, done: boolean) => setState("checks", itemId, done);
export const setSection = (section: ChecklistSection, done: boolean) =>
  setState("checks", Object.fromEntries(section.items.map((item) => [item.id, done])));

/* ---------- Marking ---------- */

function updateAnswer(questionId: string, update: (answer: Answer) => void) {
  setState(
    "answers",
    produce((answers) => {
      if (!answers[questionId]) answers[questionId] = { mark: 0, why: {}, note: "" };
      update(answers[questionId]);
    }),
  );
}

export const setMark = (questionId: string, mark: number) => updateAnswer(questionId, (a) => void (a.mark = mark));
export const setNote = (questionId: string, note: string) => updateAnswer(questionId, (a) => void (a.note = note));

/** Choosing the same verdict again clears it. */
export const toggleVerdict = (questionId: string, part: Part, verdict: Verdict) =>
  updateAnswer(questionId, (a) => {
    const next = verdictOf(questionId, part) === verdict ? undefined : verdict;
    if (part === "main") {
      a.main = next;
      return;
    }
    const [group, index] = part;
    if (!a[group]) a[group] = {};
    if (next) a[group][index] = next;
    else delete a[group][index];
  });

const forgetAnswer = (questionId: string) => setState("answers", produce((answers) => void delete answers[questionId]));

/** Whether an answered question may lose its answer. Asks only when there is one. */
const mayForget = async (questionId: string, title: string, action: string) =>
  !isAnswered(questionId) ||
  askConfirm(title, `This deletes the results, mark and notes on ${getQuestion(questionId).topic}.`, action);

/** Forgets the results, mark and note. Undo restores this answer alone, so marks made elsewhere since are kept. */
export async function clearAnswer(questionId: string) {
  if (!(await mayForget(questionId, "Clear this question?", "Clear"))) return;
  const before = structuredClone(unwrap(state.answers[questionId]));
  forgetAnswer(questionId);
  offerUndo("Question cleared", getQuestion(questionId).topic, async () => {
    if (!(await mayForget(questionId, "Undo and lose new marks?", "Undo"))) return;
    setState("answers", produce((answers) => void (answers[questionId] = before)));
  });
}

/* ---------- Questions ---------- */

const answeredSlots = () => state.slots.filter((slot) => isAnswered(slot.id));
const countQuestions = (count: number) => `${count} ${count === 1 ? "question" : "questions"}`;

/** `apply` runs the change, and later its undo, for callers that have to do something around both. */
function withUndo(message: string, change: () => void, apply = (run: () => void) => run()) {
  const before = structuredClone({ slots: unwrap(state.slots), answers: unwrap(state.answers) });
  const was = setDifficulty().toFixed(2);
  apply(() => batch(change));
  const now = setDifficulty().toFixed(2);
  const detail = was === now ? `Set difficulty still ${now}` : `Set difficulty ${was} to ${now}`;
  offerUndo(message, detail, async () => {
    const returning = new Set(before.slots.map((slot) => slot.id));
    const lost = answeredSlots().filter((slot) => !returning.has(slot.id)).length;
    if (lost && !(await askConfirm("Undo and lose new marks?", `You have already marked ${countQuestions(lost)} that would go away.`, "Undo"))) return;
    // Marks made since on questions that stay are kept.
    const kept = Object.entries(unwrap(state.answers)).filter(([id]) => returning.has(id));
    apply(() => setState({ slots: before.slots, answers: { ...before.answers, ...Object.fromEntries(kept) } }));
  });
}

export async function changeQuestion(index: number) {
  const { id } = state.slots[index];
  if (!(await mayForget(id, "Change this question?", "Change question"))) return;
  withUndo("Question changed", () => {
    const others = state.slots.filter((_, i) => i !== index);
    setState("slots", index, swapQuestion(state.slots[index], others));
    forgetAnswer(id);
  });
}

/** `leave` runs once it is certain, before the question goes. */
export async function removeQuestion(index: number, leave: () => Promise<void>) {
  const { id } = state.slots[index];
  if (!(await mayForget(id, "Remove this question?", "Remove"))) return;
  await leave();
  withUndo("Question removed", () => {
    setState("slots", (slots) => slots.filter((slot) => slot.id !== id));
    forgetAnswer(id);
  });
}

/** False when the user keeps the current set. */
export async function regenerate(): Promise<boolean> {
  const answered = answeredSlots().length;
  const detail = `This deletes the results, marks and notes on ${countQuestions(answered)}.`;
  if (answered && !(await askConfirm("Replace the whole set?", detail, "New set"))) return false;
  withUndo("New set", () => setState({ slots: newSlots(state.slots.map((slot) => slot.id)), answers: {} }));
  return true;
}

/** Evens out the difficulty using only unanswered questions: the next ones first, and never the one being asked. */
export function balance(asking: number, apply: (run: () => void) => void) {
  const slots = unwrap(state.slots);
  const unanswered = [...slots.keys()].filter((i) => i !== asking && !isAnswered(slots[i].id));
  const open = [...unanswered.filter((i) => i > asking), ...unanswered.filter((i) => i < asking).reverse()];
  const balanced = balanceSlots(slots, open);
  if (!balanced) {
    offerUndo("Could not balance", "Too few unanswered questions left");
    return;
  }
  const changed = open.filter((i) => balanced[i].id !== slots[i].id);
  withUndo(
    changed.length === 1 ? "1 question changed" : `${changed.length} questions changed`,
    () => changed.forEach((i) => setState("slots", i, balanced[i])),
    apply,
  );
}

export const canAddQuestion = () => extraSlot(state.slots) !== undefined;

export function addQuestion() {
  const slot = extraSlot(state.slots);
  if (slot) setState("slots", state.slots.length, slot);
}

/* ---------- Finishing ---------- */

export function exportJson() {
  setNow(Date.now());
  downloadJson(buildReport(state, elapsedMs(), overallMark()), reportFilename(state.name));
}

const isUntouched = () =>
  !state.name.trim() && !Object.values(state.checks).some(Boolean) && !answeredSlots().length && !elapsedMs();

/** Replaces everything with an exported interview. False when the file cannot be used or the user keeps this one. */
export async function importJson(file: File): Promise<boolean> {
  const imported = parseReport(await file.text());
  if (!imported) {
    offerUndo("Could not import", "Choose a JSON file exported from this site");
    return false;
  }
  const incoming = imported.state.name || "the imported interview";
  const current = state.name.trim() ? `${state.name.trim()}'s interview` : "the interview on screen";
  const detail = `${incoming[0].toUpperCase()}${incoming.slice(1)} will take its place. Export first if you want to keep it.`;
  if (!isUntouched() && !(await askConfirm(`Replace ${current}?`, detail, "Import"))) return false;

  const before = structuredClone(unwrap(state));
  setState({ ...imported.state, tab: "interview" });
  const arrived = JSON.stringify(state.answers);
  const { missing } = imported;
  offerUndo(
    `Imported ${imported.state.name || "interview"}`,
    missing ? `${countQuestions(missing)} no longer exist${missing === 1 ? "s" : ""}` : countQuestions(state.slots.length),
    async () => {
      const marked = JSON.stringify(state.answers) !== arrived;
      if (marked && !(await askConfirm("Undo and lose new marks?", "You have marked this interview since importing it.", "Undo"))) return;
      setState(before);
    },
  );
  return true;
}

/** False when the user keeps the interview. */
export async function reset(): Promise<boolean> {
  const detail = "This deletes the name, checklist, marks and notes. Export first if you want to keep them.";
  if (!(await askConfirm("Clear everything for the next student?", detail, "Reset"))) return false;
  dismissUndo();
  setState(freshState());
  return true;
}
