export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const EASE_OUT = "cubic-bezier(.2, .8, .3, 1)";

/** Runs a one-off animation. Resolves when it ends, or at once when the user prefers less motion. */
export async function play(el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions = {}) {
  if (prefersReducedMotion()) return;
  const animation = el.animate(keyframes, { duration: 260, easing: EASE_OUT, ...options });
  await animation.finished.catch(() => {});
}

export const scrollToElement = (el: Element) =>
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });

export const DEAL: Keyframe[] = [{ transform: "translateY(-14px) rotate(-1.2deg)", opacity: 0 }, {}];
export const RISE: Keyframe[] = [{ transform: "translateY(24px)", opacity: 0 }, {}];
export const LEAVE: Keyframe[] = [{}, { transform: "translateX(40px)", opacity: 0 }];
export const BUMP: Keyframe[] = [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }];
export const SLIDE_IN: Keyframe[] = [{ transform: "translateX(calc(100% + 24px))" }, {}];
export const SLIDE_OUT: Keyframe[] = [{}, { transform: "translateX(calc(100% + 24px))" }];
