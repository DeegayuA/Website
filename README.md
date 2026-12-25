# Deeghayu Adhikari, portfolio

The source code of [deeghayu.netlify.app](https://deeghayu.netlify.app): my projects, how I work, my experience and my CV.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion. It runs on Netlify.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run typecheck
npm run test:e2e   # opens the site in a browser and uses it like a visitor
```

The commit calendars read from GitHub. For them, copy `.env.example` to `.env.local` and add a token that may only read public repositories. Without a token the site still works.

## Change the content

Nearly all texts are in `src/data`.

| What | Where |
| --- | --- |
| Name, roles, contact and skills | [`site.ts`](src/data/site.ts) |
| Projects | [`projects.ts`](src/data/projects.ts) |
| Project pages, one file each | [`case-studies/`](src/data/case-studies) |
| Jobs and degrees | [`experience.ts`](src/data/experience.ts) |
| Competitions and publications | [`recognition.ts`](src/data/recognition.ts) |
| CV | [`scripts/cv/Deeghayu_Adhikari_CV.tex`](scripts/cv/Deeghayu_Adhikari_CV.tex), the two commands to build it are at its top |
| Diagrams | [`scripts/diagrams.mjs`](scripts/diagrams.mjs) |

## Worth a look

- **Search.** One field finds projects, chapters, jobs, certificates and contact details, and forgives typing mistakes ([`src/lib/search.ts`](src/lib/search.ts)).
- **Festival looks.** On Sri Lankan festivals the home page changes: lanterns for Vesak, a full moon on Poya days, the flag on Independence Day. The days come from the official holidays. For a year that is not published yet they are worked out from the moon ([`src/lib/moon.ts`](src/lib/moon.ts)).
- **Commit calendar.** Public holidays and Sundays have a border, so work on these days is easy to see.
- **Light and dark.** The theme changes the pictures too, not only the colours.
- **Less motion.** One button turns all animations off. The site also keeps still when the system asks for it.
- **Search engines and AI assistants.** Structured data, a sitemap, `/llms.txt` and `/llms-full.txt` come from the same data as the pages.

## Publish

A push to `main` publishes the site through Netlify, with the settings in [`netlify.toml`](netlify.toml).

In December 2026 I cleaned the history: old versions of pictures and texts are gone, so many older commits show no change.
