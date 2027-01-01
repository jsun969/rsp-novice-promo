import { For, Show } from "solid-js";
import type { Question } from "../data/types";
import { state, verdictOf } from "../state/interview";
import { Judge } from "./Judge";
import styles from "./WhyChain.module.css";

/** The follow-ups, drawn as a linked list that ends in NIL. */
export function WhyChain(props: { question: Question }) {
  return (
    <ol class={styles.chain}>
      <For each={props.question.why}>
        {([ask, reply], index) => (
          <li data-verdict={verdictOf(props.question.id, ["why", index()])}>
            <div>
              <h3><span>{ask}</span></h3>
              <Show when={!state.hush}>
                <p>{reply}</p>
              </Show>
            </div>
            <Judge questionId={props.question.id} part={["why", index()]} />
          </li>
        )}
      </For>
      <li class={styles.nil} aria-hidden="true">NIL</li>
    </ol>
  );
}
