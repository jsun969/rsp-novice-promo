import Plus from "lucide-solid/icons/plus";
import { createEffect, createSignal, For, on, onCleanup, onMount } from "solid-js";
import { play, RISE, scrollToElement } from "../lib/motion";
import { addQuestion, canAddQuestion, regenerate, state } from "../state/interview";
import { Button } from "./Button";
import styles from "./Interview.module.css";
import { QuestionCard } from "./QuestionCard";
import { Timeline } from "./Timeline";
import { Toolbar } from "./Toolbar";

export function Interview() {
  let list!: HTMLDivElement;
  const [current, setCurrent] = createSignal(0);

  /** The question being read is the last one to start above this share of the window. */
  const READING_LINE = 0.4;
  const findCurrent = () => {
    const cards = [...list.children];
    const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const index = cards.findLastIndex((card) => card.getBoundingClientRect().top < innerHeight * READING_LINE);
    setCurrent(atEnd ? cards.length - 1 : Math.max(0, index));
  };
  const jumpTo = (index: number) => scrollToElement(list.children[index]);

  onMount(() => {
    addEventListener("scroll", findCurrent, { passive: true });
    onCleanup(() => removeEventListener("scroll", findCurrent));
  });
  createEffect(on(() => state.slots.length, findCurrent));

  return (
    <>
      <div class={styles.bar}>
        <Toolbar
          onRegenerate={() => {
            regenerate();
            for (const card of list.children) void play(card, RISE, { duration: 360 });
            jumpTo(0);
          }}
        />
        <Timeline current={current()} onSelect={jumpTo} />
      </div>
      <div ref={list} class={styles.questions}>
        <For each={state.slots}>{(slot, index) => <QuestionCard slot={slot} index={index()} />}</For>
      </div>
      <div class={styles.add}>
        <Button
          disabled={!canAddQuestion()}
          onClick={() => {
            addQuestion();
            const last = state.slots.length - 1;
            void play(list.children[last], RISE, { duration: 420 });
            jumpTo(last);
          }}
        >
          <Plus />
          Add question
        </Button>
      </div>
    </>
  );
}
