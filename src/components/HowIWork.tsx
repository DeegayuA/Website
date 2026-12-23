import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { ParallaxDrift } from "./ParallaxDrift";

/* Outline colour needs `!`: the global :focus-visible rule uses the page ink,
   which disappears on the slab. */
const linkClass =
  "mt-3 inline-block py-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-current!";

const entries = [
  {
    claim: "Mini PCs that keep working while I sleep",
    body: "I built a tool that sets up small Linux computers from my laptop, over a secure connection (SSH). One click installs what they need, copies the projects and keeps an AI session open for each one. Long jobs carry on when my laptop is closed.",
    link: { href: "/work/ai-dev-toolkit", label: "See the development toolkit" },
  },
  {
    claim: "Uptime on a budget",
    body: "Camera systems run on one server at the site, so they keep working when the internet does not. A second server can take over some cameras; so far I have tested that on one machine only. A local AI model can share the same computer. It always waits its turn, and it never supplies a number.",
    link: { href: "/work/ppe-safety-platform", label: "See the camera platform" },
  },
  {
    claim: "Networks and servers, on site and online",
    body: "A good screen is useless if the reading never arrives. I work on the whole path, from the machine and the plant network to the server and the web address people open. At more than ten sites, a hospital among them, I have set up networks, cameras or home automation with Home Assistant.",
    link: { href: "/work/fleet-flow", label: "See a project from camera to screen" },
  },
  {
    claim: "Servers, robots and smart lights, for fun",
    body: "At home I run two servers with a Raspberry Pi as the tie-breaker, my own automations and web apps, and open-source AI agents such as Hermes Agent and OpenClaw on a separate mini PC. I also build robots, smart lights and connected devices on ESP32 boards.",
    link: { href: "/work/home-server-cluster", label: "See the home cluster" },
  },
  {
    claim: "I build the tools my team needs",
    body: "I made LogPup to run our team: projects, workload, sprints and meeting notes in one place. It shows when someone has too much on before it becomes a problem.",
    link: { href: "/work/logpup", label: "See LogPup" },
  },
  {
    claim: "Teaching the next engineers",
    body: "I was a visiting lecturer until October 2026 and a graduate teaching assistant before that. Now I mentor interns at work. Explaining a system to someone new is also how I find the parts that are too complicated.",
  },
];

export function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-title"
      className="cv-section rounded-[40px] bg-slab px-5 py-20 text-slab-fg sm:rounded-[50px] sm:px-8 sm:py-24 md:rounded-[60px] md:px-10 md:py-28"
    >
      <ParallaxDrift distance={34}>
        <h2
          id="how-i-work-title"
          className="mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20"
          style={{ fontSize: "clamp(2.6rem, 10vw, 136px)" }}
        >
          How I work
        </h2>
      </ParallaxDrift>

      <div className="mx-auto max-w-6xl">
        {/* The main idea gets the most room */}
        <FadeIn className="grid gap-6 pb-14 sm:pb-16 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h3 className="text-balance text-3xl font-bold leading-[1.1] sm:text-5xl">
            AI does the typing. Evidence decides.
          </h3>
          <div className="font-light leading-relaxed sm:text-lg">
            <p>
              AI coding agents write much of the code. First I write down what it
              must do and the tests it has to pass. Then a second AI model
              reviews each change, and a person decides whether it goes in.
            </p>
            <Link href="/work/ai-dev-toolkit" className={linkClass}>
              See how the checks work
            </Link>
          </div>
        </FadeIn>

        {/* Claim on the left, explanation on the right */}
        {entries.map((entry) => (
          <FadeIn
            key={entry.claim}
            className="grid gap-3 border-t border-[var(--slab-line)] py-8 sm:py-10 md:grid-cols-[2fr_3fr] md:gap-12"
          >
            <h3 className="text-balance text-xl font-medium leading-snug sm:text-2xl">
              {entry.claim}
            </h3>
            <div className="max-w-2xl font-light leading-relaxed">
              <p>{entry.body}</p>
              {entry.link && (
                <Link href={entry.link.href} className={linkClass}>
                  {entry.link.label}
                </Link>
              )}
            </div>
          </FadeIn>
        ))}

        <FadeIn className="grid gap-8 border-t border-[var(--slab-line)] pt-12 sm:pt-16 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
          <figure>
            <Image
              src="/images/offline-page.webp"
              alt="Web page headed Service is currently offline. It says the location cannot be reached, that a power or internet outage is the usual cause, and that no action is needed."
              width={1260}
              height={920}
              sizes="(min-width: 1024px) 42rem, 100vw"
              className="h-auto w-full rounded-2xl ring-1 ring-[var(--slab-line)]"
            />
            <figcaption className="mt-4 text-sm font-light leading-relaxed">
              People get plain words: what happened, and that they need to do
              nothing. Other programs get a proper code too (503), with a time
              to try again.
            </figcaption>
          </figure>
          <div>
            <h3 className="text-balance text-2xl font-bold leading-tight sm:text-4xl">
              Small things matter
            </h3>
            <p className="mt-4 font-light leading-relaxed sm:text-lg">
              Sites lose power and internet. Most visitors would then see a
              browser error and wonder whether they broke something. I made this
              page so they know it is not their fault and that the service will
              come back.
            </p>
            <p className="mt-6 text-sm font-light leading-relaxed">
              I also like the work. In 2026 I was active on GitHub on half of
              Sri Lanka&apos;s public holidays.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
