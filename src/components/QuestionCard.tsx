import Eraser from "lucide-solid/icons/eraser";
import Shuffle from "lucide-solid/icons/shuffle";
import Trash from "lucide-solid/icons/trash";
import { createEffect, on, Show } from "solid-js";
import { getQuestion } from "../data/questions";
import { DEAL, LEAVE, play, RISE } from "../lib/motion";
import { changeQuestion, clearAnswer, isAnswered, removeQuestion, state, verdictOf } from "../state/interview";
import type { Slot } from "../state/types";
import { AnswerGuide } from "./AnswerGuide";
import { Button } from "./Button";
import { Complexity } from "./Complexity";
import { Difficulty } from "./Difficulty";
import { Judge } from "./Judge";
import { MarkPanel } from "./MarkPanel";
import { PoolIcon } from "./PoolIcon";
import styles from "./QuestionCard.module.css";
import { WhyChain } from "./WhyChain";

export function QuestionCard(props: { slot: Slot; index: number }) {
  let article!: HTMLElement;
  let cue!: HTMLDivElement;
  let leaving = false;
  const question = () => getQuestion(props.slot.id);

  const remove = async () => {
    if (leaving) return;
    leaving = true;
    await removeQuestion(props.index, () => play(article, LEAVE, { duration: 200, easing: "ease-in", fill: "forwards" }));
    leaving = false;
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
        <p>{question().ref}</p>
        <Button disabled={!isAnswered(question().id)} onClick={() => clearAnswer(question().id)}><Eraser />Clear</Button>
        <Show when={props.slot.added}>
          <Button onClick={remove}><Trash />Remove</Button>
        </Show>
        <Button onClick={() => changeQuestion(props.index)}><Shuffle />Change question</Button>
      </div>
      <div ref={cue} class={styles.cue} data-verdict={verdictOf(question().id, "main")}>
        <p>{question().ask}</p>
        <Judge questionId={question().id} part="main" />
      </div>
      <div class={styles.body}>
        <div>
          <Show when={!state.hush}>
            <AnswerGuide question={question()} />
          </Show>
          <WhyChain question={question()} />
        </div>
        <div class={styles.side}>
          <Show when={question().cost.length}>
            <Complexity question={question()} />
          </Show>
          <MarkPanel question={question()} />
        </div>
      </div>
    </article>
  );
}
