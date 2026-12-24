"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig, MotionGlobalConfig } from "motion/react";
import { QualityProvider } from "@/lib/quality";
import { isStill, watchStill } from "@/lib/still";

/* MotionConfig only counts for elements that come after it changed. This switch
   counts for all of them, also when the visitor turns animations off later. */
if (typeof window !== "undefined") {
  const update = () => {
    MotionGlobalConfig.skipAnimations = isStill();
  };
  update();
  watchStill(update);
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {/* reducedMotion="user" disables Motion animations system-wide
          when the OS asks for reduced motion */}
      <MotionConfig reducedMotion="user">
        {/* Detects device capability and scales effects up/down per device */}
        <QualityProvider>{children}</QualityProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
