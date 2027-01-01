export type PoolId = "code" | "vector" | "sort" | "ds" | "tough" | "adm" | "bits" | "pattern";

export type Difficulty = "easy" | "medium" | "hard";

export interface Pool {
  name: string;
  /** Minutes to allow for one question. */
  minutes: number;
}

export interface Question {
  id: string;
  pool: PoolId;
  /** Never asked twice in one interview. */
  topic: string;
  /** Timeline label. */
  short: string;
  difficulty: Difficulty;
  /** Read aloud to the student. */
  ask: string;
  /** What a good answer covers. */
  listen: string[];
  /** [operation, big O] */
  cost: [string, string][];
  /** [follow-up, expected answer] */
  why: [string, string][];
  ref: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  /** Interview topics whose mark shows beside this item. */
  topics?: string[];
}

export interface ChecklistSection {
  title: string;
  icon: "book" | "code" | "file";
  items: ChecklistItem[];
}
