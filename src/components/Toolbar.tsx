import Dices from "lucide-solid/icons/dices";
import Eye from "lucide-solid/icons/eye";
import EyeOff from "lucide-solid/icons/eye-off";
import { Show } from "solid-js";
import { setHush, state } from "../state/interview";
import { Button } from "./Button";
import { Clock } from "./Clock";
import { OverallMark } from "./OverallMark";
import { SetDifficulty } from "./SetDifficulty";
import styles from "./Toolbar.module.css";

export function Toolbar(props: { onRegenerate: () => void }) {
  const hushLabel = () => (state.hush ? "Show answers" : "Hide answers");
  return (
    <div class={styles.toolbar}>
      <Clock />
      <SetDifficulty />
      <OverallMark />
      <div class={styles.actions}>
        <Button onClick={() => setHush(!state.hush)} aria-label={hushLabel()} title={hushLabel()}>
          <Show when={state.hush} fallback={<EyeOff />}>
            <Eye />
          </Show>
          <span>{hushLabel()}</span>
        </Button>
        <Button onClick={props.onRegenerate} aria-label="New question set" title="New question set">
          <Dices />
          <span>New question set</span>
        </Button>
      </div>
    </div>
  );
}
