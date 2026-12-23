import { caseStudies, caseStudySlugFor } from "@/data/caseStudies";
import { certifications } from "@/data/certifications";
import { education, work, type TimelineEntry } from "@/data/experience";
import { projects } from "@/data/projects";
import { publications, scholarUrl } from "@/data/recognition";
import { site, socials } from "@/data/site";
import { CONTENT_UPDATED, SITE_DESCRIPTION } from "@/lib/seo";

/* llms.txt (llmstxt.org): a Markdown summary for AI assistants. Built from
   the same data files as the pages, so it cannot fall behind them. */
export const dynamic = "force-static";

const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

const entry = ({ title, org, period, ongoing }: TimelineEntry) =>
  `- ${title}, ${org} (${period.replace(/\s*[—–]\s*/, " to ")}${ongoing ? ", in progress" : ""})`;

export function GET() {
  const studies = caseStudies.map((study) => {
    const project = projects.find((p) => p.title === study.projectTitle);
    const status = project?.status ? ` Status: ${sentence(project.status)}` : "";
    return `- [${study.displayTitle}](${site.url}/work/${study.slug}): ${sentence(study.headline)}${status}`;
  });

  const otherProjects = projects
    .filter((p) => !caseStudySlugFor(p.title))
    .map((p) => {
      const status = p.status ? ` Status: ${sentence(p.status)}` : "";
      return `- [${p.title}](${p.links[0]?.href ?? `${site.url}/#projects`}): ${sentence(p.tagline)}${status}`;
    });

  const body = `# ${site.name}

> ${SITE_DESCRIPTION}

${site.bio}

Work, newest first:

${work.map(entry).join("\n")}

Education:

${education.map(entry).join("\n")}

Certifications:

${certifications.map((c) => `- ${c.title}, ${c.issuer} (${c.issued.replace("Issued ", "")})`).join("\n")}

Publications:

${publications.map((p) => `- ${p.title}. ${p.venue}`).join("\n")}

Contact: ${site.email}. Based in ${site.location}. ${site.availability}

Content last updated: ${CONTENT_UPDATED}

## Case studies

${studies.join("\n")}

## Profile

- [Portfolio](${site.url}): Home page with projects, experience and contact form
- [CV](${site.url}${site.cv}): PDF
- [Full text of every case study](${site.url}/llms-full.txt): One Markdown file with the decisions, the technical lists and the results
${socials
  .filter((s) => !["instagram", "facebook"].includes(s.icon))
  .map((s) => `- [${s.label}](${s.href})`)
  .join("\n")}
- [Google Scholar](${scholarUrl})

## Other projects

${otherProjects.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
