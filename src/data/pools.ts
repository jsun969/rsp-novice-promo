import type { PoolId } from "./types";

export const POOL_NAMES: Record<PoolId, string> = {
  code: "Their code",
  vector: "Amortised time",
  sort: "Sorting",
  ds: "Data structure",
  tough: "Tough algorithm",
  adm: "ADM topic",
  bits: "Bit manipulation",
  pattern: "Design pattern",
};

/** One interview, in the order asked. Follows references/req.txt. */
export const PLAN: PoolId[] = ["code", "code", "vector", "sort", "ds", "ds", "tough", "tough", "adm", "adm", "bits", "pattern"];

/** Pools that "Add question" draws from. */
export const EXTRA_POOLS: PoolId[] = ["tough", "ds", "adm"];
