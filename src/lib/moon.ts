import { LK_OFFSET_MS } from "@/lib/season";

const HOUR = 3_600_000;
const RAD = Math.PI / 180;

/** The moment of a new moon (k is a whole number) or a full moon (k ends in .5),
    counted from January 2000. The largest terms of Jean Meeus, Astronomical
    Algorithms, chapter 49: right to a few minutes. */
function moon(k: number) {
  const full = k % 1 !== 0;
  const sun = (2.5534 + 29.1053567 * k) * RAD;
  const self = (201.5643 + 385.81693528 * k) * RAD;
  const node = (160.7108 + 390.67050284 * k) * RAD;
  const julianDay =
    2451550.09766 +
    29.530588861 * k +
    (full ? -0.40614 : -0.4072) * Math.sin(self) +
    (full ? 0.17302 : 0.17241) * Math.sin(sun) +
    0.0161 * Math.sin(2 * self) +
    0.0104 * Math.sin(2 * node) +
    0.0073 * Math.sin(self - sun) -
    0.0051 * Math.sin(self + sun) +
    0.0021 * Math.sin(2 * sun);
  return (julianDay - 2440587.5) * 24 * HOUR;
}

/**
 * The moving festivals of a year, worked out from the moon, for a year whose
 * public holidays are not published yet. The hours are fitted to the official
 * days of 2021 to 2027, and tests/season.spec.ts checks the last four of these
 * years. A full moon day can still be off by one day.
 */
export function moonDays(year: number) {
  const days: Record<string, string> = {};
  const add = (date: string, name: string) => {
    if (date.startsWith(`${year}-`)) days[date] = days[date] ? `${days[date]} and ${name}` : name;
  };
  /** The day in Sri Lanka, some hours before the moon is new or full */
  const day = (k: number, hours: number) =>
    new Date(moon(k) - hours * HOUR + LK_OFFSET_MS).toISOString().slice(0, 10);
  const between = (date: string, first: string, last: string) => first <= date.slice(5) && date.slice(5) <= last;

  add(`${year}-01-15`, "Thai Pongal");

  const start = Math.floor((year - 2000) * 12.3685) - 1;
  for (let k = start; k < start + 15; k++) {
    const sivarathri = day(k, 44);
    if (between(sivarathri, "02-11", "03-11")) add(sivarathri, "Maha Sivarathri");
    const deepavali = day(k, 23);
    if (between(deepavali, "10-17", "11-14")) add(deepavali, "Deepavali");

    // Of two full moons in one month, the second one is the day of the festival
    const [poya, next] = [day(k + 0.5, 14.8), day(k + 1.5, 14.8)];
    const month = poya.slice(5, 7);
    const festival = next.slice(5, 7) !== month && { "05": "Vesak ", "06": "Poson ", "08": "Nikini " }[month];
    add(poya, `${festival || ""}Full Moon Poya Day`);
  }

  // In Sri Lanka, Eid comes one day after the first day in the calendar of Saudi Arabia
  const islamic = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", timeZone: "UTC" });
  for (let time = Date.UTC(year, 0, 1); time < Date.UTC(year + 1, 0, 1); time += 24 * HOUR) {
    const name = { "10/2": "Eid al-Fitr", "12/11": "Eid al-Adha" }[islamic.format(time).split(" ")[0]];
    if (name) add(new Date(time).toISOString().slice(0, 10), name);
  }
  return days;
}
