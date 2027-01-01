import Pause from "lucide-solid/icons/pause";
import Play from "lucide-solid/icons/play";
import { Show } from "solid-js";
import { elapsedMs, state, toggleClock } from "../state/interview";
import { Button } from "./Button";
import styles from "./Clock.module.css";

const twoDigits = (n: number) => String(n).padStart(2, "0");

export function Clock() {
  const seconds = () => Math.floor(elapsedMs() / 1000);
  const time = () => `${twoDigits(Math.floor(seconds() / 60))}:${twoDigits(seconds() % 60)}`;

  return (
    <div class={styles.clock}>
      <time role="timer">{time()}</time>
      <Button variant={state.since ? "outline" : "solid"} onClick={toggleClock}>
        <Show when={state.since} fallback={<Play />}>
          <Pause />
        </Show>
        {state.since ? "Pause" : state.elapsed ? "Resume" : "Start timer"}
      </Button>
    </div>
  );
}
