import Warning from "lucide-solid/icons/triangle-exclamation-point";
import { createEffect } from "solid-js";
import { confirmation } from "../state/confirm";
import { Button } from "./Button";
import styles from "./ConfirmDialog.module.css";

const AGREED = "agreed";

/** Shows whatever `askConfirm` is asking. Closing it any other way than the red button means no. */
export function ConfirmDialog() {
  let dialog!: HTMLDialogElement;

  createEffect(() => {
    if (!confirmation()) return;
    dialog.returnValue = "";
    dialog.showModal();
  });

  return (
    <dialog
      ref={dialog}
      class={styles.dialog}
      aria-labelledby="confirm-title"
      onClose={() => confirmation()?.resolve(dialog.returnValue === AGREED)}
    >
      <h2 id="confirm-title"><Warning />{confirmation()?.title}</h2>
      <p>{confirmation()?.detail}</p>
      <div class={styles.actions}>
        <Button onClick={() => dialog.close()}>Cancel</Button>
        <Button variant="danger" onClick={() => dialog.close(AGREED)}>{confirmation()?.action}</Button>
      </div>
    </dialog>
  );
}
