import { For, Show } from "solid-js";
import type { Question } from "../data/types";
import styles from "./AnswerGuide.module.css";

/** What a good answer covers, and the big O to expect. */
export function AnswerGuide(props: { question: Question }) {
  return (
    <div class={styles.guide}>
      <ul>
        <For each={props.question.listen}>{(point) => <li>{point}</li>}</For>
      </ul>
      <Show when={props.question.cost.length}>
        <table>
          <tbody>
            <For each={props.question.cost}>
              {([operation, bigO]) => (
                <tr>
                  <th scope="row">{operation}</th>
                  <td>{bigO}</td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </Show>
    </div>
  );
}
