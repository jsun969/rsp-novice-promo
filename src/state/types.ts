import type { PoolId } from "../data/types";

export type Tab = "checklist" | "interview";
/** "hint" means they got it with help, "partly" that they missed some of it, "partly-hint" both. */
export type Verdict = "got" | "hint" | "partly" | "partly-hint" | "missed";
/** The main question, or a follow-up or big O by position. */
export type Part = "main" | ["why" | "cost", number];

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
  /** Verdict for the main question. */
  main?: Verdict;
  /** Verdict for each follow-up, by position. */
  why: Record<number, Verdict>;
  /** Verdict for each big O, by position. */
  cost?: Record<number, Verdict>;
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
