"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { isStill, watchStill } from "@/lib/still";

/**
 * Adaptive visual-quality tiers.
 *
 * "high"   — desktop-class GPU/CPU: every effect, plus the heavy flourishes
 *            (cursor comet, hero 3D tilt, full aurora + spotlight).
 * "medium" — capable but modest: full glass + aurora, no extra per-frame work.
 * "low"    — weak/old/mobile or reduced-motion: trimmed decoration, cheap
 *            blurs, no cursor/spotlight work. Nothing is removed — it's the
 *            same layout, just rasterized for frame rate.
 *
 * The tier is also mirrored onto <html data-quality> so CSS can scale the
 * purely-decorative layers without React having to gate every element.
 *
 * The tier is a guess from the device's data. The provider then measures the
 * real frame rate. A slow page goes from "high" to "medium", and after that gets
 * useLite() and <html data-lite>: cheaper paint (less blur, no soft fields), the
 * browser's own mouse pointer and no parallax. Measuring never goes down to "low":
 * one busy moment must not take away the ink in the name or the festival movement
 * for the rest of the visit.
 */
export type QualityTier = "high" | "medium" | "low";

export function detectTier(): QualityTier {
  if (typeof window === "undefined") return "low";
  // Automated browsers (crawlers, AI agents, Lighthouse) often run software
  // WebGL yet score "high" — skip the fluid sim and flourishes for them.
  if (navigator.webdriver) return "low";
  if (isStill()) return "low";

  const fine = window.matchMedia("(pointer: fine)").matches;
  const wideEnough = window.matchMedia("(min-width: 768px)").matches;
  // Not universally supported, so treat absence as a middling 4.
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;

  let score = 0;
  if (cores >= 8) score += 2;
  else if (cores >= 4) score += 1;
  if (memory >= 8) score += 2;
  else if (memory >= 4) score += 1;
  if (fine) score += 1;
  if (wideEnough) score += 1;

  if (score >= 5) return "high";
  if (score >= 2) return "medium"; // modern phones
  return "low";
}

const SLOW_FRAME_MS = 26; // average above this means the device cannot keep up
const SAVING_FRAME_MS = 36; // up to this it may only save battery: 30 frames a second
const MEASURED_FRAMES = 40;
const CLEAR_FRAMES = 15; // twice as slow as that is clear sooner

const QualityContext = createContext<QualityTier>("low");
const LiteContext = createContext(false);

export function useQuality(): QualityTier {
  return useContext(QualityContext);
}

/** True once "medium" was measured and is still too much for this page. */
export function useLite(): boolean {
  return useContext(LiteContext);
}

export function QualityProvider({ children }: { children: React.ReactNode }) {
  // Start "low" so the server and first client paint agree (no hydration
  // mismatch); upgrade after mount once we can measure the device. Heavy
  // effects therefore enhance in progressively, never block first paint.
  const [tier, setTier] = useState<QualityTier>("low");
  const [lite, setLite] = useState(false);
  // The page was measured as slow, so it never goes (back) to "high"
  const slow = useRef(false);

  const update = useCallback(() => {
    const found = detectTier();
    const next = found === "high" && slow.current ? "medium" : found;
    setTier(next);
    document.documentElement.dataset.quality = next;
  }, []);

  useEffect(() => {
    update();

    // Re-evaluate if the user turns animations off or on, or switches pointer
    // type (e.g. plugs in a mouse, rotates a 2-in-1).
    const stop = watchStill(update);
    const pointer = window.matchMedia("(pointer: fine)");
    pointer.addEventListener("change", update);
    return () => {
      stop();
      pointer.removeEventListener("change", update);
    };
  }, [update]);

  // Measures frames once the page has settled, and again whenever it scrolls
  useEffect(() => {
    if (tier === "low") return;
    let raf = 0;
    let last = 0;
    let until = 0;
    let average = 0;
    let measured = 0;

    const frame = (now: number) => {
      average += (Math.min(now - last, 100) - average) / Math.min(++measured, MEASURED_FRAMES);
      last = now;
      if (
        (measured > MEASURED_FRAMES && average > SLOW_FRAME_MS) ||
        (measured > CLEAR_FRAMES && average > 2 * SLOW_FRAME_MS)
      ) {
        slow.current = true;
        if (tier === "high") {
          update();
        } else {
          setLite(true);
          // "slow" also takes the falling layer away (globals.css)
          document.documentElement.dataset.lite = average > SAVING_FRAME_MS ? "slow" : "";
          window.removeEventListener("scroll", onScroll);
        }
        return;
      }
      // A very slow page needs longer than `until` for enough frames
      raf = now < until || measured <= MEASURED_FRAMES ? requestAnimationFrame(frame) : 0;
    };
    const measure = (ms: number) => {
      const now = performance.now();
      until = Math.max(until, now + ms);
      if (raf) return;
      last = now;
      raf = requestAnimationFrame(frame);
    };
    const onScroll = () => measure(500);

    // Loading does not count: performance.now() starts with the page
    const start = window.setTimeout(() => {
      measure(3000);
      window.addEventListener("scroll", onScroll, { passive: true });
    }, Math.max(500, 3500 - performance.now()));
    return () => {
      window.clearTimeout(start);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [tier, update]);

  return (
    <QualityContext value={tier}>
      <LiteContext value={lite}>{children}</LiteContext>
    </QualityContext>
  );
}
