"use client";

import { site, stats, socials } from "@/data/site";
import type { ContributionSpan } from "@/lib/github";
import { ContributionGraph } from "@/components/ContributionGraph";
import { CountUp } from "@/components/CountUp";
import { FadeIn } from "@/components/FadeIn";
import { AnimatedText } from "@/components/AnimatedText";
import { ContactButton } from "@/components/ContactButton";
import { ThemedImage } from "@/components/ThemedImage";

const cornerTiles = [
  {
    id: "top-left",
    src: "/images/microgrid-twin.webp",
    alt: "3D view of a university microgrid with live readings on each building",
    position: "top-[4%] left-[2%]",
    rotation: "-rotate-6",
    delay: 0.1,
    x: -80,
  },
  {
    id: "bottom-left",
    src: "/images/themed/conveyor-count.webp",
    alt: "Conveyor counting page with a count line across the belt, shown with sample data",
    position: "bottom-[8%] left-[2%]",
    rotation: "rotate-3",
    delay: 0.25,
    x: -80,
  },
  {
    id: "top-right",
    src: "/images/themed/nn-auto-car.webp",
    alt: "Driving simulator with a car sensing the edges of a road map",
    position: "top-[4%] right-[2%]",
    rotation: "rotate-6",
    delay: 0.15,
    x: 80,
  },
  {
    id: "bottom-right",
    src: "/images/themed/vision-floor-map.webp",
    alt: "Camera safety platform, shown with sample data",
    position: "bottom-[8%] right-[2%]",
    rotation: "-rotate-3",
    delay: 0.3,
    x: 80,
  },
];

export function About({
  contributions,
}: {
  contributions?: ContributionSpan[] | null;
}) {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Pictures at the sides, only on windows with room next to the text */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-x-clip xl:block">
        {cornerTiles.map((tile) => (
          <FadeIn
            key={tile.id}
            delay={tile.delay}
            x={tile.x}
            className={`absolute ${tile.position}`}
          >
            <div className={`relative h-52 w-52 overflow-hidden rounded-2xl ${tile.rotation}`}>
              <ThemedImage
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="13rem"
                className="object-cover"
              />
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Centered content */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-10 sm:gap-14 md:gap-16">
        {/* Heading */}
        <FadeIn>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            About Me
          </h2>
        </FadeIn>

        {/* Bio paragraph with animated text */}
        <FadeIn delay={0.1}>
          <AnimatedText className="text-center font-medium leading-relaxed text-[clamp(1rem,2vw,1.35rem)]">
            {site.bio}
          </AnimatedText>
        </FadeIn>

        {/* Stats row with hairline separators */}
        <FadeIn delay={0.2}>
          <div className="flex items-center justify-center gap-2 divide-x divide-line min-[380px]:gap-6 sm:gap-8 md:gap-10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col items-center pr-2 pl-0 last:pr-0 min-[380px]:px-4 min-[380px]:first:pl-0 min-[380px]:last:pr-0">
                <p className="font-black text-[clamp(1.5rem,3vw,2.5rem)] leading-none">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-center text-xs uppercase tracking-widest text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* All GitHub activity, live from GitHub */}
        {contributions && (
          <FadeIn delay={0.25} className="w-full max-w-2xl">
            <ContributionGraph
              spans={contributions}
              githubUrl={
                socials.find((s) => s.icon === "github")?.href ??
                "https://github.com/DeegayuA"
              }
            />
          </FadeIn>
        )}

        {/* Contact button */}
        <FadeIn delay={0.3}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
