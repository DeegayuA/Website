"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useStill } from "@/lib/still";

/**
 * Buttery inertial scrolling via Lenis, plus eased anchor navigation.
 * Disabled entirely under reduced motion (native scroll remains).
 */
export function SmoothScroll() {
  const still = useStill();

  useEffect(() => {
    if (still) return;

    const lenis = new Lenis({ lerp: 0.115, smoothWheel: true, autoRaf: true });

    const onClick = (e: MouseEvent) => {
      // With one of these keys the visitor wants a new tab or window
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Nav links are "/#section" so they also work from sub-pages; match
      // both forms and only intercept when the anchor targets THIS page
      const anchor = (e.target as HTMLElement).closest?.('a[href*="#"]');
      // The search closes before it scrolls
      if (!anchor || anchor.closest("dialog")) return;
      const href = anchor.getAttribute("href")!;
      const [path, id] = href.split("#");
      if (!id) return;
      if (path && path !== "/" && path !== window.location.pathname) return;
      if (path === "/" && window.location.pathname !== "/") return;
      // Skip the handler for skip-to-content link — let native jump + focus work
      if (id === "main") return;
      const hash = `#${id}`;
      const target = document.getElementById(id);
      if (!target) return;
      // Capture-phase interception: stop next/link's delegated handler from
      // ALSO router.push-ing the hash (double scroll fight), then ease.
      e.preventDefault();
      e.stopPropagation();
      // Lenis leaves room for the menu by itself (scroll-padding, scroll-margin)
      lenis.scrollTo(target as HTMLElement, {
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      // Set focus on the target and update URL
      (target as HTMLElement).tabIndex = -1;
      (target as HTMLElement).focus({ preventScroll: true });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, [still]);

  return null;
}
