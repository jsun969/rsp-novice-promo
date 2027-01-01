import { MAX_DIFFICULTY, type Difficulty as Level } from "../data/difficulty";
import styles from "./Difficulty.module.css";
import { DifficultyMeter } from "./DifficultyMeter";

export function Difficulty(props: { level: Level }) {
  return (
    <span class={styles.difficulty} data-level={props.level}>
      <DifficultyMeter value={props.level} />
      Difficulty {props.level}/{MAX_DIFFICULTY}
    </span>
  );
}
