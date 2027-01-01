import { createMemo, For, Show } from "solid-js";
import { getQuestion } from "../data/questions";
import { isAnswered, markOf, progressOf, state } from "../state/interview";
import { PoolIcon } from "./PoolIcon";
import styles from "./Timeline.module.css";

interface TimelineProps {
  current: number;
  onSelect: (index: number) => void;
}

/** One cell per question, showing how much of it is answered and its mark. */
export function Timeline(props: TimelineProps) {
  return (
    <ol class={styles.strip}>
      <For each={state.slots}>
        {(slot, index) => {
          const question = () => getQuestion(slot.id);
          const mark = () => markOf(slot.id);
          const progress = createMemo(() => progressOf(slot.id));
          const status = () =>
            isAnswered(slot.id)
              ? `${progress().judged} of ${progress().total} parts answered, ${mark() ? `marked ${mark()}` : "no mark yet"}`
              : "not answered";
          return (
            <li>
              <button
                type="button"
                classList={{ [styles.answered]: isAnswered(slot.id) }}
                onClick={() => props.onSelect(index())}
                aria-current={props.current === index() ? "step" : undefined}
                aria-label={`Question ${index() + 1}, ${question().topic}, ${status()}`}
                title={`${question().topic}, ${status()}`}
              >
                <PoolIcon pool={slot.pool} />
                <span>{question().short}</span>
                <b>{mark() || ""}</b>
                <Show when={isAnswered(slot.id)}>
                  <i style={{ "--done": progress().judged / progress().total }} />
                </Show>
              </button>
            </li>
          );
        }}
      </For>
    </ol>
  );
}
