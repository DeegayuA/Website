/**
 * ─────────────────────────────────────────────────────────────────
 *  PROJECTS — to add a project, copy one block, drop its screenshot
 *  into /public/images and list it here. First items appear first;
 *  `featured: true` sorts a card to the front.
 *  `status` replaces the "Featured" pill: say where the work stands.
 *  Client names: private clients appear by industry only.
 *  A number and its unit are joined with \u00a0, a space that never breaks.
 *  Categories: "web" | "ai" | "iot" | "software" | "other"
 * ─────────────────────────────────────────────────────────────────
 */

import { slug } from "@/lib/utils";

export type Category = "web" | "ai" | "iot" | "software" | "other";

export interface Project {
  title: string;
  tagline: string;
  description: string;
  image: string;
  /** Only when the picture is neither a screenshot nor a drawing named diagram-. */
  alt?: string;
  /** Only when the picture is not 1600 x 900. */
  imageSize?: { width: number; height: number };
  /** The side of the picture that narrow cards keep. Without it, the middle. */
  focus?: "left" | "right";
  categories: Category[];
  tech: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  /** Where the work stands, e.g. "In progress". Shown on the card. */
  status?: string;
}

export const categories: { label: string; value: Category | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "AI / ML", value: "ai" },
  { label: "IoT", value: "iot" },
  { label: "Software", value: "software" },
  { label: "Other", value: "other" },
];

export const imageAlt = (project: Project) =>
  project.alt ??
  `${project.image.includes("/diagram-") ? "Diagram" : "Screenshot"} of ${project.title}`;

/** The place of a card on the home page, for links */
export const cardId = (project: Project) =>
  `project-${slug(project.title)}`;

