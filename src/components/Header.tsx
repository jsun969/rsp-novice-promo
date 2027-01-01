import Download from "lucide-solid/icons/download";
import ListChecks from "lucide-solid/icons/list-checks";
import MessagesSquare from "lucide-solid/icons/messages-square";
import RotateCcw from "lucide-solid/icons/rotate-ccw";
import Upload from "lucide-solid/icons/upload";
import type { JSX } from "solid-js";
import { CHECKLIST } from "../data/checklist";
import { exportJson, importJson, reset, setName, setTab, state } from "../state/interview";
import type { Tab } from "../state/types";
import { Button } from "./Button";
import styles from "./Header.module.css";

const items = CHECKLIST.flatMap((section) => section.items);

export function Header() {
  let nameInput!: HTMLInputElement;
  let filePicker!: HTMLInputElement;

  const checked = () => items.filter((item) => state.checks[item.id]).length;

  const startOver = async () => {
    if (!(await reset())) return;
    window.scrollTo({ top: 0 });
    nameInput.focus();
  };

  const importPicked = async () => {
    const file = filePicker.files?.[0];
    if (!file) return;
    const done = await importJson(file);
    // Otherwise choosing the same file again would not fire a change.
    filePicker.value = "";
    if (done) window.scrollTo({ top: 0 });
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
        <input ref={filePicker} type="file" accept=".json,application/json" hidden onChange={importPicked} />
        <Button onClick={() => filePicker.click()}><Upload />Import JSON</Button>
        <Button onClick={exportJson}><Download />Export JSON</Button>
        <Button onClick={startOver}><RotateCcw />Reset</Button>
        <nav class={styles.tabs}>
          <TabButton tab="checklist" detail={`${checked()}/${items.length}`}><ListChecks />Checklist</TabButton>
          <TabButton tab="interview"><MessagesSquare />Interview</TabButton>
        </nav>
      </div>
    </header>
  );
}

function TabButton(props: { tab: Tab; detail?: string; children: JSX.Element }) {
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
