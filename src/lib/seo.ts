import { site } from "@/data/site";

/* Search and structured-data helpers shared by the metadata, the JSON-LD
   blocks, sitemap.ts and llms.txt. */

/** Date of the last real content change. Bump it when the text changes: a
    date that moves on every deploy is one search engines learn to ignore. */
export const CONTENT_UPDATED = "2026-12-23";

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export const SITE_TITLE = `${site.name} | AI + Industrial IoT Tech Lead, Sri Lanka`;

/** 150 to 160 characters, so search results show it whole. */
export const SITE_DESCRIPTION =
  "AI and industrial IoT tech lead in Sri Lanka. I lead microgrid SCADA, AI energy management and on-premises PPE detection, and take selected freelance projects.";

/** Shorten text for a meta description: whole sentences if enough of them
    fit, otherwise whole words and an ellipsis. */
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  const sentenceEnd = text.slice(0, max + 1).search(/[.!?]\s(?!.*[.!?]\s)/);
  if (sentenceEnd >= max * 0.55) return text.slice(0, sentenceEnd + 1);
  const words = text.slice(0, max).replace(/\s+\S*$/, "");
  return `${words.replace(/[\s,;:.–—-]+$/, "")}…`;
}

/** Props for a <script type="application/ld+json">, with "<" escaped so data
    can never close the tag. */
export const jsonLdProps = (data: unknown) => ({
  type: "application/ld+json",
  dangerouslySetInnerHTML: {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  },
});
