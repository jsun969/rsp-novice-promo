import Check from "lucide-solid/icons/check";
import X from "lucide-solid/icons/x";
import { For, Show } from "solid-js";
import { Dynamic } from "solid-js/web";
import type { Question } from "../data/types";
import { state, toggleVerdict, verdictOf } from "../state/interview";
import type { Verdict } from "../state/types";
import styles from "./WhyChain.module.css";

const VERDICTS: { value: Verdict; label: string; icon: typeof Check }[] = [
  { value: "got", label: "Got it", icon: Check },
  { value: "missed", label: "Missed", icon: X },
];

/** The follow-ups, drawn as a linked list that ends in NIL. */
export function WhyChain(props: { question: Question }) {
  return (
    <ol class={styles.chain}>
      <For each={props.question.why}>
        {([ask, reply], index) => {
          const verdict = () => verdictOf(props.question.id, index());
          return (
            <li data-verdict={verdict()}>
              <div>
                <h3><span>{ask}</span></h3>
                <Show when={!state.hush}>
                  <p>{reply}</p>
                </Show>
              </div>
              <div class={styles.judge}>
                <For each={VERDICTS}>
                  {(option) => (
                    <button
                      type="button"
                      data-value={option.value}
                      aria-pressed={verdict() === option.value}
                      onClick={() => toggleVerdict(props.question.id, index(), option.value)}
                    >
                      <Dynamic component={option.icon} />
                      {option.label}
                    </button>
                  )}
                </For>
              </div>
            </li>
          );
        }}
      </For>
      <li class={styles.nil} aria-hidden="true">NIL</li>
    </ol>
  );
}
