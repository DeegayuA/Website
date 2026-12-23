import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "solar-scada",
  projectTitle: "Solar Plant SCADA",
  displayTitle: "Solar Plant SCADA",
  seoTitle: "Web-based solar plant SCADA with OPC UA",
  headline:
    "A web-based monitoring and control system (SCADA) for Alta Vision's 2025 solar sites in Sri Lanka, from a 25\u00a0kW office mini-grid to a 2\u00a0MW plant. The system at Rajarata University grew from it.",
  problem:
    "People at a solar plant want to know how much power it is making, whether anything is wrong and what happened this morning. The equipment is a little different at every site, and separate screens for each one would mean fixing every fault several times. Alta Vision needed one system for all of them, where a new site is added by describing its equipment.",
  role: "I started this in 2025 and am its main author. I designed the link to the equipment, how each site is described, and the diagram pages. Teammates worked on history charts, maintenance pages and other parts, then started curtailment (limiting output on request) and support for several plants. AI coding agents did part of the typing under our direction.",
  approach: [
    {
      title: "One program for every site",
      body: "The battery in the office mini-grid reports its voltage as 5163, which means 51.63 volts. Details like that sit in one list for each plant, where they can be checked, and the program builds the screens from it. Making the screens by hand is faster for a single site, but by the third one every fix has to be made three times. The list for the office has about 270 entries. The one for the 2\u00a0MW plant has more than 6,000, many of them settings or spares.",
    },
    {
      title: "From plant to screen",
      body: "A computer at the plant asks the equipment for new values every three seconds and passes them to every open browser. Operators see live readings, history charts, alarms with sound and an electrical map of the plant. The map can be changed by drag and drop, without a programmer. The public demo shows these screens with sample data, and its AI assistant gives scripted answers.",
      figure: {
        src: "/images/themed/diagram-solar-scada.webp",
        alt: "Diagram: inverters and a weather station at a solar plant send OPC UA readings to a server with history and alarms, which sends live values over a WebSocket to a browser with an editable plant diagram",
        caption:
          "Simplified diagram with an example value. The server stands at the plant, and the plant diagram can be changed in the browser.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "What it grew into",
      body: "The platform now running at Rajarata University of Sri Lanka grew out of this one. It talks directly to a Siemens controller, marks every reading as live, old or missing, and checks every switch command. Some early choices did not last. Rebuilding the program for each site was fine for a few sites but awkward for a server that runs several plants, so plant settings now live in a database.",
    },
  ],
  decisions: [
    {
      choice: "Read the equipment through a common industrial standard, OPC UA.",
      reason:
        "A direct link to one brand can be simpler and faster, but it ties the software to that maker's equipment. With OPC UA, every 2025 site could list and read its values in the same way. That adds one more server between the equipment and the screen.",
    },
    {
      choice: "Run the server at the plant and do not rely on the cloud alone.",
      reason:
        "A page in the cloud is easier to host and update, but it goes blank when the internet at a site fails. The people there still need their readings then. So the server runs on the plant network, and somebody has to look after a real computer at each site.",
    },
    {
      choice: "Let AI draft the list and let an engineer correct it.",
      reason:
        "Typing thousands of entries by hand is slow and invites mistakes. A scan lists what the equipment offers, and a Google Gemini model suggests a name, a unit and a scale for each entry. The model can get a unit wrong and still sound sure, so its list is a draft that an engineer can correct. It does not control equipment.",
    },
  ],
  architecture: [
    "Field data: OPC UA, read with node-opcua every three seconds. The 2\u00a0MW plant has 18 inverters, two meters, a protection relay and weather sensors",
    "Second source: MQTT messages from meters and sensors, added in December 2025",
    "Server: Node.js and Next.js on a computer at the site, with the local address tried first",
    "Live path: WebSocket from the server to the browser",
    "Configuration: a TypeScript list per plant with address, type, unit, scale and widget",
    "Diagram: single-line diagram viewer and editor on React Flow",
    "Interface: React, TypeScript, Zustand, Tailwind CSS and Recharts",
    "Set-up help: Google Gemini drafts data point descriptions",
  ],
  outcomes: [
    { value: "25\u00a0kW to 2\u00a0MW", label: "Rated size of the sites it was set up for" },
    { value: "6,000+", label: "Entries in the list for the 2\u00a0MW plant, spares included" },
    { value: "3 seconds", label: "Time between readings, as configured" },
    { value: "1 codebase", label: "The same program for the 2025 sites, one list for each" },
  ],
};
