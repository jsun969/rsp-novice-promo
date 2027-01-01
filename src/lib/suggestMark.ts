import type { Answer, Verdict } from "../state/types";

/** The main question counts as much as this many follow-ups or big Os. */
const MAIN_WEIGHT = 3;

const CREDIT: Record<Verdict, number> = { got: 1, hint: 0.5, partly: 0.5, "partly-hint": 0.25, missed: 0 };

export const isVerdict = (value: unknown): value is Verdict => typeof value === "string" && Object.hasOwn(CREDIT, value);

/** The mark to suggest for one question, from 1 to 10, or null before any part is judged. Only a reference for the mentor. */
export function suggestMark(answer: Answer | undefined): number | null {
  if (!answer) return null;
  let earned = 0;
  let judged = 0;
  const count = (verdict: Verdict | undefined, weight: number) => {
    if (!verdict) return;
    judged += weight;
    earned += weight * CREDIT[verdict];
  };
  count(answer.main, MAIN_WEIGHT);
  for (const verdict of Object.values(answer.why)) count(verdict, 1);
  for (const verdict of Object.values(answer.cost ?? {})) count(verdict, 1);
  return judged ? Math.max(1, Math.round((earned / judged) * 10)) : null;
}
