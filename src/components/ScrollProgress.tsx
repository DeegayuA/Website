"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useStill } from "@/lib/still";

/**
 * Thin scroll-progress hairline pinned above the navbar — the one place the
 * CTA gradient reappears, tying the chrome to the ContactButton accent.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const reduced = useStill();

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--cta-1) 0%, var(--cta-2) 55%, var(--cta-3) 100%)",
      }}
    />
  );
}
