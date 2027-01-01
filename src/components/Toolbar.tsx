import Dices from "lucide-solid/icons/dices";
import Eye from "lucide-solid/icons/eye";
import EyeOff from "lucide-solid/icons/eye-off";
import Scale from "lucide-solid/icons/scale";
import { Show } from "solid-js";
import { SET_DIFFICULTY } from "../data/difficulty";
import { setDifficulty, setHush, state } from "../state/interview";
import { Button } from "./Button";
import { Clock } from "./Clock";
import { OverallMark } from "./OverallMark";
import { SetDifficulty } from "./SetDifficulty";
import styles from "./Toolbar.module.css";

export function Toolbar(props: { onBalance: () => void; onRegenerate: () => void }) {
  const hushLabel = () => (state.hush ? "Show answers" : "Hide answers");
  return (
    <div class={styles.toolbar}>
      <Clock />
      <div class={styles.difficulty}>
        <SetDifficulty />
        <Button
          disabled={setDifficulty() === SET_DIFFICULTY}
          onClick={props.onBalance}
          aria-label="Balance"
          title="Change unanswered questions until the set is balanced"
        >
          <Scale />
          <span>Balance</span>
        </Button>
      </div>
      <OverallMark />
      <div class={styles.actions}>
        <Button onClick={() => setHush(!state.hush)} aria-label={hushLabel()} title={hushLabel()}>
          <Show when={state.hush} fallback={<EyeOff />}>
            <Eye />
          </Show>
          <span>{hushLabel()}</span>
        </Button>
        <Button onClick={props.onRegenerate} aria-label="New set" title="New set">
          <Dices />
          <span>New set</span>
        </Button>
      </div>
    </div>
  );
}
