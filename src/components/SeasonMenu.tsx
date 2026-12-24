"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { seasons, type SeasonKey } from "@/data/seasons";
import { todaysLook } from "@/lib/season";
import { useSeasonKey } from "@/components/Season";
import { cn } from "@/lib/utils";

const keys = Object.keys(seasons) as SeasonKey[];
const SECONDS = 8; // for each look in "Play all"

/** Puts a look on the page until the next load. Nothing is stored. */
function show(key: SeasonKey | undefined) {
  const { dataset } = document.documentElement;
  if (key) dataset.season = key;
  else delete dataset.season;
  window.dispatchEvent(new Event("season"));
}

const day = (date: string, month = true) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: month ? "short" : undefined, timeZone: "UTC" });

/** The next two times of a look, for example "15 to 21 Jun" */
function dates(key: SeasonKey) {
  const own = (window.seasonDays ?? []).filter(([name]) => name === key);
  const all = own
    .filter((a) => !own.some((b) => b !== a && b[1] <= a[1] && a[2] <= b[2])) // a main day inside its festival
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([, first, last]) =>
      first === last ? day(first) : `${day(first, first.slice(5, 7) !== last.slice(5, 7))} to ${day(last)}`,
    );
  return [...new Set(all)].slice(0, 2).join(", ") || "next year"; // the fixed days are in the list twice
}

/** All festival looks to try out. Five clicks on the animation button open it
    (AnimationToggle.tsx). Closing it brings back the look of today. */
export default function SeasonMenu({ onClose }: { onClose: () => void }) {
  const look = useSeasonKey();
  const [playing, setPlaying] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Only the home page has the looks, at its top
  const pick = (key: SeasonKey) => {
    if (pathname !== "/") router.push("/");
    window.scrollTo({ top: 0 });
    show(key);
  };

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const now = document.documentElement.dataset.season as SeasonKey;
      show(keys[(keys.indexOf(now) + 1) % keys.length]);
    }, SECONDS * 1000);
    return () => clearInterval(id);
  }, [playing]);

  // From the button that opened it, the keyboard goes on in the menu. On the
  // development server nobody opened it, so the focus stays where it is.
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (document.activeElement !== document.body) panel.current?.focus();
  }, []);

  const close = () => {
    show(todaysLook());
    onClose();
  };

  const button = "glass-button shrink-0 rounded-full px-3 py-1.5 text-left hover:text-accent";
  return createPortal(
    <section
      ref={panel}
      tabIndex={-1}
      aria-label="Festival looks"
      onKeyDown={(event) => event.key === "Escape" && close()}
      className="fixed bottom-4 left-1/2 z-[95] w-[min(52rem,calc(100vw-1.5rem))] -translate-x-1/2 rounded-3xl bg-panel p-3 text-sm shadow-xl ring-1 ring-[var(--line)] outline-none"
    >
      <div className="flex items-center justify-between gap-3 pl-1">
        <p>
          <strong className="font-semibold">Festival looks of Sri Lanka.</strong>{" "}
          <span className="text-muted">Each look appears on its own dates every year.</span>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close, back to the look of today"
          data-tip="Close, back to today"
          className="glass-button flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:text-accent"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-2 flex gap-2 max-md:overflow-x-auto max-md:p-1.5 md:flex-wrap">
        <button
          type="button"
          className={cn(button, "font-semibold")}
          onClick={() => {
            if (!playing) pick(keys[0]);
            setPlaying(!playing);
          }}
        >
          {playing ? "■ Stop" : "▶ Play all"}
        </button>
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={look === key}
            className={cn(button, "aria-pressed:outline-2 aria-pressed:outline-foreground")}
            onClick={() => {
              setPlaying(false);
              pick(key);
            }}
          >
            {seasons[key].name} <small className="text-muted">{dates(key)}</small>
          </button>
        ))}
      </div>
    </section>,
    document.body,
  );
}
