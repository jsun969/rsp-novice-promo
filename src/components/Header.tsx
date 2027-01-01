import Download from "lucide-solid/icons/download";
import ListChecks from "lucide-solid/icons/list-checks";
import MessagesSquare from "lucide-solid/icons/messages-square";
import RotateCcw from "lucide-solid/icons/rotate-ccw";
import type { JSX } from "solid-js";
import { CHECKLIST } from "../data/checklist";
import { averageMark, exportJson, reset, setName, setTab, state } from "../state/interview";
import type { Tab } from "../state/types";
import { Button } from "./Button";
import styles from "./Header.module.css";
import { ResetDialog } from "./ResetDialog";

const items = CHECKLIST.flatMap((section) => section.items);

export function Header() {
  let nameInput!: HTMLInputElement;
  let dialog!: HTMLDialogElement;

  const checked = () => items.filter((item) => state.checks[item.id]).length;
  const average = () => {
    const mark = averageMark();
    return mark === null ? "" : `your avg ${mark}`;
  };

  const startOver = () => {
    reset();
    window.scrollTo({ top: 0 });
    nameInput.focus();
  };

  return (
    <header class={styles.header}>
      <div class={styles.inner}>
        <h1>Novice promotion</h1>
        <input
          ref={nameInput}
          class={styles.name}
          value={state.name}
          onInput={(e) => setName(e.currentTarget.value)}
          aria-label="Student name"
          placeholder="Student name"
          autocomplete="off"
          maxLength={80}
        />
        <Button onClick={exportJson}><Download />Export JSON</Button>
        <Button onClick={() => dialog.showModal()}><RotateCcw />Reset</Button>
        <nav class={styles.tabs}>
          <TabButton tab="checklist" detail={`${checked()}/${items.length}`}><ListChecks />Checklist</TabButton>
          <TabButton tab="interview" detail={average()}><MessagesSquare />Interview</TabButton>
        </nav>
      </div>
      <ResetDialog ref={dialog} onConfirm={startOver} />
    </header>
  );
}

function TabButton(props: { tab: Tab; detail: string; children: JSX.Element }) {
  const open = () => {
    setTab(props.tab);
    window.scrollTo({ top: 0 });
  };
  return (
    <button type="button" onClick={open} aria-current={state.tab === props.tab ? "page" : undefined}>
      {props.children} <span>{props.detail}</span>
    </button>
  );
}
