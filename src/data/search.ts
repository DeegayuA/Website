/** Everything the search finds. It is made from the other data files, so a new
    project, chapter or job is found without a change here. */

import { caseStudies } from "@/data/caseStudies";
import { certifications, certTitle } from "@/data/certifications";
import { education, work, type TimelineEntry } from "@/data/experience";
import { guides } from "@/data/guides";
import { claims, steps } from "@/data/howIWork";
import { cardId, categories, projects } from "@/data/projects";
import { competitions, publications, scholarUrl } from "@/data/recognition";
import { offers } from "@/data/services";
import { site, skills, socials } from "@/data/site";
import type { SearchItem } from "@/lib/search";
import { slug } from "@/lib/utils";

const pages: SearchItem[] = [
  {
    kind: "page",
    title: "Projects",
    place: "Page",
    href: "/#projects",
    text: `${projects.length} projects with pictures. ${caseStudies.length} of them have a page with the full story.`,
    words: "selected work project portfolio case studies examples demos",
    first: true,
  },
  {
    kind: "page",
    title: "Experience and education",
    place: "Page",
    href: "/#experience",
    text: "My jobs and my degrees, the newest first.",
    words: "career employment job jobs work history degree university study studies qualifications",
    first: true,
  },
  {
    kind: "page",
    title: "Freelance",
    place: "Page",
    href: "/#services",
    text: "I have a full-time role, so I take on only a few projects. These are the ones I can help with most.",
    words: "hire hiring services offer price how much does it cost rate quote contract contractor consultant consulting availability available for remote work",
    first: true,
  },
  {
    kind: "page",
    title: "How I work",
    place: "Page",
    href: "/#how-i-work",
    text: steps.map((step) => `${step.title}. ${step.body}`).join(" "),
    words: "process method quality testing review claude agents llm",
    first: true,
  },
  {
    kind: "page",
    title: "About me",
    place: "Page",
    href: "/#about",
    text: site.bio,
    tech: skills.join(", "),
    words: `who are you yourself profile skills tech stack background lives ${site.location} ${site.name} ${site.sinhalaName} r&d senior software architect developer team leader electrical frontend front-end backend back-end full-stack fullstack`,
  },
  {
    kind: "page",
    title: "Certifications, competitions and publications",
    place: "Page",
    href: "/#certifications",
    text: "Certificates from courses, results in competitions and the abstracts I published.",
    words: "certificate awards prizes papers research",
  },
  {
    kind: "page",
    title: "GitHub calendar",
    place: "Page",
    href: "/#github-calendar",
    text: "What I did on GitHub, day by day, with the public holidays of Sri Lanka and the Sundays.",
    words: "commits contributions activity graph",
  },
  {
    kind: "page",
    title: "Contact",
    place: "Page",
    href: "/#contact",
    text: site.availability,
    words: "get in touch details info information hire hiring open to work send a message write call talk form reach book a meeting",
  },
];

const contact: SearchItem[] = [
  {
    kind: "contact",
    title: "CV",
    place: "PDF",
    href: site.cv,
    text: "My CV, to read, print or send on.",
    words: "resume curriculum vitae pdf download",
    first: true,
  },
  {
    kind: "contact",
    title: "WhatsApp",
    place: "Contact",
    href: site.whatsapp,
    text: site.phone,
    words: "contact message chat number phone",
    first: true,
  },
  {
    kind: "contact",
    title: "Email",
    place: "Contact",
    href: `mailto:${site.email}`,
    text: site.email,
    words: "contact mail e-mail write message address",
    first: true,
  },
  {
    kind: "contact",
    title: "Phone",
    place: "Contact",
    href: site.phoneHref,
    text: site.phone,
    // The number without spaces, with and without the code of the country
    words: `contact number call telephone mobile ${site.phoneHref.slice(5)} ${site.phoneHref.replace("tel:+94", "0")}`,
  },
  {
    kind: "contact",
    title: "Location",
    place: "Contact",
    href: site.locationUrl,
    text: site.location,
    words: "address map city country where are you based",
  },
  ...[...socials, { label: "Google Scholar", href: scholarUrl }].map(
    ({ label, href }): SearchItem => ({
      kind: "contact",
      title: label,
      place: "Profile",
      href,
      text: href.replace(/^https:\/\/(www\.)?|\/$|\?.*$/g, ""),
      words: "profile social media account",
    }),
  ),
];

/** "Next.js" is often typed as "nextjs", "Spring Boot" as "springboot" and "React" as "reactjs" */
const joined = (names: string[]) =>
  names
    .map((name) => (/^React( \d+)?$/.test(name) ? "Reactjs" : name.replace(/\W/g, "")))
    .filter((name, i) => name !== names[i])
    .join(" ");

