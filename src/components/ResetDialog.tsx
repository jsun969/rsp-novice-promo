import RotateCcw from "lucide-solid/icons/rotate-ccw";
import { Button } from "./Button";
import styles from "./ResetDialog.module.css";

interface ResetDialogProps {
  ref: HTMLDialogElement;
  onConfirm: () => void;
}

export function ResetDialog(props: ResetDialogProps) {
  let dialog!: HTMLDialogElement;
  const setRef = (el: HTMLDialogElement) => {
    dialog = el;
    // Solid turns a `ref` prop into a callback.
    (props.ref as unknown as (el: HTMLDialogElement) => void)(el);
  };
  const confirm = () => {
    dialog.close();
    props.onConfirm();
  };

  return (
    <dialog ref={setRef} class={styles.dialog} aria-labelledby="reset-title">
      <h2 id="reset-title">Clear everything for the next student?</h2>
      <p>This deletes the name, checklist, marks and notes. Export first if you want to keep them.</p>
      <div class={styles.actions}>
        <Button onClick={() => dialog.close()}>Cancel</Button>
        <Button variant="danger" onClick={confirm}><RotateCcw />Reset</Button>
      </div>
    </dialog>
  );
}
