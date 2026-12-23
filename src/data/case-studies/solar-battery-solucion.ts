import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "solar-battery-solucion",
  projectTitle: "Solar Battery Solucion (SBS)",
  displayTitle: "Solar Battery Solucion",
  seoTitle: "Spanish and English website for business battery storage",
  headline:
    "The public website of SBS, a battery storage brand in the Dominican Republic, in Spanish and English. The hardware comes from AmpereArc, and the product list updates itself from AmpereArc's catalogue.",
  problem:
    "SBS sells battery storage to businesses. Large sites get battery containers, smaller ones get compact units, and there is backup power (UPS) for work that must not stop. The hardware comes from AmpereArc, which keeps its catalogue on another website and changes it there. SBS needed a site that explains the products in Spanish first and in English as well, and that does not keep showing an old list.",
  role: "I am the main author. The design already existed as a Figma file. I built the site from it in May 2026, with the two languages and the link to AmpereArc's catalogue, which I reworked in August. Colleagues have made small changes since, such as adding social media links.",
  approach: [
    {
      title: "Spanish first, then English",
      body: "A visitor sees the site in Spanish first. One switch changes every page to English, and the browser remembers the choice for the next visit. If a translation is missing, the site cannot be built, so the gap is found early. Only the product descriptions stay in English on the Spanish page, because that is how they come from AmpereArc.",
      figure: {
        src: "/images/solar-battery-solucion.webp",
        alt: "Home page of Solar Battery Solucion in Spanish, with the brand name in large letters, a switch between Spanish and English, and a note that it is powered by AmpereArc",
        caption:
          "The public home page in Spanish, December 2026. The switch at the top right changes the language.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "A list that updates itself",
      body: "On 23 December 2026 the site showed ten products, read from AmpereArc's public pages. Those pages are its second choice. First it asks AmpereArc's product service, which hands out the list directly, and if both fail it shows a saved copy. A line under the list says which source was used and when. SBS also offers monitoring for its batteries, which this website describes and does not run.",
    },
    {
      title: "No database to look after",
      body: "There is no database behind the site and no sign-in. Most pages are built ahead of time and served as finished files, which leaves little that can break. Only the product list is renewed later. For that the site asks AmpereArc at most once an hour, waits when the service says it is busy, and gives up after two more tries.",
    },
  ],
  decisions: [
    {
      choice: "Read the product list from AmpereArc instead of typing it again.",
      reason:
        "Copying the products by hand is simple, but the copy is out of date after the first change. So the site asks AmpereArc instead. That makes it depend on another website, which is why it has two ways to fall back. In August 2026 AmpereArc's product service was not running yet, and the site used the public pages.",
    },
    {
      choice: "Leave prices and technical figures out of the saved copy.",
      reason:
        "Visitors see the saved copy only when everything else has failed, so it is also the version most likely to be old. With prices it would look more complete, but a wrong price is worse than no price. It holds names, pictures and descriptions instead.",
    },
    {
      choice: "Write each sentence in Spanish and English together.",
      reason:
        "Many sites are written in English and translated at the end. Here Spanish is the default, and each sentence sits next to its English version, so neither language is an afterthought. Every change has to be written twice, though.",
    },
  ],
  architecture: [
    "Next.js 16, React 19 and TypeScript, with Tailwind CSS",
    "Pages built ahead of time; the product list is renewed at most once an hour",
    "Product source 1: AmpereArc's product API, with retries that respect its limits",
    "Product source 2: product data (schema.org) on AmpereArc's public pages, read with Cheerio",
    "Product source 3: a saved copy without prices or technical figures",
    "Content files that hold every text in Spanish and English",
    "No database and no sign-in",
  ],
  outcomes: [
    { value: "Live", label: "Public at solarbatterysolucion.com" },
    { value: "2 languages", label: "Spanish by default, English with one switch" },
    { value: "10 products", label: "Read from AmpereArc on 23 December 2026" },
    { value: "3 sources", label: "Product service, public pages, then a saved copy" },
  ],
};
