import { Hero } from "@/components/Hero";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { HowIWork } from "@/components/HowIWork";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { site, skills, socials } from "@/data/site";
import { education, work } from "@/data/experience";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import { certifications } from "@/data/certifications";
import { competitions, scholarUrl } from "@/data/recognition";
import {
  CONTENT_UPDATED,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_TITLE,
  WEBSITE_ID,
  jsonLdProps,
} from "@/lib/seo";
import {
  getRepoActivity,
  getUserContributions,
  githubRepoFromLinks,
  type RepoActivity,
} from "@/lib/github";

/* GitHub data refreshes every 6h via ISR — the page re-renders itself in the
   background on Vercel, keeping commit maps current for every repo (owned,
   contributed, open source) with no per-repo webhook setup. */
export const revalidate = 21600;

export const metadata = {
  alternates: { canonical: "/" },
};

/** The freelance services as search engines read them. Keep the names in
    step with the list in components/Services.tsx. */
const services = [
  {
    name: "Control-room screens (SCADA) for plants and microgrids",
    description:
      "One screen that shows what a plant is doing now, what it did before and what needs attention.",
  },
  {
    name: "Camera AI that runs on your own server",
    description:
      "Cameras that count products or check protective equipment (PPE), with the video kept on site.",
  },
  {
    name: "Energy, metering and EV charging",
    description:
      "Energy metering and AI-assisted energy planning. Sharing power between electric vehicle chargers is still research.",
  },
  {
    name: "Web platforms and internal tools",
    description:
      "Web applications with roles, approvals that follow your rules and a record of every step.",
  },
];

/** "Department of X, Faculty of Y, University of Z (UOZ)" → "University of Z" */
const university = (org: string) => ({
  "@type": "CollegeOrUniversity",
  name: org.match(/University of \w+/)?.[0] ?? org,
});

/** Structured data: one linked @graph, so search engines and AI assistants
    resolve person, website, page and work as connected entities. */
function JsonLd() {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: site.sinhalaName,
    url: site.url,
    image: `${site.url}/images/profile.webp`,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    jobTitle: work[0].title,
    description: SITE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kadawatha",
      addressCountry: "LK",
    },
    worksFor: { "@type": "Organization", name: "Alta Vision PLC" },
    // Finished degrees only; the one still running is an affiliation
    alumniOf: [
      ...new Map(
        education
          .filter((e) => !e.ongoing)
          .map((e) => university(e.org))
          .map((u) => [u.name, u]),
      ).values(),
    ],
    affiliation: education.filter((e) => e.ongoing).map((e) => university(e.org)),
    hasCredential: [
      ...education
        .filter((e) => !e.ongoing)
        .map((e) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: e.title,
          recognizedBy: university(e.org),
        })),
      ...certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: c.title,
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
    ],
    award: competitions
      .filter((c) => c.result !== "Participant")
      .map((c) => `${c.result}, ${c.event} (${c.organiser})`),
    knowsAbout: [
      "Microgrid SCADA",
      "AI energy management",
      "PPE detection",
      "OCPP EV charging",
      ...skills,
    ],
    sameAs: [...socials.map((s) => s.href), scholarUrl],
    hasOfferCatalog: { "@id": `${site.url}/#services` },
  };
  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: site.url,
    inLanguage: "en-GB",
    publisher: { "@id": PERSON_ID },
    description: `Portfolio of ${site.name}, ${work[0].title} at Alta Vision PLC, Sri Lanka.`,
  };
  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: site.url,
    name: SITE_TITLE,
    dateModified: CONTENT_UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
  const caseStudyList = {
    "@type": "ItemList",
    "@id": `${site.url}/#case-studies`,
    name: "Case studies",
    numberOfItems: caseStudies.length,
    itemListElement: caseStudies.map((study, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: study.displayTitle,
      url: `${site.url}/work/${study.slug}`,
    })),
  };
  const offerCatalog = {
    "@type": "OfferCatalog",
    "@id": `${site.url}/#services`,
    name: "Freelance services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        ...service,
        provider: { "@id": PERSON_ID },
      },
    })),
  };
  return (
    <script
      {...jsonLdProps({
        "@context": "https://schema.org",
        "@graph": [person, website, profilePage, caseStudyList, offerCatalog],
      })}
    />
  );
}

export default async function Home() {
  // Commit activity for every project with a GitHub link; failures skip silently
  const activity: Record<string, RepoActivity> = {};
  await Promise.all(
    projects.map(async (project) => {
      const repo = githubRepoFromLinks(project.links);
      if (!repo) return;
      const result = await getRepoActivity(repo);
      if (result) activity[project.title] = result;
    }),
  );

  // The About graph uses the user's real GitHub contribution calendar — the
  // exact data behind the profile graph (all repos, only their activity).
  // Null without GITHUB_TOKEN; the section hides itself then.
  const combined = await getUserContributions("DeegayuA");

  return (
    <>
      <JsonLd />
      <Hero />
      <SkillsMarquee />
      <About contributions={combined} />
      <Projects activity={activity} />
      <HowIWork recent={combined?.[0]} />
      <Experience />
      <Certifications />
      <Services />
      <Contact />
    </>
  );
}
