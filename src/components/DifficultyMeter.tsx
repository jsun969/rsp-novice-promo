import { Index } from "solid-js";
import { MAX_DIFFICULTY } from "../data/difficulty";
import styles from "./DifficultyMeter.module.css";

/** Five rising bars in the current text colour. An average fills its last bar partway. */
export function DifficultyMeter(props: { value: number }) {
  return (
    <span class={styles.meter} aria-hidden="true">
      <Index each={Array.from({ length: MAX_DIFFICULTY }, (_, i) => i)}>
        {(i) => <i style={{ "--fill": Math.min(1, Math.max(0, props.value - i())) }} />}
      </Index>
    </span>
  );
}
