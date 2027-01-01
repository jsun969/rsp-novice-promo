import { hasQuestion } from "../data/questions";
import { newSlots } from "../lib/picker";
import type { InterviewState } from "./types";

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

export function loadState(): InterviewState {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as InterviewState | null;
    // A question may have been removed from the bank since this was saved.
    if (saved?.slots?.every((slot) => hasQuestion(slot.id))) return saved;
  } catch {
    // Unreadable data: start again.
  }
  return freshState();
}

export const saveState = (state: InterviewState) => localStorage.setItem(KEY, JSON.stringify(state));
