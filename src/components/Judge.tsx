import { For } from "solid-js";
import { toggleVerdict, verdictOf } from "../state/interview";
import type { Part, Verdict } from "../state/types";
import styles from "./Judge.module.css";

const VERDICTS: { value: Verdict; label: string; title: string }[] = [
  { value: "got", label: "Got it", title: "Got it without help" },
  { value: "hint", label: "Hint", title: "Got it with a hint" },
  { value: "partly", label: "Partly", title: "Got some of it, missed some" },
  { value: "missed", label: "Missed", title: "Missed it" },
];

/** How well they answered the main question, a follow-up or a big O. */
export function Judge(props: { questionId: string; part: Part }) {
  return (
    <div class={styles.judge}>
      <For each={VERDICTS}>
        {(option) => (
          <button
            type="button"
            title={option.title}
            data-value={option.value}
            aria-pressed={verdictOf(props.questionId, props.part) === option.value}
            onClick={() => toggleVerdict(props.questionId, props.part, option.value)}
          >
            {option.label}
          </button>
        )}
      </For>
    </div>
  );
}
