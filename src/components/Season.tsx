"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type CSSProperties } from "react";
import { FadeIn } from "@/components/FadeIn";
import { seasons, type Season, type SeasonKey } from "@/data/seasons";
import { LK_OFFSET_MS } from "@/lib/season";
import type { ThingName } from "@/components/SeasonThings";

/* The drawings load on their own, and only on a day that needs them */
const Thing = dynamic(() => import("@/components/SeasonThings"), { ssr: false });

const noSubscription = () => () => {};

/** Today's festival look. Undefined on ordinary days and in the server's HTML. */
export function useSeason(): Season | undefined {
  const key = useSyncExternalStore(
    noSubscription,
    () => document.documentElement.dataset.season,
    () => undefined,
  );
  return key && Object.hasOwn(seasons, key) ? seasons[key as SeasonKey] : undefined;
}

/** How deep the cable hangs at place i of n: 0 at the sides, 1 in the middle */
const depth = (i: number, n: number) => {
  const x = (i + 0.5) / n;
  return 4 * x * (1 - x);
};

/** In December the cards already show the digits of the new year */
const yearDigits = () =>
  String(new Date(Date.now() + LK_OFFSET_MS + 31 * 86_400_000).getUTCFullYear());

/** The cable across the hero with the things of the festival. Decoration only. */
export function SeasonLine({ season }: { season: Season }) {
  const { mode, things, tall } = season;
  const phoneCount = things.filter((t) => !t.startsWith("+")).length;
  const digits = yearDigits();

  return (
    <FadeIn
      afterPreload
      delay={0.3}
      y={mode === "hang" ? -28 : 0}
      className={`season season--${mode}`}
    >
      <div aria-hidden="true" style={{ "--tall": tall } as CSSProperties}>
        {mode !== "sky" && (
          <svg className="season__cable" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={mode === "hang" ? "M0 0Q50 200 100 0" : "M0 100H100"} vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        <div className="season__row">
          {things.map((entry, i) => {
            const name = entry.replace("+", "") as ThingName;
            const wideOnly = entry.startsWith("+");
            const before = things.slice(0, i);
            const phonePlace = before.filter((t) => !t.startsWith("+")).length;
            return (
              <span
                key={i}
                className={`season__thing ${wideOnly ? "hidden md:block" : "block"}`}
                style={
                  {
                    "--wide": depth(i, things.length),
                    "--phone": depth(phonePlace, phoneCount),
                    "--i": i,
                    animationDelay: `${-2.9 * i}s`,
                    animationDuration: mode === "hang" ? `${5 + (i % 3)}s` : undefined,
                  } as CSSProperties
                }
              >
                <Thing name={name} digit={digits[before.filter((t) => t === entry).length]} />
              </span>
            );
          })}
        </div>
      </div>
    </FadeIn>
  );
}
