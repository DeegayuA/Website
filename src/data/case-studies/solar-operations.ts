import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "solar-operations",
  projectTitle: "Solar Sales & Service Platform (LK & UK)",
  displayTitle: "Solar Sales & Service",
  seoTitle: "Solar CRM, quotation and field service software",
  headline:
    "Alta Vision's solar business runs on this system, from the first phone call to a service visit years later. Sri Lanka and the UK share one app, each with its own database, currency and rules.",
  problem:
    "One solar customer deals with sales, finance, the crew that installs the system, and then the service team for years. If each of them keeps a separate list, the same customer exists four times and the lists drift apart. Alta Vision also works in two countries, with different currencies, taxes and rules for the power grid. The finance team also needed a closed month to stay closed.",
  role: "I am the tech lead. In 2026 I built the first version as main developer, with AI coding agents working from my specs. That work includes the two-country design, the maintenance freeze, the EV charger flow and the first version of month closing. Since October 2026 the team has written most new code, including the store and cash book.",
  approach: [
    {
      title: "One record per customer",
      body: "Somebody calls about solar. The call becomes a lead, then a proposal, a quotation, an invoice, a project and a service plan, and nobody has to type it all again. Field crews get their day as a route on a map, with a checklist for each visit. A problem at a site becomes a ticket linked to that site.",
    },
    {
      title: "Too many logins at once",
      body: "The system also reads how much power the sites generate. The readings come from the company that makes the inverters, the devices that turn solar power into mains power. Once, about 1,800 readings started at the same moment. Each one asked for its own login, and the maker's service refused them. Now all readings share one login, and only a few run at a time.",
    },
    {
      title: "Sri Lanka and the UK",
      body: "On the Sri Lankan web address, staff see the Sri Lankan database, with rupees and a choice of English, Sinhala or Tamil. The UK addresses open the UK database, with pounds and English. The live app has no menu to change the country. With one, it would be easy to write a UK invoice into the Sri Lankan books. An account in one country gives no rights in the other.",
    },
    {
      title: "Closing the month",
      body: "At the end of a month the system prepares a report of what was invoiced, collected and still owed. Two different people approve it. If nobody signs, the month closes by itself from the eighth day, and the record says so. After that, no invoice or receipt can be given a date in that month. The lock sits in the database, so it holds even if someone finds a way around the screens. The top administrator can reopen one month, but only until midnight.",
    },
  ],
  decisions: [
    {
      choice: "One app serves both countries, with a separate database for each.",
      reason:
        "Two copies of the app would keep the countries apart most safely. But every fix would have to be made twice, and the copies would drift apart. With one shared database, a single forgotten filter could show UK customers to the wrong team. So we have one app and two databases, and the server has to check on every request which country it is serving.",
    },
    {
      choice: "During maintenance the database itself refuses to save changes.",
      reason:
        "While we change the data behind the app, nobody else should save anything. A banner does not stop a phone that was left open from doing so. That is why the database refuses every change, except from admins. People who may read the data can still read it during that time.",
    },
    {
      choice: "Jobs for electric vehicle (EV) chargers follow the same path as solar jobs.",
      reason:
        "A separate module for EV chargers would have looked tidier on paper. Then we would have two sets of invoices, access rules and dashboards, and they would slowly disagree. Instead, each job has a type, which is solar, EV or both. UK jobs also get a compliance checklist, with steps such as telling the grid operator. On EV jobs the solar fields stay empty.",
    },
    {
      choice: "We counted the database reads before trying to save money.",
      reason:
        "The database charges for every record it reads, about 1.5 million a day in August 2026. One page alone needed about 5,515 reads when opened from scratch. We would have blamed its own lists, but those are small. Most of the reads were for old imported records, and the notification bell added more. Our changes take away about 2,835 of them, roughly half. The total was not measured again after release.",
    },
  ],
  architecture: [
    "Web app: Next.js 16, React 18 and TypeScript on Netlify",
    "Data: Cloud Firestore, one live database and one test database for each country",
    "Access: Firebase sign-in, roles, and database rules that repeat every important check",
    "Scheduled work: Firebase Cloud Functions for monthly reports and reminders",
    "Documents: Word files with docx, PDF files with Puppeteer",
    "Maps: Leaflet for service routes and site locations",
    "Text recognition: tesseract.js with rules to sort lead documents",
    "Quality: Vitest for logic and database rules",
  ],
  outcomes: [
    { value: "2 countries", label: "Served live by one app, each with a separate database" },
    { value: "2,169 sites", label: "Site records on 23 Dec 2026" },
    { value: "3 languages", label: "English, Sinhala and Tamil on the Sri Lankan site" },
    { value: "About 2,800", label: "Fewer database reads per fresh page load, by calculation" },
  ],
};
