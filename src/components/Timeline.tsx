import { For } from "solid-js";
import { MIN_MINUTES, POOLS } from "../data/pools";
import { getQuestion } from "../data/questions";
import { elapsedMs, markOf, plannedMinutes, state } from "../state/interview";
import { PoolIcon } from "./PoolIcon";
import { SetDifficulty } from "./SetDifficulty";
import styles from "./Timeline.module.css";

interface TimelineProps {
  current: number;
  onSelect: (index: number) => void;
}

/** One cell per question, as wide as the minutes planned for it. */
export function Timeline(props: TimelineProps) {
  const position = (minutes: number) => `${Math.min(1, minutes / plannedMinutes()) * 100}%`;
  return (
    <div class={styles.timeline}>
      <ol class={styles.strip}>
        <For each={state.slots}>
          {(slot, index) => {
            const question = () => getQuestion(slot.id);
            const mark = () => markOf(slot.id);
            return (
              <li style={{ "flex-grow": POOLS[slot.pool].minutes }}>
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
      <SetDifficulty />
      <div class={styles.playhead} style={{ left: position(elapsedMs() / 60000) }} />
      <div class={styles.minimum} style={{ left: position(MIN_MINUTES) }}>{MIN_MINUTES} min</div>
    </div>
  );
}
