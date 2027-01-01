import type { Answer, Verdict } from "../state/types";

/** The main question counts as much as this many follow-ups or big Os. */
const MAIN_WEIGHT = 3;

const CREDIT: Record<Verdict, number> = { got: 1, hint: 0.5, partly: 0.5, "partly-hint": 0.25, missed: 0 };

/** Share of credit earned on the judged parts, from 0 to 1, or null before any are judged. */
function share(answer: Answer | undefined): number | null {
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
  return judged ? earned / judged : null;
}

/** The mark to suggest for one question, from 1 to 10. */
export function suggestMark(answer: Answer | undefined): number | null {
  const earned = share(answer);
  return earned === null ? null : Math.max(1, Math.round(earned * 10));
}

/** The average over every judged question, each counting equally, as a whole percentage. */
export function suggestOverall(answers: (Answer | undefined)[]): { percent: number | null; judged: number } {
  const shares = answers.map(share).filter((s) => s !== null);
  const percent = shares.length ? Math.round((shares.reduce((a, b) => a + b) / shares.length) * 100) : null;
  return { percent, judged: shares.length };
}
