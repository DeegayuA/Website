"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLite, useQuality } from "@/lib/quality";
import { useStill } from "@/lib/still";

/**
 * Subtle scroll parallax — the wrapped block drifts a few px against scroll
 * so section headings move at a different rate than their bodies. Pure
 * transform (compositor-only). Still under reduced motion and on slow pages.
 */
export function ParallaxDrift({
  children,
  distance = 26,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useStill();
  const tier = useQuality();
  const lite = useLite();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const still = reduced || tier === "low" || lite;

  return (
    <motion.div ref={ref} style={still ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
