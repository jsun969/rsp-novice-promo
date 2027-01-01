import { For } from "solid-js";
import type { Question } from "../data/types";
import styles from "./AnswerGuide.module.css";

/** What a good answer covers. */
export function AnswerGuide(props: { question: Question }) {
  return (
    <ul class={styles.guide}>
      <For each={props.question.listen}>{(point) => <li>{point}</li>}</For>
    </ul>
  );
}
