import { test, expect } from "playwright/test";
import { holidays } from "../src/data/holidays";
import { seasons, type SeasonKey } from "../src/data/seasons";
import { getFestivals } from "../src/lib/holidays";
import { moonDays } from "../src/lib/moon";
import { lookOn, nextTimes, seasonWindows } from "../src/lib/season";

/** The days of the festival looks: right in the years with official holidays, and
    complete in every later year. */

const DAY = 86_400_000;
const keys = Object.keys(seasons) as SeasonKey[];
const find = (days: Record<string, string>, year: number, name: RegExp) =>
  Object.keys(days)
    .filter((date) => date.startsWith(`${year}-`) && days[date].split(" and ").some((part) => name.test(part)))
    .sort();

for (const year of [2024, 2025, 2026, 2027])
  test(`the moon gives the official days of ${year}`, () => {
    const moon = moonDays(year);
    for (const name of [/sivarathri/i, /^Deepavali/, /^(Id-Ul-|Eid al-)/])
      expect(find(moon, year, name)).toEqual(find(holidays, year, name));

    // A full moon day may be one day off
    for (const name of [/^(?!Day ).*Poya/, /^Vesak/, /^Poson/, /^Nikini/]) {
      const official = find(holidays, year, name);
      const own = find(moon, year, name);
      expect(own).toHaveLength(official.length);
      own.forEach((date, i) =>
        expect(Math.abs(Date.parse(date) - Date.parse(official[i])), date).toBeLessThanOrEqual(DAY),
      );
    }
  });

test("on every day until 2040 each look has its next dates, the full moon twelve", () => {
  const years = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [2027 + i, moonDays(2027 + i)]));
  const wrong: string[] = [];
  for (let time = Date.parse("2027-01-01"); time < Date.parse("2040-01-01"); time += DAY) {
    const today = new Date(time).toISOString().slice(0, 10);
    const year = Number(today.slice(0, 4));
    const windows = seasonWindows({ ...years[year], ...years[year + 1] }, today);
    for (const key of keys) {
      const times = nextTimes(windows, key).length;
      if (times !== ({ poya: 12, eid: 2, monsoon: 2 }[key as string] ?? 1)) wrong.push(`${today}: ${key} ${times}`);
    }
  }
  expect(wrong).toEqual([]);
});

test("Vesak, Poson and the Perahera keep their look on the full moon day", () => {
  const windows = seasonWindows(holidays, "2027-01-01");
  const looks = ["2027-05-19", "2027-06-18", "2027-07-18", "2027-08-16"].map((date) => lookOn(windows, date));
  expect(looks).toEqual(["vesak", "poson", "poya", "esala"]);
});

test("a year that Google has not, or only partly, is worked out from the moon", async () => {
  const { fetch } = globalThis;
  const calendar = (...days: string[]) => () =>
    Promise.resolve(
      new Response(
        days.map((day) => `BEGIN:VEVENT\nDTSTART;VALUE=DATE:${day}\nDESCRIPTION:Public holiday\nSUMMARY:X Full Moon Poya Day\n`).join(""),
      ),
    );
  const full = Array.from({ length: 12 }, (_, i) => `2028${String(i + 1).padStart(2, "0")}09`);
  try {
    for (const answer of [() => Promise.reject(new Error("offline")), calendar(), calendar("20280112")]) {
      globalThis.fetch = answer;
      const days = await getFestivals(2027);
      expect(find(days, 2027, /Poya/)).toEqual(find(holidays, 2027, /Poya/));
      expect(find(days, 2028, /./)).toEqual(find(moonDays(2028), 2028, /./));
    }
    globalThis.fetch = calendar(...full); // the published days come first
    expect(find(await getFestivals(2027), 2028, /./)).toHaveLength(12);
    expect(find(await getFestivals(2027), 2028, /^Vesak/)).toEqual([]);
  } finally {
    globalThis.fetch = fetch;
  }
});

test("the menu shows twelve full moon days", async ({ page }) => {
  await page.goto("/"); // on the development server the menu is always open
  const poya = await page.getByRole("button", { name: /^Full moon/ }).innerText();
  expect(poya.match(/\d+ [A-Z][a-z]{2,3}\b/g)).toHaveLength(12);
});
