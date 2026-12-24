"use client";

import { certifications, type Certification } from "@/data/certifications";
import { competitions, publications, scholarUrl } from "@/data/recognition";
import { FadeIn } from "./FadeIn";
import { BrandIcon } from "./BrandIcon";
import { ParallaxDrift } from "./ParallaxDrift";

/* Group by issuer, preserving data order (newest cert first) both for the
   group sequence and the rows inside each group. */
function groupByIssuer(certs: Certification[]) {
  const groups = new Map<string, Certification[]>();
  for (const cert of certs) {
    const list = groups.get(cert.issuer);
    if (list) list.push(cert);
    else groups.set(cert.issuer, [cert]);
  }
  return Array.from(groups, ([issuer, items]) => ({ issuer, items }));
}

/* "Amazon Web Services (AWS)" → "AWS" for the card header */
const shortIssuer = (issuer: string) =>
  /\(([^)]+)\)/.exec(issuer)?.[1] ?? issuer;

/* Repeating the program prefix on every AWS row is what made the list read
   as clutter — the card header already says who issued it. */
const displayTitle = (title: string) =>
  title.replace(/^AWS Academy Graduate - (AWS Academy )?/, "");

const stripIssued = (issued: string) => issued.replace(/^Issued\s+/i, "");

export function Certifications() {
  const groups = groupByIssuer(certifications);

  return (
    <section
      id="certifications"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-28"
    >
      <FadeIn>
        <ParallaxDrift distance={30}>
          <h2
            className="hero-heading font-black uppercase text-center mb-3"
            style={{ fontSize: "clamp(min(2.4rem, 10.9vw), 9vw, 120px)" }}
          >
            Certifications
          </h2>
          <p className="label mb-10 text-center text-muted sm:mb-12 md:mb-14">
            {certifications.length} credentials from {groups.map((g) => shortIssuer(g.issuer)).join(", ")}
          </p>
        </ParallaxDrift>
      </FadeIn>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-3">
        {groups.map((group, gi) => (
          <FadeIn
            key={group.issuer}
            delay={gi * 0.08}
            className="h-full"
          >
            <div className="glass glass-lens bevel flex h-full flex-col rounded-2xl p-5 sm:p-6">
              {/* Issuer header */}
              <div className="flex items-center gap-3">
                {group.items[0].issuerIcon && (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-foreground/[0.06] ring-1 ring-[var(--line)]">
                    <BrandIcon
                      name={group.items[0].issuerIcon}
                      size={22}
                      title={`${group.issuer} icon`}
                    />
                  </span>
                )}
                <h3 className="font-display text-lg font-bold leading-none">
                  {shortIssuer(group.issuer)}
                </h3>
                <span className="ml-auto rounded-full border border-(--glass-border) px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
                  ×{group.items.length}
                </span>
              </div>

              {/* Credential rows */}
              <ul className="mt-4 flex-1 divide-y divide-[var(--line)]">
                {group.items.map((cert) => (
                  <li key={cert.title} className="py-3.5 first:pt-2 last:pb-0">
                    <p className="text-sm font-medium leading-snug sm:text-[15px]">
                      {displayTitle(cert.title)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {stripIssued(cert.issued)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Competitions and publications: plain hairline lists, quieter than the
          credential cards above */}
      <div className="mx-auto mt-14 grid max-w-6xl gap-12 sm:mt-16 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <FadeIn>
          <h3 className="font-display text-xl font-bold sm:text-2xl">Competitions</h3>
          <ul className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
            {competitions.map((c) => (
              <li key={c.event} className="py-4">
                <p className="font-medium leading-snug">
                  {c.result}, {c.event}
                </p>
                <p className="mt-1 text-sm font-light leading-relaxed text-muted">
                  {c.organiser}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-xl font-bold sm:text-2xl">Publications</h3>
            <a
              href={scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              Google Scholar profile
            </a>
          </div>
          <ul className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
            {publications.map((p) => (
              <li key={p.title} className="py-4">
                <p className="font-medium leading-snug">{p.title}</p>
                <p className="mt-1 text-sm font-light leading-relaxed text-muted">
                  {p.venue}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
