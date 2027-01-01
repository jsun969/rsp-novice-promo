import Undo from "lucide-solid/icons/undo-2";
import { Show } from "solid-js";
import { Transition } from "solid-transition-group";
import { play, SLIDE_IN, SLIDE_OUT } from "../lib/motion";
import { dismissUndo, UNDO_MS, undoOffer } from "../state/undo";
import { Button } from "./Button";
import styles from "./UndoToast.module.css";

export function UndoToast() {
  return (
    <div role="status" class={styles.corner}>
      <Transition
        onEnter={(el, done) => void play(el, SLIDE_IN, { duration: 340 }).then(done)}
        onExit={(el, done) => void play(el, SLIDE_OUT, { duration: 220, easing: "ease-in", fill: "forwards" }).then(done)}
      >
        <Show when={undoOffer()} keyed>
          {(offer) => (
            <div class={styles.toast}>
              <p>
                {offer.message}
                <small>{offer.detail}</small>
              </p>
              <Show when={offer.undo}>
                {(undo) => (
                  <Button
                    onClick={() => {
                      undo()();
                      dismissUndo();
                    }}
                  >
                    <Undo />
                    Undo
                  </Button>
                )}
              </Show>
              <div class={styles.countdown} style={{ "animation-duration": `${UNDO_MS}ms` }} />
            </div>
          )}
        </Show>
      </Transition>
    </div>
  );
}
