import type { SeasonKey } from "@/data/seasons";

/** One festival look and the first and last day on which the home page wears it */
export type SeasonWindow = [key: SeasonKey, first: string, last: string];

/* Festivals that follow the moon move every year. They are found by the name of
   the public holiday, with the number of days before and after it. */
const AROUND: [SeasonKey, RegExp, number, number][] = [
  ["pongal", /Pongal/, -2, 1],
  ["sivarathri", /sivarathri/i, 0, 1], // the worship goes on until the next morning
  ["eid", /^(Id-Ul-|Eid al-)/, -1, 1],
  ["vesak", /^Vesak/, -3, 3],
  ["poson", /^Poson/, -3, 3], // Poson Week, like Vesak Week
  ["esala", /^Nikini/, -9, 1], // ten nights of processions in Kandy, and one last day
  ["deepavali", /^(Deepavali|Diwali)/, -2, 0],
  // Three full moon days belong to a festival, so its look stands before the moon
  ["vesak", /^Vesak/, 0, 0],
  ["poson", /^Poson/, 0, 0],
  ["esala", /^Nikini/, 0, 0],
  ["poya", /^(?!Day ).*Poya/, 0, 0], // not the day after Vesak
];

const FIXED: [SeasonKey, string, string][] = [
  ["independence", "02-01", "02-04"],
  ["avurudu", "04-08", "04-21"], // until people set out for work again
  ["monsoon", "06-01", "06-30"],
  ["monsoon", "10-15", "11-15"],
  ["christmas", "12-01", "12-30"],
  ["new-year", "12-31", "01-03"],
  // The main days once more. In some years a shorter festival falls on them.
  ["new-year", "12-31", "12-31"],
  ["new-year", "01-01", "01-01"],
  ["independence", "02-04", "02-04"],
  ["avurudu", "04-13", "04-13"],
  ["avurudu", "04-14", "04-14"],
  ["christmas", "12-25", "12-25"],
];

const shift = (date: string, days: number) =>
  new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);

/** Sri Lanka is 5 hours 30 minutes ahead of UTC all year */
export const LK_OFFSET_MS = 19_800_000;

/** The year that a festival at the turn of the year belongs to: in December already the next one */
export const festivalYear = () => new Date(Date.now() + LK_OFFSET_MS + 31 * 86_400_000).getUTCFullYear();

/** Today in Sri Lanka, whatever the clock of the visitor says */
const lkToday = () => new Date(Date.now() + LK_OFFSET_MS).toISOString().slice(0, 10);

/**
 * The festival looks of the next 400 days, so that each festival is in the list
 * at least once. On a day with two festivals the
 * shorter one comes first, because it is the more special one: a full moon day
 * in December has the moon, the other days of December have Christmas.
 */
export function seasonWindows(
  holidays: Record<string, string>,
  today = lkToday(),
): SeasonWindow[] {
  const year = Number(today.slice(0, 4));
  const windows: SeasonWindow[] = [year - 1, year, year + 1].flatMap((y) =>
    FIXED.map(([key, first, last]): SeasonWindow => [key, `${y}-${first}`, `${last < first ? y + 1 : y}-${last}`]),
  );
  for (const [date, name] of Object.entries(holidays)) {
    for (const [key, pattern, before, after] of AROUND) {
      if (name.split(" and ").some((part) => pattern.test(part)))
        windows.push([key, shift(date, before), shift(date, after)]);
    }
  }
  const days = ([, first, last]: SeasonWindow) => Date.parse(last) - Date.parse(first);
  return windows
    .filter(([, first, last]) => last >= today && first <= shift(today, 400))
    .sort((a, b) => days(a) - days(b));
}

declare global {
  interface Window {
    /** Written by seasonScript */
    seasonDays?: SeasonWindow[];
  }
}

/** The look of a day */
export const lookOn = (windows: SeasonWindow[], date = lkToday()) =>
  windows.find(([, first, last]) => first <= date && date <= last)?.[0];

/** When a look comes next: all its days, until it starts again a year later */
export function nextTimes(windows: SeasonWindow[], key: SeasonKey) {
  const own = windows
    .filter(([name]) => name === key)
    // without a main day, because it lies inside its festival
    .filter(([, first, last], _, all) => !all.some(([, f, l]) => f <= first && last <= l && f + l !== first + last))
    .sort((a, b) => a[1].localeCompare(b[1]));
  return own.filter(([, first]) => first < shift(own[0][1], 350));
}

/**
 * Runs before the first paint and puts today's look on <html data-season>.
 * Add ?season=vesak (or any other key in data/seasons.ts) to the address to see
 * a look on another day, or ?season=none for the ordinary look.
 */
export const seasonScript = (windows: SeasonWindow[]) =>
  `try{var s=new URLSearchParams(location.search).get("season"),t=new Date(Date.now()+${LK_OFFSET_MS}).toISOString().slice(0,10),w=(window.seasonDays=${JSON.stringify(windows)}).find(function(x){return x[1]<=t&&t<=x[2]});s=s||(w&&w[0]);if(s&&s!="none")document.documentElement.dataset.season=s}catch(e){}`;
