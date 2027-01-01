import { For } from "solid-js";
import { getQuestion } from "../data/questions";
import { markOf, state } from "../state/interview";
import { PoolIcon } from "./PoolIcon";
import styles from "./Timeline.module.css";

interface TimelineProps {
  current: number;
  onSelect: (index: number) => void;
}

/** One cell per question, showing its mark. */
export function Timeline(props: TimelineProps) {
  return (
    <ol class={styles.strip}>
      <For each={state.slots}>
        {(slot, index) => {
          const question = () => getQuestion(slot.id);
          const mark = () => markOf(slot.id);
          return (
            <li>
              <button
                type="button"
                classList={{ [styles.marked]: mark() > 0 }}
                onClick={() => props.onSelect(index())}
                aria-current={props.current === index() ? "step" : undefined}
                aria-label={`Question ${index() + 1}, ${question().topic}${mark() ? `, marked ${mark()}` : ""}`}
                title={question().topic}
              >
                <PoolIcon pool={slot.pool} />
                <span>{question().short}</span>
                <b>{mark() || ""}</b>
              </button>
            </li>
          );
        }}
      </For>
    </ol>
  );
}
