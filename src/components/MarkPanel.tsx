import { createEffect, createMemo, For, on, Show } from "solid-js";
import type { Question } from "../data/types";
import { BUMP, play } from "../lib/motion";
import { markOf, noteOf, setMark, setNote, suggestedMarkOf } from "../state/interview";
import styles from "./MarkPanel.module.css";

const TICKS = Array.from({ length: 11 }, (_, i) => i || "");

/** One description for each pair of marks: 1 to 2, 3 to 4 and so on. */
const MEANINGS = [
  "Cannot explain it",
  "Knows the name, not how it works",
  "Explains how, stuck on why",
  "Explains why with a nudge",
  "Explains why without help",
];

export function MarkPanel(props: { question: Question }) {
  let output!: HTMLOutputElement;
  const mark = () => markOf(props.question.id);
  const suggested = createMemo(() => suggestedMarkOf(props.question.id));
  createEffect(on(mark, () => void play(output, BUMP, { duration: 200 }), { defer: true }));
  const meaning = () => MEANINGS[Math.ceil(mark() / 2) - 1];
  return (
    <div class={styles.panel} classList={{ [styles.marked]: mark() > 0 }}>
      <output ref={output}>{mark() || "-"}<small>/10</small></output>
      <div class={styles.slider}>
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={mark()}
          onInput={(e) => setMark(props.question.id, e.currentTarget.valueAsNumber)}
          classList={{ [styles.unset]: !mark() }}
          style={{ "--fill": `${mark() * 10}%` }}
          aria-label={`Mark for ${props.question.topic} out of 10, 0 means not marked`}
          aria-valuetext={mark() ? `${mark()}, ${meaning()}` : "Not marked"}
        />
        {/* Under the thumb there is nothing to compare, so it hides. */}
        <Show when={suggested() !== mark() && suggested()}>
          {(at) => <i class={styles.ghost} style={{ "--at": at() / 10 }} />}
        </Show>
        <div class={styles.ticks} aria-hidden="true">
          <For each={TICKS}>{(tick) => <span>{tick}</span>}</For>
        </div>
        <p>{mark() ? meaning() : "Slide to mark"}</p>
        <p class={styles.suggested}>{suggested() ? `Suggested ${suggested()}` : ""}</p>
      </div>
      <textarea
        value={noteOf(props.question.id)}
        onInput={(e) => setNote(props.question.id, e.currentTarget.value)}
        aria-label={`Notes on ${props.question.topic}`}
        placeholder="Notes"
      />
    </div>
  );
}
