/**
 * GitHub repo activity for project cards.
 *
 * Fetches are cached with 6-hourly ISR revalidation, so
 * on Vercel the data refreshes itself once a week in the background — no
 * separate cron needed. Every helper fails soft (returns null) so a GitHub
 * outage or rate limit can never break the page build.
 *
 * Optional: set GITHUB_TOKEN in the environment to raise the API rate limit.
 */

import { getHolidays } from "./holidays";
import { LK_OFFSET_MS } from "./season";

/* 6h — fresh enough to track active development on every repo (owned,
   contributed, open source) without any per-repo webhook setup. */
const REFRESH_SECONDS = 21600;

export interface RepoActivity {
  /** "owner/name" */
  repo: string;
  /** Weekly commit totals, oldest → newest. Empty while GitHub computes.
      For repos: the full first-commit → last-commit span. */
  weeks: number[];
  /** Daily counts per week (Sun→Sat), last 52 weeks at most. */
  dailyWeeks: number[][];
  totalCommits: number;
  /** ISO date of the first tracked week (project start), or null. */
  startDate: string | null;
  /** ISO timestamp of the last push, or null. */
  lastPush: string | null;
}

function apiHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/** Extract "owner/repo" from the first github.com link, if any. */
export function githubRepoFromLinks(
  links: { href: string }[],
): string | null {
  for (const { href } of links) {
    const m = href.match(/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git|\/|$)/i);
    if (m) return `${m[1]}/${m[2]}`;
  }
  return null;
}

/** One view of the contribution calendar: the last 12 months or one year. */
export interface ContributionSpan {
  label: string;
  /** ISO date of the first day. */
  start: string;
  /** Contributions for each day, oldest first. Null for days still to come. */
  days: (number | null)[];
  /** Names of the public holidays in these days, by ISO date. */
  holidays: Record<string, string>;
  total: number;
}

/** The first year the calendar shows. Every new year appears by itself. */
const FIRST_YEAR = 2024;

/**
 * The user's own contribution calendar, the data behind the graph on the
 * GitHub profile: the last 12 months first, then every year back to
 * FIRST_YEAR. Requires GITHUB_TOKEN (GraphQL has no anonymous access); the
 * graph hides itself when this returns null.
 */
export async function getUserContributions(
  login: string,
): Promise<ContributionSpan[] | null> {
  if (!process.env.GITHUB_TOKEN) return null;
  // GitHub counts a commit on the day it has where it was made: in Sri Lanka
  const today = new Date(Date.now() + LK_OFFSET_MS).toISOString().slice(0, 10);
  const years: number[] = [];
  for (let y = Number(today.slice(0, 4)); y >= FIRST_YEAR; y--) years.push(y);
  const calendar = `{ contributionCalendar {
    totalContributions
    weeks { contributionDays { contributionCount date } }
  } }`;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { ...apiHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login: String!) { user(login: $login) {
          recent: contributionsCollection ${calendar}
          ${years.map((y) => `y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") ${calendar}`).join("\n")}
        } }`,
        variables: { login },
      }),
      next: { revalidate: REFRESH_SECONDS, tags: ["github"] },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: {
        user?: Record<
          string,
          {
            contributionCalendar: {
              totalContributions: number;
              weeks: { contributionDays: { contributionCount: number; date: string }[] }[];
            };
          }
        >;
      };
    };
    const user = json.data?.user;
    if (!user) return null;
    const holidays = await getHolidays();

    const span = (key: string, label: string): ContributionSpan => {
      const { totalContributions, weeks } = user[key].contributionCalendar;
      const days = weeks.flatMap((w) => w.contributionDays);
      return {
        label,
        start: days[0].date,
        days: days.map((d) => (d.date > today ? null : d.contributionCount)),
        holidays: Object.fromEntries(
          days.filter((d) => holidays[d.date]).map((d) => [d.date, holidays[d.date]]),
        ),
        total: totalContributions,
      };
    };
    return [
      span("recent", "Last 12 months"),
      ...years.map((y) => span(`y${y}`, String(y))),
    ];
  } catch {
    return null;
  }
}

export async function getRepoActivity(
  repo: string,
): Promise<RepoActivity | null> {
  try {
    const [metaRes, statsRes, activityRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${repo}`, {
        headers: apiHeaders(),
        next: { revalidate: REFRESH_SECONDS, tags: ["github"] },
      }),
      // stats/contributors covers the repo's ENTIRE history (unlike
      // stats/commit_activity, which is capped to the last 52 weeks)
      fetch(`https://api.github.com/repos/${repo}/stats/contributors`, {
        headers: apiHeaders(),
        next: { revalidate: REFRESH_SECONDS, tags: ["github"] },
      }),
      // commit_activity adds per-DAY counts (Sun→Sat) for the last 52 weeks —
      // what the heatmap renders when available
      fetch(`https://api.github.com/repos/${repo}/stats/commit_activity`, {
        headers: apiHeaders(),
        next: { revalidate: REFRESH_SECONDS, tags: ["github"] },
      }),
    ]);

    if (!metaRes.ok) return null;
    const meta = (await metaRes.json()) as { pushed_at?: string };

    // 202 = GitHub is still computing stats; ship without the map this pass.
    let weeks: number[] = [];
    let startDate: string | null = null;
    if (statsRes.status === 200) {
      const stats = (await statsRes.json()) as
        | { weeks: { w: number; c: number }[] }[]
        | null;
      if (Array.isArray(stats) && stats.length > 0) {
        // Same week buckets for every contributor — sum commit counts per week
        const buckets = new Map<number, number>();
        for (const contributor of stats) {
          for (const wk of contributor.weeks) {
            buckets.set(wk.w, (buckets.get(wk.w) ?? 0) + wk.c);
          }
        }
        const sorted = [...buckets.entries()].sort((a, b) => a[0] - b[0]);
        // Trim to the active span: first commit → last commit
        const first = sorted.findIndex(([, c]) => c > 0);
        const last = sorted.findLastIndex(([, c]) => c > 0);
        if (first !== -1) {
          const span = sorted.slice(first, last + 1);
          weeks = span.map(([, c]) => c);
          startDate = new Date(span[0][0] * 1000).toISOString();
        }
      }
    }

    // Daily grid for the last 52 weeks, trimmed to the repo's active span
    let dailyWeeks: number[][] = [];
    let dailyStart: string | null = null;
    if (activityRes.status === 200) {
      const act = (await activityRes.json()) as
        | { total: number; week: number; days: number[] }[]
        | null;
      if (Array.isArray(act) && act.length > 0) {
        const firstActive = act.findIndex((w) => w.total > 0);
        if (firstActive !== -1) {
          const span = act.slice(firstActive);
          dailyWeeks = span.map((w) => w.days);
          dailyStart = new Date(span[0].week * 1000).toISOString();
        }
      }
    }

    return {
      repo,
      weeks,
      dailyWeeks,
      totalCommits:
        weeks.length > 0
          ? weeks.reduce((a, b) => a + b, 0)
          : dailyWeeks.flat().reduce((a, b) => a + b, 0),
      // The heatmap maps dates off the grid it renders — keep them in sync
      startDate: dailyWeeks.length > 0 ? dailyStart : startDate,
      lastPush: meta.pushed_at ?? null,
    };
  } catch {
    return null;
  }
}
