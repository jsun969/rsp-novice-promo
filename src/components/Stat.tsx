import { createEffect, on, type JSX } from "solid-js";
import { BUMP, play } from "../lib/motion";
import styles from "./Stat.module.css";

interface StatProps {
  value: string;
  /** Shown small after the number. */
  unit: string;
  title: string;
  note: string;
  tone?: "good" | "bad";
  /** Drawn before the number. */
  children?: JSX.Element;
}

/** A headline number for the pinned bar. */
export function Stat(props: StatProps) {
  let value!: HTMLElement;
  createEffect(on(() => props.value, () => void play(value, BUMP, { duration: 300 }), { defer: true }));

  return (
    <section class={styles.stat} data-tone={props.tone}>
      {props.children}
      <p class={styles.score}><b ref={value}>{props.value}</b>{props.unit}</p>
      <div>
        <h2>{props.title}</h2>
        <p class={styles.note}>{props.note}</p>
      </div>
    </section>
  );
}
