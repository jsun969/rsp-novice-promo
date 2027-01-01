import { CHECKLIST } from "../data/checklist";
import { POOLS } from "../data/pools";
import { getQuestion } from "../data/questions";
import { averageDifficulty } from "./picker";
import type { InterviewState } from "../state/types";

export function buildReport(state: InterviewState, elapsedMs: number, averageMark: number | null) {
  return {
    student: state.name.trim(),
    exportedAt: new Date().toISOString(),
    checklist: CHECKLIST.map((section) => ({
      section: section.title,
      items: section.items.map((item) => ({ task: item.text, done: Boolean(state.checks[item.id]) })),
    })),
    interview: {
      minutes: Math.round(elapsedMs / 6000) / 10,
      averageMark,
      averageDifficulty: Math.round(averageDifficulty(state.slots) * 100) / 100,
      questions: state.slots.map((slot) => {
        const question = getQuestion(slot.id);
        const answer = state.answers[slot.id];
        return {
          type: POOLS[slot.pool].name,
          topic: question.topic,
          difficulty: question.difficulty,
          question: question.ask,
          mark: answer?.mark || null,
          followUps: question.why.map(([ask], i) => ({ question: ask, result: answer?.why[i] ?? null })),
          notes: answer?.note ?? "",
        };
      }),
    },
  };
}

export function reportFilename(name: string) {
  const slug = name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
  return `novice-promotion-${slug || "student"}.json`;
}

export function downloadJson(data: unknown, filename: string) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
