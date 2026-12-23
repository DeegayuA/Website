"use client";

import Image from "next/image";
import { site, stats, socials } from "@/data/site";
import type { RepoActivity } from "@/lib/github";
import { ContributionGraph } from "@/components/ContributionGraph";
import { CountUp } from "@/components/CountUp";
import { FadeIn } from "@/components/FadeIn";
import { AnimatedText } from "@/components/AnimatedText";
import { ContactButton } from "@/components/ContactButton";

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
    src: "/images/conveyor-count.webp",
    alt: "Conveyor counting page with a count line across the belt, shown with sample data",
    position: "bottom-[8%] left-[2%] sm:left-[10%]",
    rotation: "rotate-3",
    delay: 0.25,
    x: -80,
  },
  {
    id: "top-right",
    src: "/images/nn-auto-car.webp",
    alt: "Driving simulator with a car sensing the edges of a road map",
    position: "top-[4%] right-[2%] sm:right-[10%]",
    rotation: "rotate-6",
    delay: 0.15,
    x: 80,
  },
  {
    id: "bottom-right",
    src: "/images/vision-floor-map.webp",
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
  contributions?: RepoActivity | null;
}) {
  return (
    <section
      id="about"
      className="cv-section relative min-h-screen w-full px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Corner decorative tiles — hidden below sm */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        {cornerTiles.map((tile) => (
          <FadeIn
            key={tile.id}
            delay={tile.delay}
            x={tile.x}
            className={`absolute ${tile.position}`}
          >
            <div className={`relative h-40 w-40 overflow-hidden rounded-2xl md:h-52 md:w-52 ${tile.rotation}`}>
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                // Decorative desktop-only tiles: without sizes they'd fetch
                // ~viewport-width variants (even on phones, where the wrapper
                // is display:none but lazy images still download)
                sizes="(min-width: 768px) 13rem, 10rem"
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
          <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-10 divide-x divide-line">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-4 first:pl-0 last:pr-0">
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

        {/* Year of commits across every tracked repo — live from GitHub */}
        {contributions && (
          <FadeIn delay={0.25} className="w-full max-w-2xl">
            <p className="label mb-3 text-center uppercase tracking-widest text-muted">
              A year of commits · {contributions.repo}
            </p>
            <ContributionGraph
              activity={contributions}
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
