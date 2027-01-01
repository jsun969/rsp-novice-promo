import { MAX_DIFFICULTY, SET_DIFFICULTY } from "../data/difficulty";
import { setDifficulty } from "../state/interview";
import { DifficultyMeter } from "./DifficultyMeter";
import { Stat } from "./Stat";

/** Average difficulty of the current questions, compared with a newly generated set. */
export function SetDifficulty() {
  const gap = () => setDifficulty() - SET_DIFFICULTY;
  return (
    <Stat
      title="Set difficulty"
      value={setDifficulty().toFixed(2)}
      unit={`/${MAX_DIFFICULTY}`}
      note={gap() === 0 ? "Balanced" : gap() > 0 ? "Harder" : "Easier"}
      tone={gap() === 0 ? undefined : gap() > 0 ? "bad" : "good"}
    >
      <DifficultyMeter value={setDifficulty()} />
    </Stat>
  );
}
