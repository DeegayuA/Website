import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { CONTENT_UPDATED, SITE_DESCRIPTION } from "@/lib/seo";

/* The long version of llms.txt: every case study in one Markdown file, for AI
   assistants that read a site in a single request. Same data as the pages. */
export const dynamic = "force-static";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

export function GET() {
  const studies = caseStudies.map((study) => {
    const project = projects.find((p) => p.title === study.projectTitle);
    return [
      `## ${study.displayTitle}`,
      study.headline,
      list([
        `Page: ${site.url}/work/${study.slug}`,
        ...(project?.status ? [`Status: ${project.status}`] : []),
        ...(project ? [`Technology: ${project.tech.join(", ")}`] : []),
        ...(project?.links ?? []).map((l) => `${l.label}: ${l.href}`),
      ]),
      `### The problem\n\n${study.problem}`,
      `### Role of ${site.name}\n\n${study.role}`,
      ...study.approach.map((c) => `### ${c.title}\n\n${c.body}`),
      ...(study.decisions
        ? [`### Decisions\n\n${list(study.decisions.map((d) => `${d.choice} ${d.reason}`))}`]
        : []),
      `### Technical details\n\n${list(study.architecture)}`,
      `### Results\n\n${list(study.outcomes.map((o) => `${o.value}: ${o.label}`))}`,
      ...(study.roadmap
        ? [`### What comes next\n\n${list(study.roadmap.map((m) => `${m.title} (${m.status}): ${m.body}`))}`]
        : []),
    ].join("\n\n");
  });

  const body = [
    `# ${site.name}: all case studies`,
    `> ${SITE_DESCRIPTION}`,
    `Short summary and contact: ${site.url}/llms.txt. Content last updated: ${CONTENT_UPDATED}`,
    ...studies,
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
