import { holidays } from "@/data/holidays";
import { moonDays } from "@/lib/moon";

const PUBLIC_CALENDAR =
  "https://calendar.google.com/calendar/ical/en.lk%23holiday%40group.v.calendar.google.com/public/basic.ics";

/** Reads the public holidays out of a calendar file, for the years that `known` does not have */
export function readCalendar(ics: string, known: Record<string, string>) {
  const years = new Set(Object.keys(known).map((date) => date.slice(0, 4)));
  const all = { ...known };
  for (const event of ics.split("BEGIN:VEVENT").slice(1)) {
    const [, y, m, d] = event.match(/DTSTART;VALUE=DATE:(\d{4})(\d\d)(\d\d)/) ?? [];
    const name = event.match(/SUMMARY:(.+)/)?.[1].trim();
    if (!y || !name || years.has(y) || !event.includes("DESCRIPTION:Public holiday")) continue;
    const date = `${y}-${m}-${d}`;
    all[date] = all[date] ? `${all[date]} and ${name}` : name; // two holidays can share a day
  }
  return all;
}

/** A year is complete with its twelve full moon days. Some years have thirteen. */
const hasYear = (days: Record<string, string>, year: number) =>
  Object.keys(days).filter((date) => date.startsWith(`${year}-`) && days[date].includes("Poya")).length >= 12;

/**
 * Public holidays of Sri Lanka by date. The checked list is enough while it
 * covers this year and the next one. After that Google's public calendar fills in
 * the new years, so the site keeps working when nobody updates the list.
 */
export async function getHolidays(year = new Date().getUTCFullYear()): Promise<Record<string, string>> {
  if (hasYear(holidays, year + 1)) return holidays;
  try {
    const res = await fetch(PUBLIC_CALENDAR, { next: { revalidate: 604_800 } });
    return res.ok ? readCalendar(await res.text(), holidays) : holidays;
  } catch {
    return holidays;
  }
}

/** The same for the festival looks. Google adds a new year only some months before
    it starts. Until then its festivals are worked out from the moon. */
export async function getFestivals(year = new Date().getUTCFullYear()): Promise<Record<string, string>> {
  const days = { ...(await getHolidays(year)) };
  for (const y of [year, year + 1].filter((y) => !hasYear(days, y))) {
    for (const date of Object.keys(days)) if (date.startsWith(`${y}-`)) delete days[date];
    Object.assign(days, moonDays(y));
  }
  return days;
}
