import Dices from "lucide-solid/icons/dices";
import Eye from "lucide-solid/icons/eye";
import EyeOff from "lucide-solid/icons/eye-off";
import Pause from "lucide-solid/icons/pause";
import Play from "lucide-solid/icons/play";
import { Show } from "solid-js";
import { MIN_MINUTES } from "../data/pools";
import { elapsedMs, plannedMinutes, setHush, state, toggleClock } from "../state/interview";
import { Button } from "./Button";
import styles from "./Clock.module.css";

const twoDigits = (n: number) => String(n).padStart(2, "0");

export function Clock(props: { onRegenerate: () => void }) {
  const seconds = () => Math.floor(elapsedMs() / 1000);
  const time = () => `${twoDigits(Math.floor(seconds() / 60))}:${twoDigits(seconds() % 60)}`;
  const pace = () => {
    if (!seconds()) return `${state.slots.length} questions, about ${plannedMinutes()} min`;
    const left = Math.ceil(MIN_MINUTES - seconds() / 60);
    return left > 0 ? `${left} min until the ${MIN_MINUTES} min minimum` : `Past the ${MIN_MINUTES} min minimum`;
  };

  return (
    <div class={styles.clock}>
      <time role="timer">{time()}</time>
      <Button variant={state.since ? "outline" : "solid"} onClick={toggleClock}>
        <Show when={state.since} fallback={<Play />}>
          <Pause />
        </Show>
        {state.since ? "Pause" : state.elapsed ? "Resume" : "Start timer"}
      </Button>
      <p>{pace()}</p>
      <Button onClick={() => setHush(!state.hush)}>
        <Show when={state.hush} fallback={<EyeOff />}>
          <Eye />
        </Show>
        {state.hush ? "Show answers" : "Hide answers"}
      </Button>
      <Button onClick={props.onRegenerate}><Dices />New question set</Button>
    </div>
  );
}
