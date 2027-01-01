import type { JSX } from "solid-js";
import type { Verdict } from "../state/types";

const bulb = (fill: string) => (
  <>
    <path d={fill} fill="currentColor" stroke="none" />
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z" />
    <path d="M9 18h6M10 22h4" />
  </>
);

/** A bulb means they needed a hint. Half filled means they only got part of it. */
const SHAPES: Record<Verdict, () => JSX.Element> = {
  got: () => <path d="M4 12.5l5.5 5.5L20 7" stroke-width="3.2" />,
  hint: () => bulb("M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z"),
  partly: () => (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" stroke="none" />
    </>
  ),
  "partly-hint": () => bulb("M12 2a6 6 0 0 0-6 6c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5h3z"),
  missed: () => <path d="M6 6l12 12M18 6L6 18" stroke-width="3.2" />,
};

export function VerdictIcon(props: { verdict: Verdict }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      {SHAPES[props.verdict]()}
    </svg>
  );
}
