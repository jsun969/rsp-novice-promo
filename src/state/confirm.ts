import { createSignal } from "solid-js";

interface Confirmation {
  title: string;
  detail: string;
  /** Label of the button that goes ahead. */
  action: string;
  resolve: (agreed: boolean) => void;
}

// Kept after it is settled, so the dialog still has its text while it fades out.
const [confirmation, setConfirmation] = createSignal<Confirmation>();
export { confirmation };

/** Asks before something is lost. Resolves to whether to go ahead. */
export const askConfirm = (title: string, detail: string, action: string) =>
  new Promise<boolean>((resolve) => setConfirmation({ title, detail, action, resolve }));
