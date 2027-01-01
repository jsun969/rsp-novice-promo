import BookOpen from "lucide-solid/icons/book-open";
import Code from "lucide-solid/icons/code";
import FileText from "lucide-solid/icons/file-text";
import { For, Show } from "solid-js";
import { Dynamic } from "solid-js/web";
import { CHECKLIST } from "../data/checklist";
import { getQuestion } from "../data/questions";
import type { ChecklistItem, ChecklistSection } from "../data/types";
import { markOf, setCheck, setSection, state } from "../state/interview";
import { Checkbox } from "./Checkbox";
import styles from "./Checklist.module.css";

const ICONS: Record<ChecklistSection["icon"], typeof Code> = { book: BookOpen, code: Code, file: FileText };

export function Checklist() {
  return (
    <div class={styles.checklist}>
      <For each={CHECKLIST}>{(section) => <Section section={section} />}</For>
    </div>
  );
}

function Section(props: { section: ChecklistSection }) {
  const done = () => props.section.items.filter((item) => state.checks[item.id]).length;
  const allDone = () => done() === props.section.items.length;
  return (
    <section>
      <div class={styles.head}>
        <h2><Dynamic component={ICONS[props.section.icon]} />{props.section.title}</h2>
        <label>
          Finish all
          <Checkbox
            checked={allDone()}
            partial={done() > 0 && !allDone()}
            onChange={(checked) => setSection(props.section, checked)}
            label={`Finish all: ${props.section.title}`}
          />
        </label>
      </div>
      <For each={props.section.items}>{(item) => <Item item={item} />}</For>
    </section>
  );
}

function Item(props: { item: ChecklistItem }) {
  const done = () => state.checks[props.item.id] ?? false;
  const mark = () => {
    const slot = state.slots.find((s) => props.item.topics?.includes(getQuestion(s.id).topic));
    return slot ? markOf(slot.id) : 0;
  };
  return (
    <label class={styles.item}>
      <Checkbox checked={done()} onChange={(checked) => setCheck(props.item.id, checked)} />
      <span classList={{ [styles.done]: done() }}>{props.item.text}</span>
      <Show when={mark()}>
        <output title="Interview mark">{mark()}/10</output>
      </Show>
    </label>
  );
}
