"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useInView } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Starts the animations inside (see .loop-* in globals.css) once, when the
    reader has reached them */
export function RunInView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div ref={ref} data-run={seen} className={cn("loop", className)}>
      {children}
    </div>
  );
}

/** A list of claims with one open at a time. On wide screens the open one is
    shown beside the list, on phones below its own row. Every text is in the
    HTML, so search engines and reading tools find all of them. */
export function Explorer({ items }: { items: { claim: string; panel: ReactNode }[] }) {
  const [open, setOpen] = useState(0);

  // On phones the panel above closes while the next one opens. Without the
  // correction the pressed row would jump away from the finger.
  const press = (i: number, row: HTMLElement) => {
    const before = row.getBoundingClientRect().top;
    flushSync(() => setOpen(i));
    window.scrollBy({ top: row.getBoundingClientRect().top - before, behavior: "instant" });
  };

  return (
    <div className="grid lg:grid-cols-[5fr_7fr] lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-x-14">
      {items.map(({ claim, panel }, i) => (
        <Fragment key={claim}>
          <h4 className="border-b border-line lg:col-start-1">
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`how-i-work-${i}`}
              onClick={(e) => press(i, e.currentTarget)}
              className={cn(
                "group relative flex w-full items-center justify-between gap-4 py-5 text-left text-xl leading-snug transition-colors sm:text-2xl",
                open === i ? "font-medium" : "font-light text-muted hover:text-foreground",
              )}
            >
              {claim}
              <Plus
                size={20}
                aria-hidden="true"
                className={cn("shrink-0 transition-transform duration-300 lg:hidden", open === i && "rotate-45 opacity-0")}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-foreground transition-transform duration-500",
                  open === i ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          </h4>
          <div
            id={`how-i-work-${i}`}
            data-open={open === i}
            className="how-panel py-5 max-lg:data-[open=false]:hidden lg:col-start-2 lg:row-span-full lg:py-0 lg:data-[open=false]:invisible"
          >
            {panel}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
