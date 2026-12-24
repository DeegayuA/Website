import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/data/caseStudies";
import { gallery } from "@/data/gallery";
import { guides } from "@/data/guides";
import { imageAlt, projects, type Project } from "@/data/projects";
import { site } from "@/data/site";
import {
  getRepoActivity,
  githubRepoFromLinks,
  type RepoActivity,
} from "@/lib/github";
import {
  CONTENT_UPDATED,
  PERSON_ID,
  WEBSITE_ID,
  clip,
  jsonLdProps,
} from "@/lib/seo";
import { CommitMap } from "@/components/CommitMap";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { FigureButton, Gallery } from "@/components/Gallery";
import { BrandIcon, hasBrandIcon } from "@/components/BrandIcon";
import { SocialIcon } from "@/components/SocialIcon";

/* Same 6-hour ISR cadence as the home page, for the commit map. */
export const revalidate = 21600;

const fmtMonth = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

/** The chapter figure that is also the cover picture: shown once, at the top. */
const coverFigure = (study: CaseStudy, project?: Project) =>
  study.approach.find((c) => c.figure && c.figure.src === project?.image)
    ?.figure;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const project = projects.find((p) => p.title === study.projectTitle);
  const description = clip(study.headline);
  /* Only state a size that is recorded; a wrong one is worse than none */
  const figure = coverFigure(study, project);
  const imageSize = figure
    ? { width: figure.width, height: figure.height }
    : project?.imageSize;
  return {
    title: study.seoTitle,
    description,
    alternates: { canonical: `/work/${slug}` },
    /* openGraph merges shallowly — the layout's url/siteName/locale would
       vanish unless restated here */
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      siteName: site.name,
      locale: "en_GB",
      title: study.seoTitle,
      description,
      authors: [site.url],
      modifiedTime: CONTENT_UPDATED,
      images: project
        ? [{ url: project.image, alt: figure?.alt ?? imageAlt(project), ...imageSize }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: study.seoTitle,
      description,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const project = projects.find((p) => p.title === study.projectTitle);
  if (!project) notFound();
  const cover = coverFigure(study, project);
  const pictures = gallery[study.projectTitle];
  const guide = guides[slug];

  const repo = githubRepoFromLinks(project.links);
  const activity: RepoActivity | null = repo ? await getRepoActivity(repo) : null;

  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  /* Private/internal projects have no repo activity or links to show */
  const hasStatus = !!activity || project.links.length > 0;
  const statusTitle = activity ? "Where it stands" : "Links";

  const navItems = [
    { id: "context", label: "Context" },
    ...study.approach.map((chapter, i) => ({
      id: `chapter-${i + 1}`,
      label: chapter.title.split(/[—:,]/)[0].trim(),
    })),
    ...(study.decisions ? [{ id: "decisions", label: "Decisions" }] : []),
    ...(guide ? [{ id: "guide", label: "User guide" }] : []),
    { id: "stack", label: "Stack" },
    ...(study.roadmap ? [{ id: "roadmap", label: "Roadmap" }] : []),
    ...(hasStatus ? [{ id: "outcomes", label: statusTitle }] : []),
  ];

  const url = `${site.url}/work/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: study.displayTitle, item: url },
        ],
      },
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: study.seoTitle,
        description: study.headline,
        image: `${site.url}${project.image}`,
        url,
        mainEntityOfPage: url,
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "en-GB",
        about: {
          "@type": "CreativeWork",
          name: study.projectTitle,
          description: project.tagline,
          // The repo's dates belong to the project, not to this article
          ...(activity?.startDate ? { dateCreated: activity.startDate } : {}),
          ...(activity?.lastPush ? { dateModified: activity.lastPush } : {}),
        },
        keywords: project.tech.join(", "),
        dateModified: CONTENT_UPDATED,
        // Name and url repeated: the full Person node is on the home page
        author: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: site.name,
          url: site.url,
        },
      },
    ],
  };

  return (
    <article className="mx-auto w-[min(72rem,calc(100%-2.5rem))] pb-24 pt-28 sm:pt-32">
      <script {...jsonLdProps(jsonLd)} />
      {/* ── Masthead ─────────────────────────────────────────── */}
      <header>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted transition-colors duration-200 hover:text-foreground"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          All work
        </Link>

        <p className="mt-8 text-sm font-medium text-muted">
          {project.status ? `Status: ${project.status}` : "Case study"}
        </p>
        <h1 className="hero-heading mt-3 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight">
          {study.displayTitle}
        </h1>
        <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          {study.headline}
        </p>

        {/* Outcome stats */}
        <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {study.outcomes.map((outcome) => (
            <div
              key={outcome.label}
              /* flex makes the order-* value-first swap actually apply */
              className="glass glass-lens bevel flex flex-col rounded-2xl p-4 sm:p-5"
            >
              <dt className="order-2 mt-1.5 text-xs leading-snug text-muted sm:text-sm">
                {outcome.label}
              </dt>
              <dd className="order-1 font-display text-xl font-black leading-tight sm:text-2xl">
                {outcome.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── Hero screenshot ──────────────────────────────────── */}
      <figure className="mt-10 sm:mt-14">
        <FigureButton
          picture={
            cover ?? {
              src: project.image,
              alt: imageAlt(project),
              width: project.imageSize?.width ?? 1600,
              height: project.imageSize?.height ?? 900,
            }
          }
          fetchPriority="high"
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="rounded-[1.6rem]"
        />
        {cover && (
          <figcaption className="mt-3 text-sm leading-relaxed text-muted">
            {cover.caption}
          </figcaption>
        )}
      </figure>

      {pictures && <Gallery pictures={pictures} />}

      {/* ── Body: chapter rail + prose ───────────────────────── */}
      <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <CaseStudyNav items={navItems} />

        <div className="min-w-0 max-w-3xl">
          <section id="context" className="scroll-mt-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Context
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted">
              {study.problem}
            </p>
            <p className="mt-4 border-l-2 border-foreground pl-4 text-pretty font-medium leading-relaxed">
              {study.role}
            </p>
          </section>

          {study.approach.map((chapter, i) => (
            <section
              key={chapter.title}
              id={`chapter-${i + 1}`}
              className="mt-14 scroll-mt-6"
            >
              <p className="label uppercase tracking-widest text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {chapter.title}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted">
                {chapter.body}
              </p>
              {chapter.figure && chapter.figure !== cover && (
                <figure className="mt-6">
                  <FigureButton
                    picture={chapter.figure}
                    sizes="(max-width: 1024px) 100vw, 768px"
                    className="rounded-2xl"
                  />
                  <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                    {chapter.figure.caption}
                  </figcaption>
                </figure>
              )}
            </section>
          ))}

          {study.decisions && (
            <section id="decisions" className="mt-14 scroll-mt-6">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Decisions that mattered
              </h2>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {study.decisions.map((decision) => (
                  <div key={decision.choice} className="py-5">
                    <dt className="text-pretty font-semibold leading-snug">
                      {decision.choice}
                    </dt>
                    <dd className="mt-2 text-pretty leading-relaxed text-muted">
                      {decision.reason}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {guide && (
            <section id="guide" className="mt-14 scroll-mt-6">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                User guide, short version
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted">{guide.intro}</p>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {guide.sections.map((part, i) => (
                  <details key={part.title} id={`guide-${i + 1}`} name="guide" open={i === 0} className="group/part">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                      {part.title}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-[rotate] duration-200 group-open/part:rotate-180"
                      />
                    </summary>
                    <p className="pb-5 text-pretty leading-relaxed text-muted">{part.body}</p>
                  </details>
                ))}
              </div>
              <h3 className="mt-8 font-semibold">
                Some of the {guide.allChapters} chapters in the full guide
              </h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                {guide.chapters.join(", ")}.
              </p>
              <h3 className="mt-8 font-semibold">Links</h3>
              <ul className="mt-3 space-y-4">
                {guide.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-1.5 font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-current"
                    >
                      {link.label}
                      <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 self-center" />
                    </a>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{link.note}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="stack" className="mt-14 scroll-mt-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Stack &amp; architecture
            </h2>
            <ul className="mt-5 space-y-2.5">
              {study.architecture.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-sm leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-foreground"
                  />
                  {line}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--glass-border) px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
                >
                  {hasBrandIcon(tech) && <BrandIcon name={tech} size={12} />}
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {study.roadmap && (
            <section id="roadmap" className="mt-14 scroll-mt-6">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                What comes next
              </h2>
              <ol className="mt-5 space-y-6">
                {study.roadmap.map((milestone, i) => (
                  <li key={milestone.title} className="border-l-2 border-line pl-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {String(i + 1).padStart(2, "0")} · {milestone.status}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                      {milestone.body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {hasStatus && (
          <section id="outcomes" className="mt-14 scroll-mt-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {statusTitle}
            </h2>

            <div className="glass glass-lens bevel mt-5 rounded-2xl p-5 sm:p-7">
              {activity && (
                <>
                  {/* Repo vitals */}
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Commits
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-black leading-none sm:text-3xl">
                        {activity.totalCommits.toLocaleString()}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Started
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-black leading-none sm:text-3xl">
                        {activity.startDate ? fmtMonth(activity.startDate) : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Last push
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-black leading-none sm:text-3xl">
                        {activity.lastPush ? fmtMonth(activity.lastPush) : "—"}
                      </dd>
                    </div>
                  </dl>

                  {/* Full development span */}
                  <div className="mt-7">
                    <CommitMap activity={activity} variant="panel" />
                  </div>
                </>
              )}

              {project.links.length > 0 && (
                <div
                  className={`flex flex-wrap gap-3 ${activity ? "mt-7 border-t border-line pt-6" : ""}`}
                >
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-slab px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-slab-fg shadow-lg transition-transform duration-300 ease-out hover:scale-[1.04] active:scale-95"
                    >
                      {link.label.toLowerCase().includes("github") ? (
                        <SocialIcon name="github" size={14} />
                      ) : (
                        <ArrowUpRight size={14} aria-hidden="true" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
          )}
        </div>
      </div>

      {/* ── Next case study ──────────────────────────────────── */}
      <footer className="mt-20 border-t border-line pt-10 sm:mt-24">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-4"
        >
          <div>
            <p className="label uppercase tracking-widest text-muted">
              Next case study
            </p>
            <p className="mt-2 font-display text-2xl font-black uppercase tracking-tight sm:text-4xl">
              {next.displayTitle}
            </p>
          </div>
          <ArrowRight
            size={28}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-2"
          />
        </Link>
      </footer>
    </article>
  );
}
