import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "iesl-digital-platform",
  projectTitle: "IESL Website, Apps & Member System",
  displayTitle: "IESL Digital Platform",
  seoTitle: "Membership system, website and apps for a professional body",
  headline:
    "I am the tech lead for the new website, mobile apps and member system of the Institution of Engineers Sri Lanka (IESL). Only a website prototype exists so far.",
  problem:
    "IESL dates from 1906. It is Sri Lanka's national body for professional engineers, and no other body in the country awards Chartered Engineer status. Engineers need active membership before they can register with the Engineering Council to practise. One visitor wants to join as a student, another needs a degree assessed, and a third is looking for a course. All of them need the right answer, and nothing new may disturb the services members already use.",
  role: "I am the tech lead. I set the order of work and lead the technical side of all three products. I built the website prototype by directing AI coding agents and checking the result. The team and I share the study of how IESL's departments work today.",
  approach: [
    {
      title: "One member, three ways in",
      body: "A student joins IESL. With a degree they can become an Associate Member, after a professional review a Chartered Engineer, and years later perhaps a Fellow. It is the same person all the way. So we plan one sign-in and one set of member records behind the website, the mobile apps and the member system. What somebody may do will depend on their grade, or on their job if they work for IESL. A change of grade should be made once and show in all three.",
      figure: {
        src: "/images/themed/diagram-iesl.webp",
        alt: "Diagram of a website, mobile apps and a member information system above one shared backend that holds identity, services and records",
        caption: "The plan in simple form. Only a website prototype exists so far, and the shared system underneath is not built yet.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "Paper before screens",
      body: "The member system has no screens yet. First the team wrote down how IESL works today, in areas such as membership and education. These drafts say who may apply, who checks, who approves and what happens when a document is missing. The people at IESL who do the work will correct them next, and the design will start from that version. It is slower, but a mistake on paper costs a conversation. After launch, it would mean changing the records of real people.",
    },
    {
      title: "A website people can click",
      body: "It is hard to agree on a website from a document, so I built one that people can try. It has eight pages, with facts from IESL's public site, and it opens with the tasks people come for, such as applying for membership or having a degree assessed. To join or sign in, visitors go through to the live IESL services, which carry on as before. The footer calls the site a redesign demo. The prototype cannot yet show how staff would edit the pages or how the site copes with a busy deadline day.",
    },
    {
      title: "One place for every fact",
      body: "The date of a lecture can appear on a page, in a search result and in the answer of an AI assistant. Copies typed by hand drift apart. In the prototype, events, contact details and links are kept in one folder. The pages, the data for search engines and the text for AI assistants are made from it. A phone app could read the events and news later. Not everything works this way yet. The answers to common questions, for example, are still written twice.",
    },
    {
      title: "Made for phones first",
      body: "One visitor has a small phone. Another uses only a keyboard, or a screen reader, which reads the page aloud. Every page of the prototype was designed for a phone first, and a small script reports anything that runs off the side of the screen. The menus open from the keyboard, and a screen reader can read out the errors in a form. Animation stops for visitors who have set their device to show less motion. This is only a start. A full accessibility audit has still to be done, and the prototype is in English only.",
    },
  ],
  decisions: [
    {
      choice: "Plan one account for each member across all three products.",
      reason:
        "With a separate login for each product, the first one would be ready sooner. But one engineer would end up with several accounts, and every change of grade would have to be copied between them. One account avoids that. The apps and the member system cannot be finished until it is right, though, and a fault in it would reach all three.",
    },
    {
      choice: "Keep sign-in and member records out of the prototype.",
      reason:
        "A working login would make the demo more impressive. It would also put personal data into something that was not built to protect it. Even the contact form keeps no copy and hands the message to the visitor's own email app. Before real member data goes in, IESL's own people should say who may see a record and who may change it.",
    },
    {
      choice: "Let AI assistants read the site.",
      reason:
        "Some websites block the programs that collect pages for AI assistants, to keep visitors on their own site. The assistants then answer from old copies or from other people's pages. Our prototype welcomes ten of these programs by name and gives them a full text version. We may get fewer visits, and a wrong fact would be repeated in places we do not control.",
    },
    {
      choice: "Keep the content in files for now.",
      reason:
        "Plain files are enough for a prototype. Without a database there is nothing to run, back up or secure, and one folder feeds every page. But each change of text is a change of code, and one day the staff will need to edit the content themselves. We have to choose again before launch.",
    },
    {
      choice: "Move the site to a new base while it was still small.",
      reason:
        "My first version was simple to host, as plain files. But people must be able to find the site of a public institution, so each page needs its own title, description and picture for shared links. Contact messages should also be checked on a server. The new base, Next.js, covers both. The site now needs hosting that can run its code, so plain file hosting is not enough.",
    },
  ],
  architecture: [
    "Website prototype: Next.js 16 App Router, React 19 and TypeScript, with Bun as package manager (moved from a Vite single-page app)",
    "One data folder for the facts, and one shared file that builds page titles, JSON-LD, site map and llms.txt",
    "Five JSON routes: health, events, announcements, news and the contact form check",
    "Tailwind CSS 4 with accessible radix-ui parts, light and dark themes, reduced-motion support",
    "Unit tests for unique page titles and descriptions, complete links, event times and blank values",
    "Screenshot script at 320, 390 and 1440 pixels wide that reports sideways overflow and browser errors",
    "No database, sign-in or member data in the prototype, and its buttons lead to IESL's live services",
    "Planned, not built: one identity, shared services and member records behind all three products",
    "Planned, not built: the mobile apps and the Member Information System",
  ],
  outcomes: [
    { value: "22,000+", label: "Members it is meant for (IESL Annual Report 2025)" },
    { value: "3 products", label: "Website, apps and member system, one account planned" },
    { value: "1 source", label: "Feeds the prototype's pages, search data and AI text files" },
    { value: "0 records", label: "No member data is kept in the prototype" },
  ],
  roadmap: [
    {
      title: "Website",
      status: "Prototype",
      body: "Review the prototype with IESL, settle how staff will edit the content, and do a full accessibility audit (WCAG).",
    },
    {
      title: "Process documents",
      status: "For IESL to check",
      body: "The people who do the work correct the drafts, and the member system is designed from that version.",
    },
    {
      title: "Mobile apps and member system",
      status: "Not built yet",
      body: "Both need the shared member account, so its design has to be agreed first.",
    },
  ],
};
