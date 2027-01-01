import { createEffect } from "solid-js";
import styles from "./Checkbox.module.css";

interface CheckboxProps {
  checked: boolean;
  /** Shows a dash: some, but not all, are done. */
  partial?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Checkbox(props: CheckboxProps) {
  let input!: HTMLInputElement;
  createEffect(() => {
    input.indeterminate = props.partial ?? false;
  });
  return (
    <input
      ref={input}
      type="checkbox"
      class={styles.checkbox}
      checked={props.checked}
      onChange={(e) => props.onChange(e.currentTarget.checked)}
      aria-label={props.label}
    />
  );
}
