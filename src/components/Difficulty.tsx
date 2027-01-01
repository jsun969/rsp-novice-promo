import High from "lucide-solid/icons/signal-high";
import Low from "lucide-solid/icons/signal-low";
import Medium from "lucide-solid/icons/signal-medium";
import { Dynamic } from "solid-js/web";
import type { Difficulty as Level } from "../data/types";
import styles from "./Difficulty.module.css";

const LEVELS: Record<Level, { label: string; icon: typeof Low }> = {
  easy: { label: "Easy", icon: Low },
  medium: { label: "Medium", icon: Medium },
  hard: { label: "Hard", icon: High },
};

export function Difficulty(props: { level: Level }) {
  return (
    <span class={styles.difficulty} data-level={props.level} title="Difficulty">
      <Dynamic component={LEVELS[props.level].icon} />
      {LEVELS[props.level].label}
    </span>
  );
}
