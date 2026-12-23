import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "rajarata-microgrid",
  projectTitle: "Rajarata University Microgrid",
  displayTitle: "Rajarata Microgrid",
  seoTitle: "Microgrid SCADA with a 3D twin and guarded control",
  headline:
    "A university in Sri Lanka has its own small power system, called a microgrid. This software shows it live on one screen, checks every switch command and keeps working when the internet fails.",
  problem:
    "Rajarata University of Sri Lanka has solar panels, batteries, a wind turbine, a grid connection and a diesel generator, with nine electricity meters and 18 air conditioners around them. These devices do not speak the same language, and some send numbers without saying what they mean. The operators need one picture they can trust. A stopped meter must not look like a building that uses no power, and a wrong click must not move a switch.",
  role: "I led the go-live and am the main author, from reading the devices to the operator screens. Teammates at Alta Vision started several parts, including solar output limits, multi-plant support and the first command checks and 3D view. I direct AI coding agents through specs, tests and reviews. The electrical design and plant controller (PLC) program are not my work.",
  approach: [
    {
      title: "Numbers without names",
      body: "The energy meters were the awkward part. They send pairs of numbers with no names, split across two messages. I built a small program that joins the halves, gives all 73 fields a name and drops old messages that arrive again. The server also reads the PLC, the industrial computer that runs the plant's switches. The screens and the AI all share one list of what each number means.",
    },
    {
      title: "The day the Wi-Fi failed",
      body: "On 26 November 2026 the Wi-Fi failed and two meters went silent. The demand graph fell to about 5\u00a0kW, as if everybody had gone home. In fact the lowest demand that day was about 16 to 17\u00a0kW. We fixed the graph, and a missing reading now leaves a gap. The other screens follow the same rule. A missing value is a dash, old and suspect readings are marked, and the controls switch off when the screen loses its link to the server.",
    },
    {
      title: "The campus in 3D",
      body: "Engineers get the standard electrical drawing of the plant, with live values, and can edit it in the browser. Everyone else can walk through a 3D model of the campus, down to the floors and rooms, and see the power flow as moving lines. The model also works on a phone, with less detail, and on a large TV. The same app has an energy timeline, alarm rules and reports, and it can control the air conditioners by unit, room, floor or site.",
      figure: {
        src: "/images/themed/rajarata-microgrid--campus.webp",
        alt: "3D model of a university campus with solar roofs and a wind turbine, and floating cards for the generator, grid, solar, battery, wind and building demand",
        caption: "The campus in 3D, with what each source makes and what the main building and the workshop use. Demo data.",
        width: 1600,
        height: 1000,
      },
    },
    {
      title: "Before a switch moves",
      body: "An operator cannot move a switch with one click. The server checks their role first. Then they pick the change, see what the switch will move from and to, and confirm with a PIN. Repeated wrong PINs lock them out. The server also refuses to turn on two switch positions that must never be on together. A person's command ranks above any automatic one, and a stop switch in the software can block them all. Every decision goes into a log. None of this replaces the plant's own electrical protection.",
    },
    {
      title: "When the internet is down",
      body: "The software runs on a computer inside the plant, and the live readings and history stay there too. After one online sign-in it starts without internet, although a new sign-in still needs a connection. Somebody outside who cannot reach the site gets a page that says what happened, that the service will come back and what to do. Handover was part of the job too. There is a user guide with 32 chapters, short silent videos, slides, set-up and backup scripts and maintenance checklists.",
      figure: {
        src: "/images/themed/offline-page.webp",
        alt: "Offline page with a red header reading Service is currently offline, then short sections on what this means and what you can do",
        caption:
          "The page people see during an outage. It checks again every 30 seconds.",
        width: 1260,
        height: 920,
      },
    },
  ],
  decisions: [
    {
      choice: "Leave a gap when a reading is missing.",
      reason:
        "We could have filled the hole with a zero, or kept drawing the last value. The graph would look smooth and the answer would be wrong. So the hole stays where people can see it. The screen sometimes looks unfinished, with dashes and broken lines, and every view that adds readings together took extra work.",
    },
    {
      choice: "Send every PLC command through one gate on the server.",
      reason:
        "A person, an automatic rule and, later, the AI could each have had their own way into the plant. That is quicker to build, but one forgotten check could let a wrong command through. One gate is one place to test, to stop and to look up what happened. It also means that moving a switch takes a person a few more steps.",
    },
    {
      choice: "Wait until the plant says that the switch has moved.",
      reason:
        "A switch can fail to move even after the command was accepted, and a simple version would still report success. Our app waits for the plant to report the new position. If a transfer switch, which changes where the power comes from, has not moved within 60 seconds, an alarm goes off. This is slower, and a few switches cannot report their position.",
    },
    {
      choice: "Run the system on the plant's own server.",
      reason:
        "If it ran in the cloud, the operators would lose their screen when the internet drops, and that is a bad moment to lose sight of a power system. So the live data and full history stay on site, while sign-in, settings and 15-minute summaries are kept elsewhere. Updates would be easier in the cloud. Here somebody has to install, update and back up a PC at the plant.",
    },
    {
      choice: "Keep the meter translation out of the main app.",
      reason:
        "The main app could have worked out the nameless meter numbers itself. I put that job in a separate small program, so other software can read the named messages too, and the habits of one meter brand stay out of the main app. It does mean one more thing to run and watch at the plant.",
    },
  ],
  architecture: [
    "Siemens PLC, read every two seconds by default. After a command, the app reads the new position back where the switch can report it, and compares it with what was asked for",
    "MQTT for energy meters, smart plugs and infrared air-conditioner controllers: about 1,500 points on top of the 2,546 configured ones, which nearly all come from the PLC",
    "Meter relay that names 73 raw fields, joins split messages and drops replays more than ten minutes old; if MQTT stops for a meter, the app shows the PLC's copy and labels it",
    "Next.js and React application on a computer at the plant, with a live WebSocket feed to the screens",
    "Browser editor for the live single-line diagram in React Flow, and a 3D campus in three.js generated from a site file (46 to 95 draw calls per frame on a development PC, budget 150)",
    "One write gate on the server for the PLC and smart plugs: seven roles, PIN, priority (people, then curtailment, AI and automation rules), type and range checks, stop switch, audit log",
    "InfluxDB for the full history at the plant; 15-minute totals off site in PostgreSQL with TimescaleDB",
    "Firestore for sign-in, roles, plants and configuration only",
    "Python energy manager on the same site, advice only",
    "Offline page for people; programs get HTTP status 503 with a retry time",
  ],
  outcomes: [
    { value: "2,546", label: "Data points configured, counted in October 2026" },
    { value: "11,711", label: "Automated tests passed out of 11,716, 26 November 2026" },
    { value: "73 fields", label: "Of nameless meter data that now have a clear name" },
    { value: "785 pages", label: "In the December 2026 user guide, plus 15 short videos" },
  ],
  roadmap: [
    {
      title: "Remaining field devices",
      status: "In progress",
      body: "Some devices are set up in the software but not installed yet. Each one shows as missing until it sends real data.",
    },
    {
      title: "AI-assisted switching",
      status: "Later",
      body: "Today the AI energy manager only gives advice. It can move to approved actions only after its device list, site limits and tests at the plant are complete.",
    },
  ],
};
