import Gauge from "lucide-solid/icons/gauge";
import { createEffect, on } from "solid-js";
import { MAX_DIFFICULTY, SET_DIFFICULTY } from "../data/difficulty";
import { BUMP, play } from "../lib/motion";
import { setDifficulty } from "../state/interview";
import styles from "./SetDifficulty.module.css";

/** Average difficulty of the current questions, compared with a newly generated set. */
export function SetDifficulty() {
  let value!: HTMLElement;
  const balance = () => {
    const gap = setDifficulty() - SET_DIFFICULTY;
    return gap === 0 ? "balanced" : gap > 0 ? "harder" : "easier";
  };
  createEffect(on(setDifficulty, () => void play(value, BUMP, { duration: 300 }), { defer: true }));

  return (
    <p class={styles.difficulty} data-balance={balance()}>
      <Gauge />
      <span>
        Set difficulty <b ref={value}>{setDifficulty().toFixed(2)}</b> of {MAX_DIFFICULTY},{" "}
        {balance() === "balanced" ? "balanced" : `${balance()} than a new set`}
      </span>
    </p>
  );
}
