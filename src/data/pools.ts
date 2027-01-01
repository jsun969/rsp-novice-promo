import type { Pool, PoolId } from "./types";

export const MIN_MINUTES = 40;

export const POOLS: Record<PoolId, Pool> = {
  code: { name: "Their code", minutes: 3 },
  vector: { name: "Amortised time", minutes: 3 },
  sort: { name: "Sorting", minutes: 5 },
  ds: { name: "Data structure", minutes: 5 },
  tough: { name: "Tough algorithm", minutes: 6 },
  adm: { name: "ADM topic", minutes: 4 },
  bits: { name: "Bit manipulation", minutes: 3 },
  pattern: { name: "Design pattern", minutes: 4 },
};

/** One interview, in the order asked. Follows references/req.txt and adds up to 51 minutes. */
export const PLAN: PoolId[] = ["code", "code", "vector", "sort", "ds", "ds", "tough", "tough", "adm", "adm", "bits", "pattern"];

/** Pools that "Add question" draws from. */
export const EXTRA_POOLS: PoolId[] = ["tough", "ds", "adm"];
