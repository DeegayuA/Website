import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { ParallaxDrift } from "./ParallaxDrift";
import { ContactButton } from "./ContactButton";

const offers = [
  {
    title: "Control-room screens (SCADA) for plants and microgrids",
    result:
      "Your operators see what the plant is doing now, what it did before and what needs attention, on one screen.",
    proof:
      "This runs at Rajarata University of Sri Lanka, with solar, wind, battery, generator and grid in one place.",
    link: { href: "/work/rajarata-microgrid", label: "Read about the microgrid" },
  },
  {
    title: "Camera AI that runs on your own server",
    result:
      "Cameras count products or check safety gear, and the video stays on your site.",
    proof:
      "A coconut exporter in Sri Lanka has used the counting on live conveyors since December 2026.",
    link: { href: "/work/coconut-counting", label: "Read about the counting" },
  },
  {
    title: "Energy, metering and EV charging",
    result:
      "You see where the energy goes, and how much is left for charging cars.",
    proof:
      "My meter link runs at a live microgrid. Sharing power between chargers is still research.",
    link: {
      href: "/work/ev-charger-load-balancing",
      label: "Read about the charging research",
    },
  },
  {
    title: "Web platforms and internal tools",
    result:
      "Each person sees what their role allows, approvals follow your rules, and every step is recorded.",
    proof:
      "ProjectHub is live. One person starts a tender payment and a different person confirms it.",
    link: { href: "/work/projecthub", label: "Read about ProjectHub" },
  },
];

const steps = [
  { title: "A call", body: "You show me the problem and the equipment you have." },
  {
    title: "A short written scope",
    body: "It says what I will build and includes an acceptance test, so we both know when it is done.",
  },
  {
    title: "A first working version",
    body: "You try it early, and we decide the next step from what you see.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      <ParallaxDrift distance={30}>
        <h2
          id="services-title"
          className="hero-heading mb-5 text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(2.6rem, 10vw, 136px)" }}
        >
          Freelance
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-center font-light leading-relaxed text-muted sm:mb-16 sm:text-lg">
          I have a full-time role, so I take on only a few projects. These are
          the ones I can help with most. The examples are from my job at Alta
          Vision, where I built them with a team.
        </p>
      </ParallaxDrift>

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-16">
        <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {offers.map((offer) => (
            <li key={offer.title} className="py-7 sm:py-8">
              <FadeIn>
                <h3 className="text-xl font-medium leading-snug sm:text-2xl">
                  {offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{offer.result}</p>
                <p className="mt-2 font-light leading-relaxed text-muted">
                  {offer.proof}
                </p>
                <Link
                  href={offer.link.href}
                  className="mt-2 inline-block py-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {offer.link.label}
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>

        <FadeIn className="lg:sticky lg:top-28">
          <div className="glass glass-lens bevel rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold sm:text-2xl">How a job starts</h3>
            <ol className="mt-6 space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slab text-sm font-semibold text-slab-fg"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium leading-8">{step.title}</p>
                    <p className="font-light leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <ContactButton label="Ask for a call" href="/#contact" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
