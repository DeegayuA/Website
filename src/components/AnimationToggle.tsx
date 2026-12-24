"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { setStill, systemIsStill, useStill, watchStill } from "@/lib/still";

const SeasonMenu = dynamic(() => import("@/components/SeasonMenu"), { ssr: false });

const CLICKS = 5;
const PAUSE_MS = 700; // a longer pause starts the count again

/** Turns all animations off and on. Five quick clicks open the festival looks:
    only the first of them switches, so the page does not flash. */
export function AnimationToggle() {
  const still = useStill();
  const system = useSyncExternalStore(watchStill, systemIsStill, () => false);
  // Always open on the development server, where the looks are made
  const [menu, setMenu] = useState(process.env.NODE_ENV === "development");
  const clicks = useRef({ count: 0, last: 0 });
  const button = useRef<HTMLButtonElement>(null);

  const onClick = (event: React.MouseEvent) => {
    const now = event.timeStamp;
    const count = now - clicks.current.last < PAUSE_MS ? clicks.current.count + 1 : 1;
    clicks.current = { count, last: now };
    if (count === 1) setStill(!still);
    if (count === CLICKS) {
      setStill(false);
      setMenu(true);
    }
  };

  const label = system
    ? "Animations are off in your system settings"
    : `Turn animations ${still ? "on" : "off"}`;
  const Icon = still ? Play : Pause;

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={onClick}
        onKeyDown={(event) => {
          // Holding Enter is not five clicks
          if (event.repeat && event.key === "Enter") event.preventDefault();
        }}
        className="glass-button flex h-8 w-8 touch-manipulation items-center justify-center rounded-full text-foreground/80 hover:bg-accent-soft hover:text-accent sm:h-10 sm:w-10"
        aria-label={label}
        data-tip={`${label}\n5 quick clicks: all festival looks`}
      >
        <Icon size={16} aria-hidden="true" />
      </button>
      {menu && (
        <SeasonMenu
          onClose={() => {
            setMenu(false);
            button.current?.focus();
          }}
        />
      )}
    </>
  );
}
