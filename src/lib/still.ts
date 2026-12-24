import { useSyncExternalStore } from "react";

/* Nothing on the page moves when the visitor's system asks for less motion, or
   when the visitor pressed the button beside the theme button. The script in
   layout.tsx sets <html data-still> before the first paint. */

/** Must match the key in layout.tsx */
const STILL_KEY = "animations-off";
const LESS_MOTION = "(prefers-reduced-motion: reduce)";

export const systemIsStill = () => window.matchMedia(LESS_MOTION).matches;

export const isStill = () => systemIsStill() || "still" in document.documentElement.dataset;

export function setStill(still: boolean) {
  document.documentElement.toggleAttribute("data-still", still);
  try {
    if (still) window.localStorage.setItem(STILL_KEY, "1");
    else window.localStorage.removeItem(STILL_KEY);
  } catch {
    // The browser blocks all site data: the choice then lasts until the next load
  }
  window.dispatchEvent(new Event("still"));
}

/** Calls `changed` when the system setting or the button changes */
export function watchStill(changed: () => void) {
  const system = window.matchMedia(LESS_MOTION);
  system.addEventListener("change", changed);
  window.addEventListener("still", changed);
  return () => {
    system.removeEventListener("change", changed);
    window.removeEventListener("still", changed);
  };
}

/** True when nothing may move. Always false in the server's HTML. */
export const useStill = () => useSyncExternalStore(watchStill, isStill, () => false);
