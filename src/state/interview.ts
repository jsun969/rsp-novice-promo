import { createEffect, createRoot, createSignal } from "solid-js";
import { createStore, produce, unwrap } from "solid-js/store";
import type { ChecklistSection } from "../data/types";
import { averageDifficulty, extraSlot, newSlots, swapQuestion } from "../lib/picker";
import { buildReport, downloadJson, reportFilename } from "../lib/report";
import { suggestMark, suggestOverall } from "../lib/suggestMark";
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
export const suggestedMarkOf = (questionId: string) => suggestMark(state.answers[questionId]);
export const overallMark = () => suggestOverall(state.slots.map((slot) => state.answers[slot.id]));
export const noteOf = (questionId: string) => state.answers[questionId]?.note ?? "";

export const setDifficulty = () => averageDifficulty(state.slots);

export function averageMark(): number | null {
  const marks = state.slots.map((slot) => markOf(slot.id)).filter(Boolean);
  return marks.length ? Math.round((marks.reduce((a, b) => a + b) / marks.length) * 10) / 10 : null;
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

/* ---------- Questions ---------- */

function withUndo(message: string, change: () => void) {
  const before = structuredClone({ slots: unwrap(state.slots), answers: unwrap(state.answers) });
  const was = setDifficulty().toFixed(2);
  change();
  const now = setDifficulty().toFixed(2);
  const detail = was === now ? `Set difficulty still ${now}` : `Set difficulty ${was} to ${now}`;
  offerUndo(message, detail, () => setState(before));
}

export const changeQuestion = (index: number) =>
  withUndo("Question changed", () => {
    const others = state.slots.filter((_, i) => i !== index);
    setState("slots", index, swapQuestion(state.slots[index], others));
  });

export const removeQuestion = (index: number) =>
  withUndo("Question removed", () => setState("slots", (slots) => slots.filter((_, i) => i !== index)));

export const regenerate = () =>
  withUndo("New question set", () => setState({ slots: newSlots(state.slots.map((slot) => slot.id)), answers: {} }));

export const canAddQuestion = () => extraSlot(state.slots) !== undefined;

export function addQuestion() {
  const slot = extraSlot(state.slots);
  if (slot) setState("slots", state.slots.length, slot);
}

/* ---------- Finishing ---------- */

export function exportJson() {
  setNow(Date.now());
  downloadJson(buildReport(state, elapsedMs(), averageMark()), reportFilename(state.name));
}

export function reset() {
  dismissUndo();
  setState(freshState());
}
