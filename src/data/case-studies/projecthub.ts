import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "projecthub",
  projectTitle: "ProjectHub: Tender & Payment Control",
  displayTitle: "ProjectHub",
  seoTitle: "Tender project and payment approval software",
  headline:
    "Alta Vision Power plans tender projects and controls payments with this app. One person starts a payment, another confirms it, and a history shows who did what. It replaced a shared spreadsheet.",
  problem:
    "A tender project pays many people: suppliers, contractors, and site staff who carry cash for small purchases. Before this there was a shared spreadsheet. It said that a payment was approved, but nobody could see by whom. For the cash on site, it was hard to say how much was still open and where the receipts were.",
  role: "I am the main developer and tech lead. Colleagues told me what they needed, and I turned it into written specs and made the design decisions. I built the app with AI coding agents working to those specs and tests. Colleagues contributed a smaller share of the changes.",
  approach: [
    {
      title: "A payment in four steps",
      body: "A supplier has to be paid. First somebody asks for the payment. Then it is approved, started, and in the end confirmed as paid. Each step opens only after the one before it, and only for people with the right role. The person who started a payment cannot confirm it.",
    },
    {
      title: "Who did what, and when",
      body: "Each step adds one line to the payment's history, with the person and the time. In normal use nobody can edit the earlier lines. If something goes wrong after a payment is started, it goes back one step, and a reason has to be given. So when somebody asks who approved a payment, we can look it up.",
    },
    {
      title: "Cash for the site",
      body: "A site engineer gets a cash advance and buys what the job needs. The app tracks how much is still open for each person on each project, and there is an upper limit. The receipts are approved by somebody else, who neither holds the cash nor filed the claim. For an audit, one download holds a PDF sheet, an Excel file with the same figures, and the receipts. If a receipt cannot be downloaded, the file is still built and lists what is missing and why.",
    },
  ],
  decisions: [
    {
      choice: "The payment rules sit in the database.",
      reason:
        "Hiding a button is easy, but anyone who knows the browser's developer tools can get around it. Our app talks straight to the database, so the database itself checks the role, the step, the person and the time on every change. Such rules are harder to write and read than normal code, so they have their own tests.",
    },
    {
      choice: "Once a payment is requested, its amount and payee are fixed.",
      reason:
        "If the amount could change after the approval, the approval would be worthless. People do make typing errors, though, so an admin can correct a payment, with a written reason that is kept in the history. Imports and backups have a separate path, for administrators only.",
    },
    {
      choice: "The app reads the receipt, and a person checks the total.",
      reason:
        "Typing figures from a crumpled receipt leads to mistakes, so the app can read the total from a photo. The app makes mistakes too. On thermal paper, the kind that tills print on, an 8 can become a 3. That is why the scan only fills in the box, and a person checks it.",
    },
    {
      choice: "A test fails if the database said no for the wrong reason.",
      reason:
        "Some of our tests ask the database for something it should refuse, and they pass when it says no. But it also says no when a rule is too long for it to work through. Then a test can pass without reaching the check it was written for. Four of our own tests had passed this way against the older rules. Now any test that hits this limit fails.",
    },
  ],
  architecture: [
    "Web app: Next.js 16, React 19 and TypeScript",
    "Data: Cloud Firestore with live updates to every open screen",
    "Payment control: Firestore security rules as a strict step-by-step process",
    "Sign-in: Firebase Authentication, with roles given by an administrator",
    "Receipts: stored in OneDrive, read with tesseract.js in the browser. If no line says total, the largest amount is offered",
    "Exports: Excel workbooks, PDF sheets and a zip archive for cash advances",
    "Quality: a rules test suite and Vitest for the money calculations",
  ],
  outcomes: [
    { value: "2 people", label: "Needed to start and confirm a cash payment in normal use" },
    { value: "170 of 170", label: "Database rule tests passed on 9 October 2026" },
    { value: "9 types", label: "Of payment, from suppliers to cash on site" },
    { value: "1 download", label: "Holds the audit file for a project's cash advances" },
  ],
};
