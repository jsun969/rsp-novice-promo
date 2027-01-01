import { createSignal } from "solid-js";

interface UndoOffer {
  message: string;
  detail: string;
  /** Left out when nothing happened, so there is nothing to undo. */
  undo?: () => void;
}

export const UNDO_MS = 6000;

const [undoOffer, setUndoOffer] = createSignal<UndoOffer>();
export { undoOffer };

let timer: number | undefined;

export function dismissUndo() {
  clearTimeout(timer);
  setUndoOffer(undefined);
}

export function offerUndo(message: string, detail: string, undo?: () => void) {
  clearTimeout(timer);
  setUndoOffer({ message, detail, undo });
  timer = window.setTimeout(dismissUndo, UNDO_MS);
}
