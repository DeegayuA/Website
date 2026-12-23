import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "fleet-flow",
  projectTitle: "Fleet Flow",
  displayTitle: "Fleet Flow",
  seoTitle: "Loading bay and truck turnaround monitoring software",
  headline:
    "Live at a consumer goods (FMCG) site. Cameras read a code on each truck, and the screen shows which truck is at which loading bay and how long a bay is empty.",
  problem:
    "Trucks are loaded at many bays, day and night. A manager may want to know which bays are free now, how long a 10-tonne lorry really takes, or how many hours a bay stood empty between two trucks. Notes on paper only help if somebody writes down when every truck came and when it left, on every shift. The site needed one record of every visit, made the same way each time.",
  role: "I am the tech lead and project manager. I look after the scope, the technical direction, the delivery and the work on site, from cameras and network to the server and remote access. Another member of the team develops the software. A separate program reads the QR codes, and Fleet Flow starts from the records it writes.",
  approach: [
    {
      title: "The work on site first",
      body: "The project began at the loading bays. CCTV cameras went up where they can read the code on a vehicle, and a network connects them to a server on the site itself. That way the recording does not depend on the internet. If a truck is missed, the cause can be a lens, a cable or a line of code. The site work and the software were one project, so the same team can look at all three.",
    },
    {
      title: "How a visit is recorded",
      body: "A truck pulls into a bay. It carries a QR code with its number. The camera software notes when it first and last saw the truck, and whether it is still there. Fleet Flow finds the number in the vehicle register and turns the notes into a visit. The live board keeps counting while the truck is there. In a report, a visit that is still going on counts only up to the last time the camera saw the truck, so a lost camera does not make it look longer.",
      figure: {
        src: "/images/themed/fleet-flow--timeline.webp",
        alt: "Timeline of one day with a row for each of ten loading bays and green, orange and red bars for the visits",
        caption: "One row for each bay and one bar for each visit. Green is on time, orange is close to the limit and red is too long. Demo data, number plates covered.",
        width: 1513,
        height: 983,
      },
    },
    {
      title: "What lost time means",
      body: "When a manager reads \"lost time\" in a report, it means the part of a shift when an active bay had no vehicle in it. The gaps are listed one by one, so the manager can see where the number came from. The average visit is also compared with the time expected for that type of vehicle. The site works in two shifts, day and night.",
    },
    {
      title: "Screens at the bays",
      body: "Managers use the dashboard. People at a bay need one large answer, so each bay also has its own web page for a wall display, showing the vehicle that is there. For people who think in places more than in tables, there is a 3D view of the whole yard. In the demo version it also has a gate and a weighbridge. They are there to discuss a next step, and no such equipment is connected today.",
      figure: {
        src: "/images/themed/fleet-3d.webp",
        alt: "3D view of a distribution yard with a main gate, a weighbridge, trucks with labels and a warehouse with loading bays.",
        caption: "The 3D view with demo data. The gate cameras, weighbridge and trucks shown are simulated.",
        width: 2000,
        height: 1100,
      },
    },
  ],
  decisions: [
    {
      choice: "Move the next version onto the camera platform we already have.",
      reason:
        "Fleet Flow could keep its own camera software for ever. But the platform behind our protective equipment (PPE) checks and coconut counting already has cameras, detection and updates in one tested base. The next version, still in progress, will use it and keep its own screens, designed by a teammate. We have to move a live system one step at a time, without losing a visit.",
    },
    {
      choice: "Keep the camera software and the web app apart.",
      reason:
        "The obvious idea was to read the cameras inside the web app. Then every update of the app would be tied to the cameras. Here the two meet only at ten small database tables, one for each bay, so either side can change alone. Fleet Flow is fixed at ten bays, though, and can only be as right as the records it receives.",
    },
    {
      choice: "Show a truck even when nobody has registered it.",
      reason:
        "A truck can arrive with a code that is not in the register. Hiding it would keep the screen tidy, but the bay would look free with a truck standing in it. So the board shows the number at once. The owner, the type and the expected time appear after somebody registers the vehicle.",
    },
    {
      choice: "Calculate every visit time in one place.",
      reason:
        "If each screen did its own sums, the dashboard and the report could disagree about the same truck. One set of rules on the server feeds both. When a time is missing, the visit is left out, because counting it as zero would pull the averages down.",
    },
  ],
  architecture: [
    "On site: CCTV cameras at the bays, a local network, an on-site server and tunnelled remote access",
    "QR reading: separate camera software writes one MySQL table per bay, ten tables of five columns",
    "API: NestJS 11 with modules for stations, vehicles, reports, supervisors, cameras and users",
    "Data: Prisma 6 on MySQL 8, with versioned migrations",
    "Lost time: visits cut to the shift, overlaps merged, and the total subtracted from the shift length",
    "Live updates: Socket.IO from the API to dashboards and wall displays",
    "Wall displays: pages of the same web app on a small Android box or PC with a browser, dependent on the web server and the local network",
    "Web app: Next.js 16, React 19, Redux Toolkit and Tailwind CSS",
    "3D view: three.js through React Three Fiber",
    "Reports: PDF (PDFKit), Excel (ExcelJS) and CSV",
    "Security: short-lived JWT access, single-use refresh tokens, permissions per role and an audit log",
  ],
  outcomes: [
    { value: "10 bays", label: "Configured, each with its own camera records" },
    { value: "2 shifts", label: "Day and night, in Sri Lankan time" },
    { value: "3 formats", label: "Reports can be saved as PDF, Excel or CSV" },
    { value: "Live", label: "In use at the loading bays" },
  ],
  roadmap: [
    {
      title: "Shared camera platform",
      status: "In progress",
      body: "The next version will take its cameras, detection and events from the same base as PPE & Camera Safety.",
    },
  ],
};
