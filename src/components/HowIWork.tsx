import Link from "next/link";
import type { ContributionSpan } from "@/lib/github";
import { FadeIn } from "./FadeIn";
import { ParallaxDrift } from "./ParallaxDrift";
import { ThemedImage } from "./ThemedImage";
import { Explorer, RunInView } from "./HowIWorkParts";
import {
  HobbyDrawing,
  LoopDrawing,
  NetworkDrawing,
  NightDrawing,
  StepDrawing,
  TeachingDrawing,
  UptimeDrawing,
  WorkloadDrawing,
} from "./HowIWorkDrawings";

const linkClass =
  "inline-block py-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-70";

/** What happens to one change, in this order */
const steps = [
  {
    title: "We agree on the goal",
    body: "What it must do, its limits and the tests it has to pass, all written down first.",
  },
  {
    title: "Built in small steps",
    body: "Small steps are easy to check and easy to undo. AI tools write much of the code, which makes the work faster.",
  },
  {
    title: "Each step checked twice",
    body: "Automatic tests run, then a second AI model looks for mistakes. If it is not good enough, it goes back.",
  },
  {
    title: "A person says yes",
    body: "Nothing is accepted just because a tool says it is finished. I decide, and I answer for the result.",
  },
];

const claims = [
  {
    claim: "Uptime on a budget",
    drawing: <UptimeDrawing />,
    body: "Camera systems run on one server at the site, so they keep working when the internet does not. A second server can take over some cameras; so far I have tested that on one machine only. A local AI model can share the same computer. The cameras always come first, and every figure in its answers comes from the records of the site.",
    link: { href: "/work/ppe-safety-platform", label: "See the camera platform" },
  },
  {
    claim: "Networks and servers, on site and online",
    drawing: <NetworkDrawing />,
    body: "A good screen is useless if the reading never arrives. I work on the whole path, from the machine and the plant network to the server and the web address people open. At more than ten sites, a hospital among them, I have set up networks, cameras or home automation with Home Assistant.",
    link: { href: "/work/fleet-flow", label: "See a project from camera to screen" },
  },
  {
    claim: "Mini PCs that keep working while I sleep",
    drawing: <NightDrawing />,
    body: "Long jobs carry on when my laptop is closed. I built a tool for that: one click sets up a small Linux computer over a secure connection (SSH), installs what it needs, copies the projects and keeps an AI session running for each one.",
    link: { href: "/work/ai-dev-toolkit", label: "See the development toolkit" },
  },
  {
    claim: "I build the tools my team needs",
    drawing: <WorkloadDrawing />,
    body: "I made LogPup to run our team: projects, workload, sprints and meeting notes in one place. Each person has a bar that turns amber from 80 % and red above 100 %, so we see that someone has too much on before it becomes a problem.",
    link: { href: "/work/logpup", label: "See LogPup" },
  },
  {
    claim: "Teaching the next engineers",
    drawing: <TeachingDrawing />,
    body: "I was a visiting lecturer until October 2026 and a graduate teaching assistant before that. Now I mentor interns at work. Explaining a system to someone new is also how I find the parts that are too complicated.",
  },
  {
    claim: "Servers, robots and smart lights, for fun",
    drawing: <HobbyDrawing />,
    body: "At home I run two servers with a Raspberry Pi as the tie-breaker, my own automations and web apps, and open-source AI agents such as Hermes Agent and OpenClaw on a separate mini PC. I also build robots, smart lights and connected devices on ESP32 boards.",
    link: { href: "/work/home-server-cluster", label: "See the home cluster" },
  },
  {
    claim: "Small things matter",
    drawing: (
      <ThemedImage
        src="/images/themed/offline-page.webp"
        alt="Web page headed Service is currently offline. It says the location cannot be reached, that a power or internet outage is the usual cause, and that no action is needed."
        width={1260}
        height={920}
        sizes="(min-width: 1024px) 28rem, 100vw"
        className="mx-auto h-auto w-full max-w-md rounded-2xl ring-1 ring-line"
      />
    ),
    body: "Sites lose power and internet. Most visitors would then see a browser error and wonder whether they broke something. I made this page so they know it is not their fault and that the service will come back. Other programs get a proper code (503) with a time to try again.",
    link: { href: "/work/rajarata-microgrid", label: "See the site it was made for" },
  },
];

