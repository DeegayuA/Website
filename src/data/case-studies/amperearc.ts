import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "amperearc",
  projectTitle: "AmpereArc Production Floor Management System",
  displayTitle: "AmpereArc Factory System",
  seoTitle: "Factory ERP for battery storage: stock, purchasing, QC",
  headline:
    "Software for the AmpereArc battery storage factory: buying, stock and quality checks. I made the prototype in May 2026. The team's real system is not live yet.",
  problem:
    "AmpereArc builds battery storage, inverters and electrical panel boards. Parts come from abroad and from local suppliers, wait in a store, get inspected and go into a product or a project. Without one shared record it is hard to say later what a part really cost, who approved the order, whether the batch passed inspection and where it went.",
  role: "In May 2026 I built the first version, which this page is mainly about. AI coding agents did much of the typing. That version had the data structure, the roles, the purchasing, stock and inspection screens, the cost arithmetic and a demo mode. The team turned it into the real system, and most of today's code is theirs.",
  approach: [
    {
      title: "Something to click through",
      body: "The first version was a prototype to click through and talk about, from purchase orders to inspections and returns. Most screens showed made-up records and did not save anything yet. The cost arithmetic was real, and the menu already changed with the person's job. The structure of the data was written down too, so the team had more than pictures to build on. The code history of this prototype covers a single afternoon.",
      figure: {
        src: "/images/themed/amperearc-sign-in.webp",
        alt: "Sign-in page of the AmpereArc production management system",
        caption: "The sign-in page. The system behind it is private to the factory.",
        width: 1280,
        height: 800,
      },
    },
    {
      title: "What a part really costs",
      body: "A part from abroad costs more in the store than on the invoice. Freight, customs duty, other import charges and the exchange rate all come on top. If you split those costs equally, a cheap bolt carries as much duty as an expensive inverter. Customs duty is a percentage of the value, so the first version shares all these costs by value as well. A project can then be charged something closer to what its materials cost. That is less fair for freight, where a heavy, cheap part pays too little.",
    },
    {
      title: "Checking goods in and out",
      body: "In the first design, a technician who needs parts asks for them in the system. The supervisor approves, then the storekeeper approves too and issues them, and a photo is taken at collection. Quality checks happen at two main points, when goods arrive and when material leaves the store for a project. The result can be pass, fail, partial pass or hold.",
    },
    {
      title: "The real system today",
      body: "The team connected the screens to the database, added real QR labels and took the system further, into production, sales and finance. Some of the first ideas have changed on the way, such as who approves a request for material. The system is still in progress. Acceptance tests with real users, loading the real stock, training and daily use are all still ahead, so I make no claim about savings or results.",
    },
  ],
  decisions: [
    {
      choice: "Treat hold as a real answer between pass and fail.",
      reason:
        "Pass or fail would have been easier to build. But sometimes nobody knows yet whether a batch is good, and with only two answers it ends up in stock or goes back to the supplier too early. On hold, it stays visible in its own list. Somebody does have to clear that list, or the held material simply collects there.",
    },
    {
      choice: "Let nobody change the record of who did what, not even an administrator.",
      reason:
        "An administrator who can tidy up this record can also change history, and then it settles nothing. The database takes new entries and refuses every edit or deletion, and this has not changed since the first version. A mistaken entry stays there for ever.",
    },
    {
      choice: "Include a demo mode that runs without the real database.",
      reason:
        "A factory system is hard to show when every page needs a login and real data. The first version could run on made-up records kept in the browser, so somebody could look around as a storekeeper or a supervisor without an account. That meant a second set of code to look after.",
    },
  ],
  architecture: [
    "Next.js App Router with React and TypeScript",
    "Firebase: Authentication and the Firestore database",
    "Roles for buyer, storekeeper, supervisor, quality engineer, technician and administrator",
    "Landed cost in one function: shipment value, exchange rate, duty and local charges, shared by value",
    "Inspections with pass, fail, partial pass and hold",
    "Audit log that accepts new entries only and holds what the app writes to it",
    "Demo mode with sample records kept in the browser (first version)",
  ],
  outcomes: [
    { value: "1 afternoon", label: "Covered by the prototype's code history, May 2026" },
    { value: "6 roles", label: "In the first version, and the team has added more" },
    { value: "2 approvals", label: "Supervisor, then storekeeper, in the first design" },
    { value: "Team-built", label: "The real system, which is not in daily use yet" },
  ],
};
