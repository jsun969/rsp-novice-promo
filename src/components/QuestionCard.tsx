import Shuffle from "lucide-solid/icons/shuffle";
import Trash from "lucide-solid/icons/trash";
import { createEffect, on, Show } from "solid-js";
import { POOLS } from "../data/pools";
import { getQuestion } from "../data/questions";
import { DEAL, LEAVE, play, RISE } from "../lib/motion";
import { changeQuestion, removeQuestion, state } from "../state/interview";
import type { Slot } from "../state/types";
import { AnswerGuide } from "./AnswerGuide";
import { Button } from "./Button";
import { Difficulty } from "./Difficulty";
import { MarkPanel } from "./MarkPanel";
import { PoolIcon } from "./PoolIcon";
import styles from "./QuestionCard.module.css";
import { WhyChain } from "./WhyChain";

export function QuestionCard(props: { slot: Slot; index: number }) {
  let article!: HTMLElement;
  let cue!: HTMLParagraphElement;
  let leaving = false;
  const question = () => getQuestion(props.slot.id);

  const remove = async () => {
    if (leaving) return;
    leaving = true;
    await play(article, LEAVE, { duration: 200, easing: "ease-in", fill: "forwards" });
    removeQuestion(props.index);
  };

  // Deal a new card when the question is swapped, then bring up what sits under it.
  createEffect(
    on(
      () => props.slot.id,
      () => {
        void play(cue, DEAL);
        for (let el = cue.nextElementSibling; el; el = el.nextElementSibling) void play(el, RISE, { duration: 360 });
      },
      { defer: true },
    ),
  );

  return (
    <article ref={article}>
      <div class={styles.meta}>
        <h2><PoolIcon pool={props.slot.pool} />{question().topic}</h2>
        <Difficulty level={question().difficulty} />
        <p>{POOLS[props.slot.pool].minutes} min, {question().ref}</p>
        <Show when={props.slot.added}>
          <Button onClick={remove}><Trash />Remove</Button>
        </Show>
        <Button onClick={() => changeQuestion(props.index)}><Shuffle />Change question</Button>
      </div>
      <p ref={cue} class={styles.cue}>{question().ask}</p>
      <Show when={!state.hush}>
        <AnswerGuide question={question()} />
      </Show>
      <WhyChain question={question()} />
      <MarkPanel question={question()} />
    </article>
  );
}
