import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "home-server-cluster",
  projectTitle: "Home Server Cluster & AI Agents",
  displayTitle: "Home Server Cluster",
  seoTitle: "Home server cluster with a tie-breaker and AI agents",
  headline:
    "Two servers at home and a small Raspberry Pi computer with the deciding vote if they lose contact. My hobby project for running my own services and AI agents.",
  problem:
    "One computer can run many useful things for me, from small web apps to routine jobs that start by themselves. When it stops, they all stop. Rented servers in the cloud avoid this, but they add a bill every month, and a hobby has no customer to pay it. So I wanted to see how close a few machines of my own can come to a professional server room, and where more reliability costs more than it is worth.",
  role: "This is my own hobby. I plan it, set it up and look after it. Most of the programs that run on it are other people's work. I choose them, connect them, and decide which failures the set-up has to survive and which are not worth the money.",
  approach: [
    {
      title: "How it grew in 2026",
      body: "It began in July 2026 with machines that each stood alone. They ran Proxmox, software that splits one computer into several virtual ones. In September a Raspberry Pi joined. Since December 2026 there have been two servers working as a pair, with a database machine next to each. The aim is that one server can be down while the other carries on. This page has no result from a test where a server really goes down, so please read it as a design.",
      figure: {
        src: "/images/themed/diagram-home-cluster.webp",
        alt: "Diagram of two servers with a database pair between them and a Raspberry Pi that gives the third vote. Services sit on top, a mini PC runs AI agents, and a phone or laptop reaches all of it through a private network",
        caption: "The whole set-up, simplified. The third vote is there for the day the two servers lose contact.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "What runs on it",
      body: "Three services run on it. One does routine jobs by itself, one hosts my web apps, and one is a start page with links to everything. Home Assistant, which is home automation software, runs at four places, a mix of homes and other sites. When I am away, I can open my services on my phone or laptop, over a private network between my own devices.",
    },
    {
      title: "A computer for AI agents",
      body: "Since October 2026 an AI agent has had a small computer of its own. A chatbot only answers questions. An agent carries out a task step by step, which makes it more useful and also harder to predict. Mine is set up to run all the time, and it is started again if it stops. I have not measured what it saves in time or money.",
    },
    {
      title: "Robots, sensors and lights",
      body: "The servers are one part of the hobby. I also build small connected devices (IoT) on ESP32 boards, work on robots and play with smart lights. It is not new. I won a merit at a school robotics competition in 2018, came second runner-up with a team at a custom-drone competition in 2023 and took a robot into UWU Robot Battles in 2024. It helps at work too, because a plant has the same parts: a sensor, a small computer and a network that sometimes fails.",
    },
  ],
  decisions: [
    {
      choice: "A Raspberry Pi has the third vote.",
      reason:
        "When two servers lose contact, neither can tell whether the other one died or only the cable did. Both could then start the same service and damage the data. A third vote settles it. A third server could do that too, but it costs more and uses more power. The Raspberry Pi is one more device to look after, and there is no spare while one server is down.",
    },
    {
      choice: "I reach everything over a private network instead of the open internet.",
      reason:
        "The familiar way in is to open a port, which is a door from the internet into your network. It also shows a login page to the whole internet, and every service behind it has to be updated in time. On the private network only my own devices get in. Each of them needs an app, and I depend partly on the company behind that network.",
    },
    {
      choice: "I try new AI agents on a hobby machine first.",
      reason:
        "It would be quicker to try a new agent on a machine that already does important work. But an agent takes actions, and a new one can do the wrong thing. On my own machine that is my problem, and no client has to deal with it.",
    },
  ],
  architecture: [
    "Two servers as a pair, with a database machine beside each",
    "Raspberry Pi as quorum device. Its third vote breaks a tie, so that both servers do not start the same service (split brain)",
    "n8n for workflow automation, Coolify for hosting web apps, and a start page with links to everything",
    "Home Assistant at four places, homes and sites",
    "Tailscale, a private network between my own devices, for remote access",
    "Linux mini PC with Hermes Agent (open source) as an always-on service. OpenClaw, also open source, is on trial",
  ],
  outcomes: [
    { value: "3 votes", label: "Two servers, and a Raspberry Pi that breaks the tie" },
    { value: "0 open ports", label: "Needed on the internet to reach my services" },
    { value: "4 places", label: "Run Home Assistant, homes and other sites" },
    { value: "Auto-restart", label: "The AI agent is started again if it stops" },
  ],
};
