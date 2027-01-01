import { splitProps, type ComponentProps } from "solid-js";
import styles from "./Button.module.css";

interface ButtonProps extends Omit<ComponentProps<"button">, "class"> {
  variant?: "outline" | "solid" | "danger";
}

export function Button(props: ButtonProps) {
  const [own, rest] = splitProps(props, ["variant"]);
  return <button type="button" class={`${styles.button} ${styles[own.variant ?? "outline"]}`} {...rest} />;
}
