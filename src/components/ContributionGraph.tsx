"use client";

import { useState } from "react";
import type { ContributionSpan } from "@/lib/github";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./SocialIcon";

/**
 * GitHub contribution calendar with a view for every year. Sundays and Sri
 * Lankan public holidays have a border, and work on these days stands out
 * (.day-sunday and .day-holiday in globals.css).
 */

const DAY_MS = 86_400_000;

/* Ramp in the site's own accent, magenta into violet */
const LEVELS = [
  "bg-foreground/[0.08]",
  "bg-[#B600A8]/25",
  "bg-[#B600A8]/50",
  "bg-[#7621B0]/75",
  "bg-[#7621B0]",
];

/* UTC everywhere: the dates are plain calendar days, not moments */
const longDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const shortMonth = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

const number = (n: number) => n.toLocaleString("en-GB");
const plural = (n: number, word: string) => `${number(n)} ${word}${n === 1 ? "" : "s"}`;

interface Day {
  count: number | null;
  date: Date;
  holiday?: string;
}

export function ContributionGraph({
  spans,
  githubUrl,
}: {
  spans: ContributionSpan[];
  githubUrl: string;
}) {
  const [shown, setShown] = useState(0);
  const { label, start, days: counts, holidays, total } = spans[shown];

  const first = Date.parse(start);
  const days: Day[] = counts.map((count, i) => {
    const date = new Date(first + i * DAY_MS);
    return { count, date, holiday: holidays[date.toISOString().slice(0, 10)] };
  });

  // Quarters of the active days, as on GitHub: one very busy day must not
  // make all the others look pale
  const active = days.filter((d) => d.count);
  const sorted = active.map((d) => d.count!).sort((a, b) => a - b);
  const steps = [0.25, 0.5, 0.75].map((q) => sorted[Math.floor(q * sorted.length)]);
  const level = (count: number) =>
    count === 0 ? 0 : 1 + steps.filter((s) => count > s).length;

  const offset = days[0].date.getUTCDay(); // empty places before the first day
  const weekTotals: number[] = [];
  days.forEach((d, i) => {
    const week = Math.floor((offset + i) / 7);
    weekTotals[week] = (weekTotals[week] ?? 0) + (d.count ?? 0);
  });

  const stats: [number, string][] = [
    [active.length, "active days"],
    [active.filter((d) => d.date.getUTCDay() === 0).length, "on Sundays"],
    [active.filter((d) => d.holiday).length, "on holidays"],
    [Math.max(...weekTotals), "best week"],
    [sorted.at(-1) ?? 0, "busiest day"],
  ];

  // Two halves: side by side they are one calendar, on phones they stand
  // below each other, so that the cells stay large enough to have a border
  const half = Math.ceil(weekTotals.length / 2) * 7 - offset;

  return (
    <div id="github-calendar" className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-black leading-none">
            {number(total)}
          </p>
          <p className="mt-1.5 text-sm text-muted">contributions on GitHub</p>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`@${githubUrl.split("/").pop()}: see the contributions on GitHub`}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slab px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-slab-fg transition-transform duration-300 ease-out hover:scale-[1.04] active:scale-95"
        >
          <SocialIcon name="github" size={14} />
          @{githubUrl.split("/").pop()}
        </a>
      </div>

      <div role="group" aria-label="Period" className="mb-5 flex flex-wrap gap-1.5">
        {spans.map((span, i) => (
          <button
            key={span.label}
            type="button"
            aria-pressed={i === shown}
            onClick={() => setShown(i)}
            className={cn(
              "min-h-9 rounded-full px-3 text-sm transition-colors sm:px-3.5",
              i === shown
                ? "bg-foreground font-medium text-background"
                : "text-muted ring-1 ring-inset ring-line hover:text-foreground",
            )}
          >
            {span.label}
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="flex flex-col gap-4 sm:flex-row sm:gap-[3px]">
        <Weeks days={days.slice(0, half)} offset={offset} level={level} />
        <Weeks days={days.slice(half)} offset={0} level={level} second />
      </div>
      <p className="sr-only">
        {label}: {plural(total, "contribution")} on {plural(active.length, "day")}, {stats[1][0]} of
        them Sundays and {stats[2][0]} of them public holidays in Sri Lanka.
      </p>

      <div
        aria-hidden="true"
        className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted"
      >
        <span className="flex items-center gap-1">
          <span className="mr-1">Less</span>
          {LEVELS.map((c) => (
            <span key={c} className={cn("h-2.5 w-2.5 rounded-[2px]", c)} />
          ))}
          <span className="ml-1">More</span>
        </span>
        <span className="flex items-center gap-2">
          <span data-active="" className="day-holiday h-3 w-3 rounded-[2px]" />
          Active on a public holiday
        </span>
        <span className="flex items-center gap-2">
          <span data-active="" className={cn("day-sunday h-3 w-3 rounded-[2px]", LEVELS[3])} />
          Active on a Sunday
        </span>
        <span className="flex items-center gap-2">
          <span className="day-holiday h-3 w-3 rounded-[2px]" />
          <span className="day-sunday h-3 w-3 rounded-[2px]" />
          Not active
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-5 border-t border-line pt-4 sm:grid-cols-5">
        {stats.map(([value, name]) => (
          <div key={name} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-xs text-muted">{name}</dt>
            <dd className="text-xl font-black leading-none">{number(value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Weeks({
  days,
  offset,
  level,
  second,
}: {
  days: Day[];
  offset: number;
  level: (count: number) => number;
  second?: boolean;
}) {
  const columns = Math.ceil((offset + days.length) / 7);
  const months = days.flatMap(({ date }, i) =>
    date.getUTCDate() === 1
      ? [{ name: shortMonth.format(date), column: Math.floor((offset + i) / 7) }]
      : [],
  );

  return (
    // The first half also carries the names of the weekdays (31 px)
    <div
      className="flex min-w-0 gap-[3px]"
      style={{ flex: `${columns} 1 ${second ? 0 : 31}px` }}
    >
      <div
        className={cn(
          "mr-1 grid w-6 shrink-0 grid-rows-7 gap-[2px] pt-4 text-right text-[10px] text-muted sm:gap-[3px]",
          second && "sm:hidden",
        )}
      >
        {["Sun", "", "", "Wed", "", "", "Sat"].map((name, i) => (
          <span key={i} className="flex items-center justify-end leading-[0]">
            {name}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative h-4 text-[10px] text-muted">
          {months.map(({ name, column }) => (
            <span
              key={name}
              className="absolute top-0 leading-none"
              style={{ left: `${(column / columns) * 100}%` }}
            >
              {name}
            </span>
          ))}
        </div>
        <div
          className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {days.map(({ count, date, holiday }, i) => (
            <span
              key={date.getTime()}
              title={
                count === null
                  ? undefined
                  : `${plural(count, "contribution")} on ${longDate.format(date)}${holiday ? `, ${holiday}` : ""}`
              }
              style={i === 0 ? { gridRowStart: offset + 1 } : undefined}
              data-active={count ? "" : undefined}
              className={cn(
                "aspect-square rounded-[2px]",
                count === null ? "opacity-40" : LEVELS[level(count)],
                holiday ? "day-holiday" : date.getUTCDay() === 0 && "day-sunday",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
