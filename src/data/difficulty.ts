import type { Difficulty } from "./types";

export const DIFFICULTY_POINTS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
export const MAX_DIFFICULTY = DIFFICULTY_POINTS.hard;

/** Every generated set averages exactly this, so students get equally hard interviews. */
export const SET_DIFFICULTY = 2;
