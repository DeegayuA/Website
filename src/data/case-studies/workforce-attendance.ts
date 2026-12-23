import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "workforce-attendance",
  projectTitle: "Workforce Attendance Platform",
  displayTitle: "Attendance Platform",
  seoTitle: "Multi-company attendance app with geofenced check-in",
  headline:
    "Staff check in by phone, and the app checks the location. It also covers leave, rosters, payroll and expenses. Several organisations can share it, each with its own database, look and choice of features.",
  problem:
    "Alta Vision's staff work in offices, at customer sites and on the road, and one clock on one wall does not cover them. Somebody has to know who is at work, whether they are where they should be, and what they spent on the way. Then a second question came up, whether another organisation could use the same system. Its rules and pages would differ, and its staff records must never mix with ours. A copy of the app for each customer would work once and cause trouble for years.",
  role: "I am tech lead and architect. The team wrote most of the code, including the original app, payroll, shifts, vehicles and the bill reader. I built the registry of organisations and the console that manages it, the module switches, sign-in and approval routing, notifications, and a share of the location check-in.",
  approach: [
    {
      title: "Several organisations, one app",
      body: "When somebody opens a page, the server looks at the web address and finds the organisation. The app then opens the right database from the first moment, with the right name and colours. A feature that is switched off is gone from the menu, and a saved link does not open it either. A teammate built the first version of the address lookup, with a fixed list. I replaced that with a registry, a list we can edit in a separate console.",
    },
    {
      title: "Checking in by phone",
      body: "Staff check in from the browser on their phone. The app compares the phone's position with the workplaces on file, and each workplace has its own allowed distance. If the app asks for the location at the wrong moment while it starts, the phone can refuse without ever asking the person. So the app waits until it is really on the screen. Without a connection people can see earlier data but cannot check in, and the app tells them so.",
    },
    {
      title: "A photo of the bill",
      body: "Staff take a photo of a bill, and an AI model from Google reads the shop, the date, the amount and the tax. It fills only the empty boxes and never replaces what a person typed. The team built this reader. I built the part that watches its monthly cost. It warns the administrators at 80\u00a0% of the budget. At the limit, or when the AI service is not available, a simpler reader in the browser takes over.",
    },
  ],
  decisions: [
    {
      choice: "Every organisation gets its own database.",
      reason:
        "The common way is one shared database with an organisation number on every record, and it is cheaper to run. But then one small slip in the code can show one company's staff to another. With separate databases such a mistake stays inside one organisation. Each new organisation does need a database, rules and a sign-in address, all set up by hand.",
    },
    {
      choice: "An organisation cannot be moved to another database with a click.",
      reason:
        "On the rare day a database moves, a box to edit this would be handy. It would also let one wrong click point a live company at another company's records, the worst thing this system could do. So no screen and no code in the app can change the link, and a real move needs a developer.",
    },
    {
      choice: "Each new version carries a saved copy of the organisation list.",
      reason:
        "We keep the list in a database, so we can edit it without publishing a new version of the app. If that database failed, the app could not tell which organisation a web address belongs to, and every customer would go down together. With the saved copy it can start anyway. The copy may be slightly old, which is a much smaller problem.",
    },
    {
      choice: "If the location is unknown, a supervisor decides.",
      reason:
        "An organisation can let the system approve check-ins that are close enough to the workplace. When a phone gives no position, it is tempting to be kind and accept. But then switching off the location would be the easiest way to skip the check. The team wrote the rule, and it approves only a clear yes. Everything else waits for a supervisor.",
    },
  ],
  architecture: [
    "Web app: Next.js 16, React 19 and TypeScript, installable on a phone",
    "Data: Cloud Firestore, one database for each organisation",
    "Organisation lookup: web address to database, branding and modules, decided on the server",
    "Platform console: keeps the state before and after each change and can restore it",
    "Access: Firebase Authentication, roles, and database rules that deny by default",
    "Location: browser position checked against each workplace's radius, maps with Leaflet",
    "Bills: Google Gemini first, with a stronger model for handwritten bills, and tesseract.js as the fallback",
    "Scheduled work and hosting: Firebase Cloud Functions and Netlify",
  ],
  outcomes: [
    { value: "1 deployment", label: "One running app serves every organisation on the platform" },
    { value: "Separate data", label: "Each organisation has a database of its own" },
    { value: "200\u00a0m", label: "Allowed distance from a workplace, unless it is changed" },
    { value: "80\u00a0%", label: "Of the AI budget used, and administrators get a warning" },
  ],
};