/** Names that people of the field use and the site does not */
const alsoCalled: Record<string, string> = {
  "Rajarata University Microgrid": "HMI PLC industrial automation digital twin RUSL",
  "AI Energy Manager for Microgrids": "EMS system forecasting optimisation load shedding",
  "PPE & Camera Safety Platform": "helmet vest hard hat object computer vision on-premise",
  "Coconut Counting on Live Conveyors": "object product",
  "IESL Website, Apps & Member System": "digital platform",
  "Fleet Flow": "lorry vehicle tracking dock yard warehouse logistics FMCG CCTV",
  "NN-Auto-Car: Master's Capstone": "self-driving driverless car reinforcement learning thesis",
  "Solar Plant SCADA": "power plant PV control systems",
  "AmpereArc Production Floor Management System": "manufacturing inventory warehouse quality control",
  "Workforce Attendance Platform": "HR time tracking",
  LogPup: "project management kanban",
  "Queue Management for Healthcare": "hospital clinic medical",
  "Home Automation, CCTV & Networks": "wifi",
  GreenWing: "drone quadcopter agriculture farm farming embedded system microcontroller",
  "TV Home": "ambilight ambient light bias lighting launcher smart TV Google TV LED strip WS2812B HyperHDR",
  "Home Server Cluster & AI Agents": "homelab self-hosted interests",
};

const projectItems = projects.map((project): SearchItem => {
  const study = caseStudies.find((c) => c.projectTitle === project.title);
  return {
    kind: "project",
    title: project.title,
    place: "Project",
    href: study ? `/work/${study.slug}` : `/#${cardId(project)}`,
    text: [
      `${project.tagline}. ${project.description}`,
      ...(study?.outcomes ?? []).map((outcome) => `${outcome.value}: ${outcome.label}.`),
    ].join(" "),
    tech: project.tech.join(", "),
    words: [
      project.status,
      study?.seoTitle, // the words people type into a search engine
      alsoCalled[project.title],
      joined(project.tech),
      ...categories.filter((c) => project.categories.some((own) => own === c.value)).map((c) => c.label),
    ].join(" "),
  };
});

/** The parts of the story pages, with the names they have there */
const chapters = caseStudies.flatMap((study): SearchItem[] => {
  const guide = guides[study.slug];
  const part = (id: string, title: string, texts: string[]): SearchItem => ({
    kind: "chapter",
    title,
    place: study.displayTitle,
    href: `/work/${study.slug}#${id}`,
    text: texts.join(" "),
  });
  return [
    part("context", "Context", [study.problem, study.role]),
    ...study.approach.map((chapter, i) => part(`chapter-${i + 1}`, chapter.title, [chapter.body])),
    ...(study.decisions
      ? [part("decisions", "Decisions that mattered", study.decisions.flatMap((d) => [d.choice, d.reason]))]
      : []),
    ...(guide
      ? [
          part("guide", "User guide, short version", [guide.intro, `${guide.chapters.join(", ")}.`]),
          ...guide.sections.map((section, i) => part(`guide-${i + 1}`, section.title, [section.body])),
        ]
      : []),
    part("stack", "Stack & architecture", [`${study.architecture.join(". ")}.`]),
    ...(study.roadmap ? [part("roadmap", "What comes next", study.roadmap.map((m) => `${m.title}: ${m.body}`))] : []),
  ];
});

const timeline = (kind: "work" | "study", place: string, entries: TimelineEntry[]) =>
  entries.map(
    (entry): SearchItem => ({
      kind,
      title: entry.title,
      place,
      href: `/#${slug(entry.title)}`,
      text: [`${entry.org}, ${entry.period}.`, entry.detail].join(" "),
      words: kind === "study" ? (entry.title.startsWith("Master") ? "masters msc m.sc" : "bachelor") : undefined,
    }),
  );

export const searchItems: SearchItem[] = [
  ...pages,
  ...contact,
  ...projectItems,
  ...offers.map(
    (offer): SearchItem => ({
      kind: "service",
      title: offer.title,
      place: "Freelance",
      href: `/#${slug(offer.title)}`,
      text: `${offer.result} ${offer.proof}`,
    }),
  ),
  ...claims.map(
    ({ claim, body }, i): SearchItem => ({
      kind: "chapter",
      title: claim,
      place: "How I work",
      href: `/#how-i-work-${i}`,
      text: body,
    }),
  ),
  ...timeline("work", "Job", work),
  ...timeline("study", "Degree", education),
  ...chapters,
  ...certifications.map(
    (cert): SearchItem => ({
      kind: "award",
      title: certTitle(cert.title),
      place: "Certificate",
      href: `/#${slug(cert.title)}`,
      text: `${cert.issuer}, ${cert.issued.replace("Issued ", "")}`,
      tech: cert.skills?.join(", "),
    }),
  ),
  ...competitions.map(
    (c): SearchItem => ({
      kind: "award",
      title: `${c.result}, ${c.event}`,
      place: "Competition",
      href: `/#${slug(c.event)}`,
      text: c.organiser,
    }),
  ),
  ...publications.map(
    (p): SearchItem => ({
      kind: "award",
      title: p.title,
      place: "Publication",
      href: `/#${slug(p.title)}`,
      text: p.venue,
    }),
  ),
];
