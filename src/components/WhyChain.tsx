import { For, Show } from "solid-js";
import type { Question } from "../data/types";
import { state, verdictOf } from "../state/interview";
import { Judge } from "./Judge";
import { VerdictIcon } from "./VerdictIcon";
import styles from "./WhyChain.module.css";

/** The follow-ups, drawn as a linked list that ends in NIL. */
export function WhyChain(props: { question: Question }) {
  return (
    <ol class={styles.chain}>
      <For each={props.question.why}>
        {([ask, reply], index) => {
          const verdict = () => verdictOf(props.question.id, ["why", index()]);
          return (
            <li data-verdict={verdict()}>
              <span class={styles.node}>
                <Show when={verdict()} keyed>
                  {(value) => <VerdictIcon verdict={value} />}
                </Show>
              </span>
              <div>
                <h3><span>{ask}</span></h3>
                <Show when={!state.hush}>
                  <p>{reply}</p>
                </Show>
              </div>
              <Judge questionId={props.question.id} part={["why", index()]} />
            </li>
          );
        }}
      </For>
      <li class={styles.nil} aria-hidden="true"><span class={styles.node} />NIL</li>
    </ol>
  );
}
