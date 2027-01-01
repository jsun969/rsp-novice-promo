import { For, Show } from "solid-js";
import type { Question } from "../data/types";
import { state, verdictOf } from "../state/interview";
import styles from "./Complexity.module.css";
import { Judge } from "./Judge";

/** Each big O the student should be able to give. */
export function Complexity(props: { question: Question }) {
  return (
    <ul class={styles.complexity}>
      <For each={props.question.cost}>
        {([operation, bigO], index) => (
          <li data-verdict={verdictOf(props.question.id, ["cost", index()])}>
            <div>
              <h3><span>{operation}</span></h3>
              <Show when={!state.hush}>
                <p>{bigO}</p>
              </Show>
            </div>
            <Judge questionId={props.question.id} part={["cost", index()]} />
          </li>
        )}
      </For>
    </ul>
  );
}