export const projects: Project[] = [
  {
    title: "Rajarata University Microgrid",
    tagline: "One screen for solar, batteries, wind, grid and generator on a working campus",
    description:
      "This university campus has its own solar panels, wind turbine and batteries, next to the grid and a generator. The control-room software shows all of it live, as a diagram and as a 3D campus. To switch something, you need the right role, a PIN and a confirmation, and where the plant can report back, the screen waits for that report. If a reading is missing, it says so and never shows a zero instead.",
    image: "/images/themed/rajarata-microgrid--campus.webp",
    imageSize: { width: 1600, height: 1000 },
    categories: ["iot", "web", "ai", "software"],
    tech: ["Siemens S7", "MQTT", "Next.js", "TypeScript", "React Flow", "Three.js", "InfluxDB", "PostgreSQL", "TimescaleDB", "WebSocket"],
    links: [],
    featured: true,
    status: "Live at the plant",
  },
  {
    title: "AI Energy Manager for Microgrids",
    tagline: "Looks 48 hours ahead every 15 minutes, and explains each step of its plan",
    description:
      "Part of the Rajarata system. Every 15 minutes it forecasts how much solar power will come in and how much the campus will need, allows for possible power cuts, and works out the cheapest plan that keeps the important loads on. Operators see each step with its reason and decide for themselves. It only gives advice today. A machine-learning model trains once a day, but it is used only when it beats the simpler forecast.",
    image: "/images/themed/diagram-ems.webp",
    focus: "right",
    categories: ["ai", "iot", "software"],
    tech: ["Python", "FastAPI", "LightGBM", "HiGHS", "Stochastic MILP", "TypeScript", "Ed25519", "InfluxDB"],
    links: [],
    featured: true,
    status: "Live, advice only",
  },
  {
    title: "PPE & Camera Safety Platform",
    tagline: "Safety checks on the cameras a site already has, on one server that never needs the cloud",
    description:
      "Uses the cameras a site already has to check that each person wears the right safety gear for the area they are in. Every alert comes with a picture and a short clip as proof. It began as one product and is now the base for 14 apps, coconut counting among them, with Fleet Flow next. The first version, for an industrial manufacturer overseas, is built and waiting for its acceptance test.",
    image: "/images/themed/vision-monitor.webp",
    alt: "Camera wall with drawn workers, one of them marked for a missing helmet",
    imageSize: { width: 2000, height: 1039 },
    categories: ["ai", "iot", "web", "software"],
    tech: ["Python", "PyTorch", "ONNX Runtime", "D-FINE", "ByteTrack", "Next.js 16", "Bun + Hono", "PostgreSQL", "Redis", "go2rtc", "Docker", "llama.cpp"],
    links: [{ label: "Interface demo, sample data", href: "https://sgx-ppe.netlify.app/demo" }],
    featured: true,
    status: "Client acceptance pending",
  },
  {
    title: "Coconut Counting on Live Conveyors",
    tagline: "A camera counts the coconuts on the belt, and the total appears on the operator's touchscreen",
    description:
      "Running at a coconut exporter in Sri Lanka since December 2026. The camera follows each coconut along the belt and counts it once, when it crosses a line. The total goes straight to the operator's touchscreen. On two recorded clips from an earlier project it counted 153 of the 155 and 854 of the 857 coconuts found in a review, on a normal computer without a graphics card. A second line, with conveyor control, is being planned.",
    image: "/images/themed/conveyor-count.webp",
    categories: ["ai", "iot", "software"],
    tech: ["Python", "YOLOv8", "ONNX Runtime", "Kalman tracking", "Modbus TCP", "Kinco HMI", "Next.js", "PostgreSQL"],
    links: [{ label: "Interface demo, sample data", href: "https://sgx-ppe.netlify.app/demo?page=conveyor" }],
    featured: true,
    status: "Live since December 2026",
  },
  {
    title: "IESL Website, Apps & Member System",
    tagline: "A new digital home for Sri Lanka's engineering institution",
    description:
      "I am tech lead for the new website, mobile apps and Member Information System (MIS) of the Institution of Engineers Sri Lanka, the country's professional body for engineers. A website prototype runs today. We wrote down how the institution works before designing anything, and once IESL has checked that, the member system will be built around it.",
    image: "/images/themed/diagram-iesl.webp",
    categories: ["web", "software"],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Schema.org"],
    links: [],
    featured: true,
    status: "In progress",
  },
  {
    title: "Fleet Flow",
    tagline: "Shows which truck is at which loading bay, and how long each bay stands empty",
    description:
      "Loading-bay monitoring for a high-volume consumer goods site. Cameras at ten bays read a code on each truck, and the platform turns that into a live board: who is here, for how long, and which bay stands empty. I am its tech lead and project manager, site work included: cameras, network, the server on site and remote access. Another team member develops the software. The 3D yard in the picture is a demo.",
    image: "/images/themed/fleet-3d.webp",
    categories: ["iot", "web", "software"],
    tech: ["Next.js 16", "React 19", "NestJS 11", "Prisma", "MySQL", "Socket.IO", "React Three Fiber", "RTSP cameras", "Site networking"],
    links: [],
    featured: true,
    status: "Live",
  },
  {
    title: "Energy Meter Dashboard for Homes & Apartments",
    tagline: "Shows a household where its electricity goes, at close to no running cost",
    description:
      "Smart meters send in their readings, and each home or apartment sees its own use. I designed it to cost almost nothing to run at today's size and to grow later without a rebuild. The idea of sharing spare power between car chargers started here.",
    image: "/images/themed/diagram-energy-meter.webp",
    categories: ["iot", "web", "software"],
    tech: ["MQTT", "Energy meters", "Serverless"],
    links: [],
    featured: true,
    status: "Working system",
  },
  {
    title: "NN-Auto-Car: Master's Capstone",
    tagline: "A small neural network, trained with a genetic algorithm, learns to drive real Sri Lankan roads",
    description:
      "The final project of my Master of Data Science & AI. I trained the driver with a genetic algorithm (GA): many small neural networks drive on a map of 231\u00a0km of real Sri Lankan roads, the best ones are mixed and changed a little, and the next generation begins. On 40 starting points it had never seen, my improved GA doubled the distance, from 514\u00a0m to 1,051\u00a0m, about level with a well-tuned rule-based driver (1,009\u00a0m). I built the simulator in plain JavaScript, with no machine-learning framework.",
    image: "/images/themed/nn-auto-car.webp",
    imageSize: { width: 2000, height: 1100 },
    categories: ["ai", "software"],
    tech: ["JavaScript", "Neuroevolution", "Genetic algorithm", "DAgger", "Double DQN", "OpenStreetMap"],
    links: [
      { label: "Live demo", href: "https://auto-car-demo.netlify.app/" },
      { label: "GitHub", href: "https://github.com/DeegayuA/NN-Auto-Car_simulator" },
      { label: "Report (PDF)", href: "https://github.com/DeegayuA/NN-Auto-Car_simulator/blob/main/reports/final-report-ieee.pdf" },
    ],
    featured: true,
    status: "Completed December 2026",
  },
  {
    title: "Load Balancing for OCPP EV Chargers",
    tagline: "The aim: a low-cost meter tells simple car chargers how much power is left",
    description:
      "Research for chargers that cannot see how much power the rest of the building is using. The plan: one low-cost meter measures the supply, software works out what is spare, and each charger is told how much it may take. Two parts exist so far, the meter link that runs at a live plant and a tested charging core. They are not joined yet, and no real charger has been connected.",
    image: "/images/themed/diagram-ev-balancing.webp",
    focus: "right",
    categories: ["iot", "software"],
    tech: ["OCPP 1.6J", "MQTT", "TypeScript", "Python", "SQLite"],
    links: [],
    featured: true,
    status: "Research",
  },
  {
    title: "Oversight Energy Platform",
    tagline: "Taking over an award-winning energy platform and moving it forward",
    description:
      "One live view of meters, smart devices, solar and batteries for homes, plant and building operators, solar companies and utilities. The Syntax Genie engineering team has built it since 2022 and won awards with it, among them a track prize at IEEE Empower a Billion Lives 2025. I have led the project since October 2026.",
    image: "/images/themed/diagram-oversight.webp",
    categories: ["iot", "web", "software"],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "MongoDB", "PostgreSQL", "TimescaleDB", "MQTT"],
    links: [],
    featured: true,
    status: "In progress",
  },
  {
    title: "LogPup",
    tagline: "The tool I built to run my own team",
    description:
      "Shows who is working on what, who has too much on, and what each meeting decided. It knows the Sri Lankan holidays, so plans stay realistic, and it turns meetings in English and Sinhala into notes and tasks. What each person can see and change depends on their role.",
    image: "/images/themed/logpup.webp",
    imageSize: { width: 1600, height: 880 },
    categories: ["web", "ai", "software"],
    tech: ["Next.js 16", "React 19", "Drizzle ORM", "Neon Postgres", "Auth.js v5", "Google Gemini", "Tailwind v4"],
    links: [
      { label: "Live Site", href: "https://log-pup.vercel.app/" },
    ],
    featured: true,
    status: "Live",
  },
  {
    title: "AmpereArc Website & 3D-Print Quoting",
    tagline: "Drop in a 3D model and get a price estimate, without uploading the file",
    description:
      "The public website of a battery maker: products, a serial number check for buyers and a partner area. It also has a 3D printing page, where your own browser measures the model and estimates its weight. You see a price range without sending us the file. I compared it with the printing software on seven real plates, and six estimates were within 18\u00a0%.",
    image: "/images/themed/amperearc-print.webp",
    categories: ["web", "software"],
    tech: ["Next.js", "React", "TypeScript", "Three.js", "Firebase", "REST API"],
    links: [{ label: "Live Site", href: "https://amperearc.com" }],
    featured: true,
    status: "Live",
  },
  {
    title: "AI Development Toolkit",
    tagline: "How I use AI to build software quickly, carefully and within budget",
    description:
      "Two tools I built for my own work. One runs AI agents like a small software team: a strong model plans, cheaper ones do the smaller tasks, the spending is written down, and nothing counts as done without proof. The other sets up small Linux computers with one click and keeps an AI session running on them for each project.",
    image: "/images/themed/diagram-dev-toolkit.webp",
    categories: ["ai", "software"],
    tech: ["Claude Code", "Python", "Bash", "SSH", "Linux", "Tailscale"],
    links: [],
    featured: true,
    status: "Own tools",
  },
  {
    title: "Home Automation, CCTV & Networks",
    tagline: "The hands-on side: smart homes, cameras and the networks under them",
    description:
      "I have set up home automation, cameras and networks at more than ten sites, a hospital in Sri Lanka among them. Software that depends on cameras and sensors is only as good as the cables, the network and the power behind it, so I like to know that part first hand.",
    image: "/images/themed/diagram-home-network.webp",
    categories: ["iot", "other"],
    tech: ["Home Assistant", "CCTV", "Networking", "Linux servers"],
    links: [],
    featured: true,
    status: "On-site work",
  },
  {
    title: "TV Home",
    tagline: "A calm home screen for Android TVs, and light behind the TV that follows the picture",
    description:
      "My first open-source project: a free home screen for Android TV and Google TV. It also controls the LED strip behind the TV, so that each of the 257 LEDs takes the colour of the picture next to it, without an extra box, a computer or a camera. It began at home, because a new TV was slow and full of advertisements. It is a beta, tested on one TV so far, and it is built on another open-source launcher, CleanYourTV.",
    image: "/images/tv-home.webp",
    alt: "A TV on a wall shows a turning wheel of colours, and the wall around it is lit in the same colours",
    categories: ["software", "iot", "other"],
    tech: ["Java", "Android TV", "WLED", "ESP32", "UDP", "GitHub Actions"],
    links: [{ label: "Source code", href: "https://github.com/DeegayuA/tv-home" }],
    featured: true,
    status: "Open source, beta",
  },
  {
    title: "Home Server Cluster & AI Agents",
    tagline: "My hobby: servers at home, AI agents, and small things that move, sense and light up",
    description:
      "Two servers at home run my automations, my web apps and a start page. If they lose contact with each other, a Raspberry Pi has the deciding vote. AI agents get a separate mini PC: Hermes Agent runs there all day, and OpenClaw is on trial. I reach all of it over a private network, with no port open to the internet. I also build robots, smart lights and connected devices on ESP32 boards.",
    image: "/images/themed/diagram-home-cluster.webp",
    categories: ["ai", "iot", "other"],
    tech: ["Proxmox", "Tailscale", "Raspberry Pi", "n8n", "Coolify", "Home Assistant", "ESP32", "Hermes Agent", "OpenClaw"],
    links: [],
    featured: true,
    status: "Hobby",
  },
  {
    title: "Solar Sales & Service Platform (LK & UK)",
    tagline: "From first phone call to yearly service visit, in two countries",
    description:
      "The system behind Alta Vision's solar business: enquiries, proposals, quotations, site visits, projects, service tickets and finance. One installation serves Sri Lanka and the United Kingdom, each with its own database, currency and languages. I designed and built the first version, 52 pages in about three months, and I lead it while the team extends it.",
    image: "/images/themed/diagram-solar-operations.webp",
    categories: ["web", "software"],
    tech: ["Next.js 16", "React", "TypeScript", "Firebase", "Leaflet", "Tesseract.js"],
    links: [{ label: "Live, sign-in needed", href: "https://solar.altavision.lk" }],
    featured: true,
    status: "Live",
  },
  {
    title: "ProjectHub: Tender & Payment Control",
    tagline: "One person starts a payment, another confirms it",
    description:
      "Plans tender projects and controls their payments for Alta Vision Power, in place of a shared spreadsheet. The person who starts a payment cannot confirm it, each step is added to a history, and the database itself enforces the rules, not only the screen. I am its tech lead and main developer.",
    image: "/images/themed/diagram-projecthub.webp",
    categories: ["web", "software"],
    tech: ["Next.js", "React", "TypeScript", "Firebase", "Tesseract.js"],
    links: [{ label: "Live, sign-in needed", href: "https://power.altavision.lk" }],
    featured: true,
    status: "Live",
  },
  {
    title: "Workforce Attendance Platform",
    tagline: "One system for several organisations, each with its own data",
    description:
      "Attendance, leave and rosters. Staff check in on their phone inside a set area, and each organisation has its own database, branding and set of features. A teammate built the first version of that split. I built the parts that manage it now: the list of organisations, the admin screens and the feature switches. The team built payroll, shifts and the biometric terminal.",
    image: "/images/themed/diagram-attendance.webp",
    categories: ["web", "software"],
    tech: ["Next.js", "React", "TypeScript", "Firebase", "PWA", "Passkeys"],
    links: [{ label: "Live, sign-in needed", href: "https://attendance.altavision.lk/" }],
    featured: true,
    status: "Live",
  },
  {
    title: "Solar Plant SCADA",
    tagline: "Where the microgrid software started: live data from solar plants of up to 2\u00a0MW",
    description:
      "Monitoring and control for solar sites, from a 25\u00a0kW office system to a 2\u00a0MW plant, built in 2025. It shows live inverter and weather data, a plant diagram you can edit in the browser, alarms and history. The Rajarata microgrid software grew out of it. The public demo uses sample data and scripted answers.",
    image: "/images/themed/diagram-solar-scada.webp",
    categories: ["web", "iot", "software"],
    tech: ["Next.js", "React", "TypeScript", "OPC UA", "React Flow", "GoodWe inverters"],
    links: [{ label: "Demo, sample data", href: "https://av-scada-demo.netlify.app/" }],
    featured: true,
  },
  {
    title: "AmpereArc Production Floor Management System",
    tagline: "Stock, purchasing and quality checks for a battery factory",
    description:
      "Factory software for AmpereArc, which builds battery storage systems. It covers purchasing, goods received, the full cost of imported parts, stock and quality checks. I built the first version, a prototype on sample records, in May 2026. The team has built the real system since, and it has yet to go live.",
    image: "/images/themed/amperearc-sign-in.webp",
    imageSize: { width: 1280, height: 800 },
    categories: ["web", "software"],
    tech: ["Next.js", "React", "TypeScript", "Firebase", "Tailwind CSS"],
    links: [],
    status: "In progress",
  },
  {
    title: "Solar Battery Solucion (SBS)",
    tagline: "Spanish and English website for a battery brand in the Dominican Republic",
    description:
      "Website for a brand that sells large batteries to businesses, built from a Figma design. The product list renews itself from AmpereArc's catalogue, at most once an hour, and the page still works if that catalogue is down.",
    image: "/images/solar-battery-solucion.webp",
    focus: "left",
    categories: ["web"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Live Site", href: "https://solarbatterysolucion.com" }],
  },
  {
    title: "LifeSight",
    tagline: "Point a camera, ask a question, get an answer",
    description:
      "A group project from my Master of IT, for people with low vision. You point the camera, ask a question aloud or by typing, and Google Gemini answers; the page is built to read the answer aloud. Text size, spacing and contrast can be changed. I led the front end and the assistant in a team of seven. Google has since retired the model it used, so the assistant may no longer answer.",
    image: "/images/themed/lifesight-start.webp",
    imageSize: { width: 1600, height: 805 },
    categories: ["web", "ai"],
    tech: ["React", "Next.js", "Google Gemini", "Web Speech API"],
    links: [],
    featured: true,
  },
  {
    title: "NIC Validation & Location Finder",
    tagline: "Checks Sri Lankan identity card numbers, one at a time or in bulk",
    description:
      "A web app that checks National Identity Card numbers, typed in one by one or uploaded as a file, and looks up locations. Results are saved and appear in real time.",
    image: "/images/id-validator.webp",
    categories: ["web", "software"],
    tech: ["Microservices", "Firebase", "REST APIs", "Batch Processing"],
    links: [],
  },
  {
    title: "Queue Management for Healthcare",
    tagline: "Patient queue system designed for a hospital in Sri Lanka",
    description:
      "Patients check in with a QR code and get a printed token, and the small displays for each room keep working offline. I am first author of the ICAPS 2024 abstract about it.",
    image: "/images/themed/hospital-queue.webp",
    alt: "System diagram: new and existing patients, five doctor rooms, screen view, doctor and admin logins",
    categories: ["web", "ai"],
    tech: ["PHP", "SQLite", "ESP32", "WebSockets"],
    links: [],
  },
  {
    title: "MoodCheer",
    tagline: "A page that cheers you up and shows what a website can learn about you",
    description:
      "You type your name, and Google Gemini writes a cheerful line over drawn flowers. In the picture, the AI wishes me good night in Sinhala, in the style of a love song. It is also a small experiment in how much a web page can learn about a visitor: it stores the name, the internet address, the rough location and details of the device. The flowers are based on a public CodePen drawing. Google has since retired the AI model it used.",
    image: "/images/flowers.jpg",
    categories: ["web", "ai"],
    tech: ["JavaScript", "Gemini AI", "Firebase"],
    links: [],
  },
  {
    title: "GreenWing",
    tagline: "Weather station and camera-triggered pump, a final-year team project",
    description:
      "The final-year electronics project of my BSc. I wrote the software for the weather station, the pump controller and the web dashboard, and linked a ready-made plant detector to the pump. We presented it at ICAPS 2024.",
    image: "/images/greenwing--dashboard.webp",
    alt: "GreenWing dashboard in Sinhala with cards for chilli, peanut and a leafy green, an irrigation chart, the latest readings and the weather for the next four days",
    imageSize: { width: 1600, height: 965 },
    categories: ["iot", "ai"],
    tech: ["ESP32", "Arduino", "YOLOv8", "PHP", "Chart.js"],
    links: [],
  },
  {
    title: "SnapLearn",
    tagline: "Study helper for Android",
    description:
      "Take a photo of a question, and the app works out an answer and explains the steps.",
    image: "/images/snaplearn.jpeg",
    alt: "Drawing of a head with a brain, one half natural and one half like a circuit",
    categories: ["software", "ai"],
    tech: ["Android", "Kotlin", "AI"],
    links: [{ label: "GitHub", href: "https://github.com/DeegayuA/SnapLearn" }],
  },
  {
    title: "TalkWave",
    tagline: "The screens of a chat app, built with React",
    description:
      "A clean chat interface built with React. It is the front end only.",
    image: "/images/themed/talkwave-chat.webp",
    alt: "Slide about the home page of the TalkWave chat app, with a tablet in the middle and short notes on each part",
    categories: ["web"],
    tech: ["React", "CSS"],
    links: [{ label: "GitHub", href: "https://github.com/DeegayuA/TalkWave" }],
  },
  {
    title: "COST CAFE",
    tagline: "Desktop software for running a cafe",
    description:
      "A Java program for managing a cafe, where each user can open only the parts their role allows.",
    image: "/images/costcafe.jpg",
    categories: ["software"],
    tech: ["Java"],
    links: [{ label: "GitHub", href: "https://github.com/DeegayuA/COST_CAFE" }],
  },
  {
    title: "ASSA | UOK",
    tagline: "Astronomy and Space Science Association website",
    description:
      "Website of the Astronomy and Space Science Association at the University of Kelaniya. I built it together with other students.",
    image: "/images/assa.webp",
    imageSize: { width: 1600, height: 768 },
    focus: "left",
    categories: ["web"],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [{ label: "Live site", href: "https://assauok.netlify.app/" }],
  },
  {
    title: "SCSSA | UOK",
    tagline: "Statistics & Computer Science Students' Association",
    description:
      "Website of the Statistics and Computer Science Students' Association at the University of Kelaniya.",
    image: "/images/scssa.webp",
    imageSize: { width: 1600, height: 735 },
    categories: ["web"],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [{ label: "Live site", href: "https://scssa.netlify.app/" }],
  },
  {
    title: "ESS | UOK",
    tagline: "Electronics Students' Society website",
    description:
      "Website of the Electronics Students' Society at the University of Kelaniya.",
    image: "/images/ess.jpg",
    categories: ["web"],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [{ label: "Live site", href: "https://essuok.netlify.app/" }],
  },
  {
    title: "Statistical Consulting | UOK",
    tagline: "Website for a university consulting service, with sample contact details",
    description:
      "A website made for the Statistical Consulting Service of the Department of Statistics and Computer Science, University of Kelaniya. This version has sample contact details.",
    image: "/images/dscs.webp",
    focus: "left",
    categories: ["web"],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [
      { label: "Demo", href: "https://stat-cs-consultant-service.netlify.app/" },
    ],
  },
  {
    title: "Sagawunu Muthukata",
    tagline: "Short film: a chance meeting at a railway station",
    description:
      "Eight of us made this short film for a multimedia course in our BSc, at a railway station in Sri Lanka. I edited it, worked on the music and played a part.",
    image: "/images/themed/film-title.webp",
    alt: "Title picture of the short film Sagawunu Muthukata: line drawing of a railway platform at dusk",
    categories: ["other"],
    tech: ["Film", "Editing", "Music"],
    links: [
      { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=uFFbtAG7TzI" },
    ],
  },
];
