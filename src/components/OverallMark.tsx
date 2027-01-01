import { createMemo } from "solid-js";
import { overallMark, state } from "../state/interview";
import { Stat } from "./Stat";

/** The calculated mark for the whole interview so far. */
export function OverallMark() {
  const overall = createMemo(overallMark);
  return (
    <Stat
      title="Overall mark"
      value={overall().percent?.toString() ?? "-"}
      unit="%"
      note={`${overall().judged} of ${state.slots.length} questions`}
    />
  );
}
