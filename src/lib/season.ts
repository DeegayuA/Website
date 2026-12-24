import type { SeasonKey } from "@/data/seasons";

/** One festival look and the first and last day on which the home page wears it */
export type SeasonWindow = [key: SeasonKey, first: string, last: string];

/* Festivals that follow the moon move every year. They are found by the name of
   the public holiday, with the number of days before and after it. */
const AROUND: [SeasonKey, RegExp, number, number][] = [
  ["pongal", /Pongal/, -2, 1],
  ["sivarathri", /Sivarathri/, 0, 1], // the worship goes on until the next morning
  ["eid", /^(Id-Ul-|Eid al-)/, -1, 1],
  ["vesak", /^Vesak/, -3, 3],
  ["poson", /^Poson/, -3, 3], // Poson Week, like Vesak Week
  ["esala", /^Nikini/, -9, 1], // ten nights of processions in Kandy, and one last day
  ["deepavali", /^(Deepavali|Diwali)/, -2, 0],
  ["poya", /Poya/, 0, 0],
];

const FIXED: [SeasonKey, string, string][] = [
  ["new-year", "01-01", "01-03"],
  ["independence", "02-01", "02-04"],
  ["avurudu", "04-08", "04-21"], // until people set out for work again
  ["monsoon", "06-01", "06-30"],
  ["monsoon", "10-15", "11-15"],
  ["christmas", "12-01", "12-30"],
  ["new-year", "12-31", "12-31"],
];

/** These give way to every festival on the same day */
const QUIET: SeasonKey[] = ["poya", "monsoon"];

const shift = (date: string, days: number) =>
  new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);

/** Sri Lanka is 5 hours 30 minutes ahead of UTC all year */
export const LK_OFFSET_MS = 19_800_000;

/**
 * The festival looks of the coming weeks. On a day with two festivals the
 * shorter one comes first, because it is the more special one.
 */
export function seasonWindows(
  holidays: Record<string, string>,
  today = new Date(Date.now() + LK_OFFSET_MS).toISOString().slice(0, 10),
): SeasonWindow[] {
  const year = Number(today.slice(0, 4));
  const windows: SeasonWindow[] = [year, year + 1].flatMap((y) =>
    FIXED.map(([key, first, last]): SeasonWindow => [key, `${y}-${first}`, `${y}-${last}`]),
  );
  for (const [date, name] of Object.entries(holidays)) {
    for (const [key, pattern, before, after] of AROUND) {
      if (pattern.test(name)) windows.push([key, shift(date, before), shift(date, after)]);
    }
  }
  const days = ([, first, last]: SeasonWindow) => Date.parse(last) - Date.parse(first);
  return windows
    .filter(([, first, last]) => last >= today && first <= shift(today, 60))
    .sort((a, b) => QUIET.indexOf(a[0]) - QUIET.indexOf(b[0]) || days(a) - days(b));
}

/**
 * Runs before the first paint and puts today's look on <html data-season>.
 * Add ?season=vesak (or any other key in data/seasons.ts) to the address to see
 * a look on another day, or ?season=none for the ordinary look.
 */
export const seasonScript = (windows: SeasonWindow[]) =>
  `try{var s=new URLSearchParams(location.search).get("season"),t=new Date(Date.now()+${LK_OFFSET_MS}).toISOString().slice(0,10),w=${JSON.stringify(windows)}.find(function(x){return x[1]<=t&&t<=x[2]});s=s||(w&&w[0]);if(s&&s!="none")document.documentElement.dataset.season=s}catch(e){}`;
