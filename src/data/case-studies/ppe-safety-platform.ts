import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "ppe-safety-platform",
  projectTitle: "PPE & Camera Safety Platform",
  displayTitle: "PPE & Camera Safety",
  seoTitle: "Offline PPE detection and CCTV video analytics platform",
  headline:
    "This software checks for helmets and vests with a factory's own cameras, on one server without the cloud. The first client's acceptance test is still open.",
  problem:
    "A factory wants to know who is on the floor without a helmet, vest or other protective equipment (PPE). Most sites already have cameras, but nobody can watch them all day. Cloud services need the internet and send pictures of workers off site. Simple detectors judge one picture at a time, so a mask they miss for a moment raises an alarm. After enough false alarms people stop looking. Our first client, an industrial manufacturer overseas, needed a system that works offline, waits until it is sure and shows proof.",
  role: "I am the architect and tech lead. I set the requirements, made the technical decisions and directed the AI coding agents that wrote most of the code from my specs. A change goes in only after tests and a review. Another developer on the team contributed conveyor screens, box counting and interface styling.",
  approach: [
    {
      title: "Waiting until it is sure",
      body: "A camera does not catch a worn mask in every picture. So the software follows each person from one picture to the next and counts every look as a vote. A violation opens when an item has been missing for 8 seconds and a large majority of the votes agree. People who are too small in the picture are not judged. A site can change these settings. In our automated tests, a worn mask that the camera sees in only 30\u00a0% of pictures for ten minutes never raises a violation.",
      figure: {
        src: "/images/themed/vision-monitor.webp",
        alt: "Monitor page with six camera tiles. The largest shows a drawn worker with a missing helmet, and a side list ranks what needs attention.",
        caption: "The camera that needs attention moves to the front. Interface demo with sample data.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "Proof for every event",
      body: "The supervisor who opens an alert finds snapshots and a short clip, by default from 5 seconds before the event to 5 seconds after, and marks it as real or false. Related events can be grouped into one incident with an evidence pack. Reports come out as branded PDF, CSV or Excel files. Before a recording is shared, faces can be covered and the file digitally signed. If the main application cannot be reached, the part that watches the cameras keeps its events on disk and sends them later.",
    },
    {
      title: "From one checker to 14 apps",
      body: "The project began in September 2026 as a PPE checker. The same cameras and events could answer other questions, so today it has 14 apps, from recording and security zones to visitors, vehicles and attendance. A site switches on only what it needs. Coconut counting runs on it with its own screens. The next version of Fleet Flow, the truck loading-bay system, is moving onto it, with screens designed by a teammate. Many checks need only geometry and a timer, with no extra AI model. Four checks are still marked experimental.",
      figure: {
        src: "/images/themed/vision-floor-map.webp",
        alt: "Floor map page of the safety platform, showing where cameras and zones sit on the site plan.",
        caption: "Cameras and zones on one floor plan. Interface demo with sample data.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "Asking the site a question",
      body: "A manager can type a question, such as who was in the paint shop without a mask yesterday. Fixed rules read it, search the site's own records and answer with the evidence. For wording that the rules cannot read, an administrator can switch on a small AI language model on the same server. It never supplies a number, because it can invent one, and a safety report cannot carry an invented count. Code does the counting, and a sentence with a figure that does not match the records is rejected.",
      figure: {
        src: "/images/themed/vision-ask.webp",
        alt: "Ask the site page of the safety platform, where a typed question is answered from the site's own records.",
        caption: "The answer comes from the site's own records. Demo with sample data, made before this part was built.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "What we have not measured",
      body: "We tested 17 ready-made PPE models on 200 public construction pictures, and even the best one scored low. Such pictures also say little about a real factory seen from a high camera, so we claim no accuracy until we have measured it on site, which we have not done yet. We also built a way for the platform to learn. It saves pictures it was unsure about, a person corrects the answers, and a new model is scored on pictures it never trains on. That loop has not yet run from end to end on site footage.",
      figure: {
        src: "/images/web_ppe.jpg",
        alt: "Test bench page: a photo of a building site with nine people outlined, each labelled with the protective equipment found or missing",
        caption: "The test bench with a public photo, not the client's site. One picture can fool it: the man on the far right does wear a helmet. Photo: US Department of Labor, public domain.",
        width: 1600,
        height: 830,
      },
    },
  ],
  decisions: [
    {
      choice: "Wait 8 seconds before raising a violation.",
      reason:
        "Alerting at once looks better in a demo. After false alerts on real site cameras, I traced one cause. An item that the software missed was counted as absent. In a simulated replay, one worn mask set off about 26 alerts in ten minutes. Now a vote over time decides, and \"could not tell\" is kept apart from \"missing\". A real violation shows about 5 seconds later than before.",
    },
    {
      choice: "Build one base and put several products on top of it.",
      reason:
        "PPE checks and coconut counting need the same cameras, detection, events, user accounts, updates and backups. Each could have been its own system, as today's Fleet Flow still is, and that is quicker to start. Now the shared parts live once in the base, and each product adds its own rules and screens. It takes discipline, because a change to the base has to keep every product working.",
    },
    {
      choice: "Run everything on one server inside the site.",
      reason:
        "With a cloud service, video of the workers would leave the site, and the checks would stop whenever the internet does. It would be easier to update, though. Here the installers, backups and updates are our job, and every app has to fit into one computer's memory. A second computer can join when a site adds cameras. So far we have tested that only with two servers on one machine.",
    },
    {
      choice: "Use a person detector whose licence allows commercial use.",
      reason:
        "Licences differ from one AI model to the next, and some popular models ask for payment in a commercial product. The person detector we use by default, D-FINE, is free for commercial use under the Apache 2.0 licence. On 100 public pictures it found fewer people than another model, but it ran faster on an ordinary processor.",
    },
    {
      choice: "Start every site on the strictest privacy profile.",
      reason:
        "The rules on faces and number plates differ from country to country. One setting for the whole world would be simpler, but the platform has profiles for 14 places with their own laws, Sri Lanka among them. Until a site picks one, faces of unnamed people are not kept. That adds a step to the set-up. No lawyer has confirmed the profiles yet, and the product records that.",
    },
  ],
  architecture: [
    "Operator console: Next.js 16 with a camera wall, floor map, events, reports and settings",
    "API: Bun, Hono and Drizzle, with two-step sign-in, four built-in roles plus custom roles, and an audit log",
    "Vision service: Python, person and PPE detection, an in-house ByteTrack-style tracker, vote windows and event clips",
    "Vote window defaults: 8 seconds and 80\u00a0% of votes to open, 4 seconds to clear (3 and 2 seconds before November), nobody under 80 pixels tall judged",
    "Detectors: D-FINE-S (Apache-2.0) by default on ONNX Runtime, with RF-DETR, RT-DETRv2, YOLOX and YOLO as options; person recall on 100 public pictures 0.803, against 0.822 for RT-DETRv2",
    "Trainer service: Python, fixed dataset versions, idle-time training and golden-set scoring (configured pass marks: mAP50 of 0.85 overall and 0.50 for each item)",
    "Storage: PostgreSQL, or embedded PGlite for a single computer, with Redis for live state",
    "Video: existing RTSP and ONVIF cameras, go2rtc for live WebRTC view, ffmpeg for recording to local disk",
    "Local language model: llama.cpp with the Qwen3 family, optional, off by default and at the lowest priority",
    "Helper servers: Python agent joined by one-time code over mutual TLS 1.3; if one stops, its cameras go back to the main server (design targets of 20 and 60 seconds)",
  ],
  outcomes: [
    { value: "14 apps", label: "On one server, switched on as needed, with 27 checks" },
    { value: "8\u00a0s / 4\u00a0s", label: "Default time to open and to clear a violation" },
    { value: "No cloud", label: "Needed to detect, record or make reports" },
    { value: "Not yet", label: "PPE accuracy at a real site still has to be measured" },
  ],
  roadmap: [
    {
      title: "First version for the first client",
      status: "Built",
      body: "Accounts, roles, incidents, visits, reports, recording and playback, alarms, security zones and safety checks are in the main version. They are not proven on the client's site yet.",
    },
    {
      title: "Client acceptance test (UAT)",
      status: "Waiting",
      body: "The test is not signed yet. Going live comes after it.",
    },
    {
      title: "Accuracy on site footage",
      status: "Waiting",
      body: "Measure PPE accuracy on the site's own cameras, count false alarms after the November changes, and run the learning loop from end to end for the first time.",
    },
    {
      title: "Fleet Flow on the same base",
      status: "In progress",
      body: "The next version of the loading-bay system takes its cameras, detection and events from this platform, and keeps its own screens.",
    },
    {
      title: "First public release",
      status: "In progress",
      body: "Installers exist, and the release itself is still to come. Sinhala and Tamil screens are in progress.",
    },
  ],
};
