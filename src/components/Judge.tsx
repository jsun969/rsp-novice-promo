import { For } from "solid-js";
import { toggleVerdict, verdictOf } from "../state/interview";
import type { Part, Verdict } from "../state/types";
import styles from "./Judge.module.css";
import { VerdictIcon } from "./VerdictIcon";

const VERDICTS: { value: Verdict; label: string }[] = [
  { value: "got", label: "Got it" },
  { value: "hint", label: "Got it with a hint" },
  { value: "partly", label: "Partly" },
  { value: "partly-hint", label: "Partly with a hint" },
  { value: "missed", label: "Missed" },
];

/** How well they answered the main question, a follow-up or a big O. */
export function Judge(props: { questionId: string; part: Part }) {
  return (
    <div class={styles.judge}>
      <For each={VERDICTS}>
        {(option) => (
          <button
            type="button"
            aria-label={option.label}
            data-value={option.value}
            aria-pressed={verdictOf(props.questionId, props.part) === option.value}
            onClick={() => toggleVerdict(props.questionId, props.part, option.value)}
          >
            <VerdictIcon verdict={option.value} />
          </button>
        )}
      </For>
    </div>
  );
}
