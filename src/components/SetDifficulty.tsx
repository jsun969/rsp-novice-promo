import { createEffect, on } from "solid-js";
import { MAX_DIFFICULTY, SET_DIFFICULTY } from "../data/difficulty";
import { BUMP, play } from "../lib/motion";
import { setDifficulty } from "../state/interview";
import { DifficultyMeter } from "./DifficultyMeter";
import styles from "./SetDifficulty.module.css";

const VERDICTS = { balanced: "Balanced", harder: "Harder", easier: "Easier" };

/** Average difficulty of the current questions, compared with a newly generated set. */
export function SetDifficulty() {
  let value!: HTMLElement;
  const balance = () => {
    const gap = setDifficulty() - SET_DIFFICULTY;
    return gap === 0 ? "balanced" : gap > 0 ? "harder" : "easier";
  };
  createEffect(on(setDifficulty, () => void play(value, BUMP, { duration: 300 }), { defer: true }));

  return (
    <section class={styles.difficulty} data-balance={balance()}>
      <DifficultyMeter value={setDifficulty()} />
      <p class={styles.score}><b ref={value}>{setDifficulty().toFixed(2)}</b>/{MAX_DIFFICULTY}</p>
      <div>
        <h2>Set difficulty</h2>
        <p class={styles.verdict}>{VERDICTS[balance()]}</p>
      </div>
    </section>
  );
}