const DAY_MS = 86_400_000;
const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** One square for every public holiday of the last 12 months, gold if there was work on GitHub */
function Holidays({ recent }: { recent: ContributionSpan }) {
  const first = Date.parse(recent.start);
  const days = Object.entries(recent.holidays)
    .map(([date, name]) => {
      const time = Date.parse(date);
      return { time, name, count: recent.days[(time - first) / DAY_MS] };
    })
    .filter(({ count }) => count !== null); // days still to come
  const sundays = recent.days.filter((n, i) => n && new Date(first + i * DAY_MS).getUTCDay() === 0).length;

  return (
    <div className="mt-8 sm:mt-10">
      <div
        aria-hidden="true"
        // Two rows of the same length on phones and tablets
        className="grid grid-cols-[repeat(var(--half),minmax(0,0.875rem))] gap-1.5 lg:flex"
        style={{ "--half": Math.ceil(days.length / 2) } as React.CSSProperties}
      >
        {days.map(({ time, name, count }) => (
          <span
            key={time}
            title={`${name}, ${longDate.format(time)}${count ? ": active" : ""}`}
            data-active={count ? "" : undefined}
            className="day-holiday aspect-square rounded lg:w-3.5"
          />
        ))}
      </div>
      <p className="mt-3 text-pretty font-light leading-relaxed text-muted">
        I also like the work. In the last 12 months I was active on GitHub on{" "}
        <strong className="whitespace-nowrap font-medium text-foreground">
          {days.filter((d) => d.count).length} of {days.length} public holidays
        </strong>{" "}
        in Sri Lanka and on{" "}
        <strong className="whitespace-nowrap font-medium text-foreground">{sundays} Sundays</strong>.{" "}
        <Link href="/#github-calendar" className={`text-foreground ${linkClass}`}>
          See the calendar
        </Link>
      </p>
    </div>
  );
}

export function HowIWork({ recent }: { recent?: ContributionSpan }) {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-title"
      className="px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      <ParallaxDrift distance={34}>
        <h2
          id="how-i-work-title"
          className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16"
          style={{ fontSize: "clamp(2.6rem, 10vw, 136px)" }}
        >
          How I work
        </h2>
      </ParallaxDrift>

      <div className="mx-auto max-w-6xl">
        <FadeIn className="rounded-[32px] bg-panel px-6 py-10 ring-1 ring-line sm:rounded-[48px] sm:px-10 sm:py-14 lg:px-14">
          <div className="grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-14">
            <h3 className="text-balance text-3xl font-bold leading-[1.1] sm:text-5xl">
              Built quickly. Checked twice. Decided by a person.
            </h3>
            <p className="text-pretty font-light leading-relaxed sm:text-lg">
              Software from three projects I led runs on site today: at a
              university microgrid, at truck loading bays and at a coconut
              exporter. This is how I take an idea to something people can
              rely on.
            </p>
          </div>

          <RunInView className="mt-12 sm:mt-14">
            <div className="hidden lg:block">
              <LoopDrawing />
            </div>
            <ol className="grid gap-8 lg:mt-6 lg:grid-cols-4 lg:gap-0">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="relative flex gap-5 before:absolute before:-bottom-14 before:left-10 before:top-10 before:w-[2px] before:bg-rule last:before:hidden sm:gap-8 lg:block lg:pr-8 lg:before:hidden"
                >
                  <div className="shrink-0 lg:hidden">
                    <StepDrawing step={i} />
                  </div>
                  <div>
                    <h4 className="text-balance text-xl font-medium leading-snug">{step.title}</h4>
                    <p className="mt-1.5 text-pretty font-light leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </RunInView>

          <Link href="/work/ai-dev-toolkit" className={`mt-8 ${linkClass}`}>
            See how the checks work
          </Link>
        </FadeIn>

        <div className="mt-16 sm:mt-24">
          <h3 className="mb-4 text-3xl font-bold leading-[1.1] sm:mb-8 sm:text-5xl">
            What I bring to a project
          </h3>
          <Explorer
            items={claims.map(({ claim, drawing, body, link }) => ({
              claim,
              seconds: Math.round(body.split(" ").length / 4), // 240 words a minute
              panel: (
                <div className="flex flex-col gap-6 rounded-[28px] bg-panel p-6 ring-1 ring-line sm:p-9 lg:h-full lg:rounded-[40px]">
                  <div className="flex grow items-center">{drawing}</div>
                  <div className="font-light leading-relaxed">
                    <p className="text-pretty">{body}</p>
                    {link && (
                      <Link href={link.href} className={`mt-2 ${linkClass}`}>
                        {link.label}
                      </Link>
                    )}
                  </div>
                </div>
              ),
            }))}
          />
          {recent && <Holidays recent={recent} />}
        </div>
      </div>
    </section>
  );
}
