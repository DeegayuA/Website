import { holidays } from "@/data/holidays";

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

/**
 * Public holidays of Sri Lanka by date. The checked list is enough while it
 * covers this year. After that Google's public calendar fills in the new years,
 * so the site keeps working when nobody updates the list.
 */
export async function getHolidays(): Promise<Record<string, string>> {
  if (Object.keys(holidays).some((date) => date.startsWith(String(new Date().getUTCFullYear())))) {
    return holidays;
  }
  try {
    const res = await fetch(PUBLIC_CALENDAR, { next: { revalidate: 604_800 } });
    return res.ok ? readCalendar(await res.text(), holidays) : holidays;
  } catch {
    return holidays;
  }
}
