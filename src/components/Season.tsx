"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type CSSProperties } from "react";
import { FadeIn } from "@/components/FadeIn";
import { seasons, type Season, type SeasonKey } from "@/data/seasons";
import { festivalYear } from "@/lib/season";
import type { ThingName } from "@/components/SeasonThings";

/* The drawings load on their own, and only on a day that needs them */
const Thing = dynamic(() => import("@/components/SeasonThings"), { ssr: false });

/* The date decides the look before the first paint. Only the menu with all looks
   changes it later (SeasonMenu.tsx), with this event. */
const subscribe = (changed: () => void) => {
  window.addEventListener("season", changed);
  return () => window.removeEventListener("season", changed);
};

export const useSeasonKey = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.season,
    () => undefined,
  );

/** Today's festival look. Undefined on ordinary days and in the server's HTML. */
export function useSeason(): Season | undefined {
  const key = useSeasonKey();
  return key && Object.hasOwn(seasons, key) ? seasons[key as SeasonKey] : undefined;
}

/** How deep the cable hangs at place i of n: 0 at the sides, 1 in the middle */
const depth = (i: number, n: number) => {
  const x = (i + 0.5) / n;
  return 4 * x * (1 - x);
};

/** The cable across the hero with the things of the festival. Decoration only. */
export function SeasonLine({ season }: { season: Season }) {
  const { mode, things, tall } = season;
  const phoneCount = things.filter((t) => !t.startsWith("+")).length;
  const digits = String(festivalYear());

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
            <defs>
              <radialGradient id="season-hot">
                <stop stopColor="#FFF7E0" />
                <stop offset="0.45" stopColor="#FFF7E0" stopOpacity="0.55" />
                <stop offset="1" stopColor="#FFF7E0" stopOpacity="0" />
              </radialGradient>
            </defs>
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
                    "--odd": i % 3,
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

/* Even steps that never repeat, so the pieces are spread out without clumps */
const spread = (i: number, step: number) => (i * step) % 1;

/** Snow, petals, paper, sparks or rain in the hero. --z is the distance: 0 is far
    away, 1 is near. Only the near ones pass in front of the name. */
export function SeasonFall({ season }: { season: Season }) {
  const { falls, way = "drift" } = season;
  const pieces = Array.from({ length: 40 }, (_, i) => ({ i, z: spread(i, 0.7549) }));

  return [false, true].map((near) => (
    <FadeIn
      key={String(near)}
      afterPreload
      y={0}
      duration={1.4}
      className={`fall fall--${way} ${near ? "z-[1]" : ""}`}
    >
      {pieces
        .filter(({ z }) => z > 0.76 === near)
        .map(({ i, z }) => (
          <span
            key={i}
            aria-hidden="true"
            className={i < 18 ? "block" : "hidden md:block"}
            style={{ "--x": spread(i, 0.618), "--z": z, "--n": spread(i, 0.5698) } as CSSProperties}
          >
            <Thing name={falls[i % falls.length]} />
          </span>
        ))}
    </FadeIn>
  ));
}
