import { hasQuestion } from "../data/questions";
import { newSlots, swapQuestion } from "../lib/picker";
import type { InterviewState, Slot } from "./types";

const KEY = "novice-promotion";

export const freshState = (): InterviewState => ({
  name: "",
  tab: "checklist",
  hush: false,
  checks: {},
  slots: newSlots(),
  answers: {},
  elapsed: 0,
  since: null,
});

/** Swaps out questions that have left the bank since the set was saved. */
function repairSlots(slots: Slot[]): Slot[] {
  const repaired = [...slots];
  slots.forEach((slot, i) => {
    if (hasQuestion(slot.id)) return;
    const others = repaired.filter((other, j) => j !== i && hasQuestion(other.id));
    repaired[i] = swapQuestion({ ...slot, seen: [] }, others);
  });
  return repaired;
}

export function loadState(): InterviewState {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as InterviewState | null;
    if (saved?.slots) return { ...saved, slots: repairSlots(saved.slots) };
  } catch {
    // Unreadable data: start again.
  }
  return freshState();
}

export const saveState = (state: InterviewState) => localStorage.setItem(KEY, JSON.stringify(state));
