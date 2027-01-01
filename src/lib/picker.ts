import { DIFFICULTY_POINTS, SET_DIFFICULTY } from "../data/difficulty";
import { EXTRA_POOLS, PLAN } from "../data/pools";
import { getQuestion, QUESTIONS } from "../data/questions";
import type { PoolId } from "../data/types";
import type { Slot } from "../state/types";

const randomFrom = <T>(list: T[]): T | undefined => list[Math.floor(Math.random() * list.length)];

/** A random question whose topic no other slot uses, preferring ones not in `avoid`. */
function pick(pool: PoolId, others: readonly Slot[], avoid: readonly string[]): string | undefined {
  const topics = new Set(others.map((s) => getQuestion(s.id).topic));
  const open = QUESTIONS.filter((q) => q.pool === pool && !topics.has(q.topic));
  const unseen = open.filter((q) => !avoid.includes(q.id));
  return randomFrom(unseen.length ? unseen : open)?.id;
}

export const averageDifficulty = (slots: readonly Slot[]) =>
  slots.reduce((sum, slot) => sum + DIFFICULTY_POINTS[getQuestion(slot.id).difficulty], 0) / slots.length;

const DRAWS = 1000;

/**
 * A set that averages SET_DIFFICULTY. Whole sets are drawn until one fits, so every balanced set is possible.
 * Reuses questions from `avoid` only when the rest cannot balance, and returns the closest set if nothing can.
 */
export function newSlots(avoid: readonly string[] = []): Slot[] {
  let closest: Slot[] = [];
  let closestGap = Infinity;
  for (const skip of avoid.length ? [avoid, []] : [[]]) {
    for (let i = 0; i < DRAWS; i++) {
      const slots = drawSlots(skip);
      const gap = Math.abs(averageDifficulty(slots) - SET_DIFFICULTY);
      if (gap === 0) return slots;
      if (gap < closestGap) [closest, closestGap] = [slots, gap];
    }
  }
  return closest;
}

function drawSlots(avoid: readonly string[]): Slot[] {
  const slots: Slot[] = [];
  for (const pool of PLAN) {
    const id = pick(pool, slots, avoid);
    if (!id) throw new Error(`Not enough topics in pool: ${pool}`);
    slots.push({ pool, id, seen: [id] });
  }
  return slots;
}

/** Another question for the same slot. Nothing repeats until every option has been shown. */
export function swapQuestion(slot: Slot, others: readonly Slot[]): Slot {
  let seen = slot.seen;
  let id = pick(slot.pool, others, seen);
  if (!id || seen.includes(id)) {
    seen = [slot.id];
    id = pick(slot.pool, others, seen) ?? slot.id;
  }
  return { ...slot, id, seen: [...seen, id] };
}

/** An extra question, or undefined when every topic is already in use. */
export function extraSlot(slots: readonly Slot[]): Slot | undefined {
  const options = EXTRA_POOLS.flatMap((pool): Slot[] => {
    const id = pick(pool, slots, []);
    return id ? [{ pool, id, seen: [id], added: true }] : [];
  });
  return randomFrom(options);
}
