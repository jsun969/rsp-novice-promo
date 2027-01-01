import { createMemo } from "solid-js";
import { overallMark, state } from "../state/interview";
import { Stat } from "./Stat";

/** The mentor's own marks so far, as one percentage. */
export function OverallMark() {
  const overall = createMemo(overallMark);
  return (
    <Stat
      title="Overall mark"
      value={overall().percent?.toString() ?? "-"}
      unit="%"
      note={`${overall().marked} of ${state.slots.length} questions`}
    />
  );
}
