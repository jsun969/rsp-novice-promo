import type { PoolId } from "../data/types";

export type Tab = "checklist" | "interview";
export type Verdict = "got" | "missed";

export interface Slot {
  pool: PoolId;
  /** Question id. */
  id: string;
  /** Questions already shown in this slot. */
  seen: string[];
  /** Added on top of the plan, so it can be removed. */
  added?: boolean;
}

export interface Answer {
  /** 1 to 10, or 0 when not marked. */
  mark: number;
  /** Verdict for each follow-up, by position. */
  why: Record<number, Verdict>;
  note: string;
}

export interface InterviewState {
  name: string;
  tab: Tab;
  /** Hide answers while sharing the screen. */
  hush: boolean;
  checks: Record<string, boolean>;
  slots: Slot[];
  /** By question id, so marks survive swapping a question out and back. */
  answers: Record<string, Answer>;
  /** Clock time banked in ms, plus the time since `since` while it runs. */
  elapsed: number;
  since: number | null;
}
