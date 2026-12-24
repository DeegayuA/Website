/** The words of the section "How I work" (components/HowIWork.tsx). */

export interface Claim {
  claim: string;
  /** The drawing beside it, made in components/HowIWork.tsx */
  drawing: "uptime" | "network" | "night" | "workload" | "teaching" | "hobby" | "offline";
  body: string;
  link?: { href: string; label: string };
}

/** What happens to one change, in this order */
export const steps = [
  {
    title: "We agree on the goal",
    body: "What it must do, its limits and the tests it has to pass, all written down first.",
  },
  {
    title: "Built in small steps",
    body: "Small steps are easy to check and easy to undo. AI tools write much of the code, which makes the work faster.",
  },
  {
    title: "Each step checked twice",
    body: "Automatic tests run, then a second AI model looks for mistakes. If it is not good enough, it goes back.",
  },
  {
    title: "A person says yes",
    body: "Nothing is accepted just because a tool says it is finished. I decide, and I answer for the result.",
  },
];

export const claims: Claim[] = [
  {
    claim: "Uptime on a budget",
    drawing: "uptime",
    body: "Camera systems run on one server at the site, so they keep working when the internet does not. A second server can take over some cameras; so far I have tested that on one machine only. A local AI model can share the same computer. The cameras always come first, and every figure in its answers comes from the records of the site.",
    link: { href: "/work/ppe-safety-platform", label: "See the camera platform" },
  },
  {
    claim: "Networks and servers, on site and online",
    drawing: "network",
    body: "A good screen is useless if the reading never arrives. I work on the whole path, from the machine and the plant network to the server and the web address people open. At more than ten sites, a hospital among them, I have set up networks, cameras or home automation with Home Assistant.",
    link: { href: "/work/fleet-flow", label: "See a project from camera to screen" },
  },
  {
    claim: "Mini PCs that keep working while I sleep",
    drawing: "night",
    body: "Long jobs carry on when my laptop is closed. I built a tool for that: one click sets up a small Linux computer over a secure connection (SSH), installs what it needs, copies the projects and keeps an AI session running for each one.",
    link: { href: "/work/ai-dev-toolkit", label: "See the development toolkit" },
  },
  {
    claim: "I build the tools my team needs",
    drawing: "workload",
    body: "I made LogPup to run our team: projects, workload, sprints and meeting notes in one place. Each person has a bar that turns amber from 80 % and red above 100 %, so we see that someone has too much on before it becomes a problem.",
    link: { href: "/work/logpup", label: "See LogPup" },
  },
  {
    claim: "Teaching the next engineers",
    drawing: "teaching",
    body: "I was a visiting lecturer until October 2026 and a graduate teaching assistant before that. Now I mentor interns at work. Explaining a system to someone new is also how I find the parts that are too complicated.",
  },
  {
    claim: "Servers, robots and smart lights, for fun",
    drawing: "hobby",
    body: "At home I run two servers with a Raspberry Pi as the tie-breaker, my own automations and web apps, and open-source AI agents such as Hermes Agent and OpenClaw on a separate mini PC. I also build robots, smart lights and connected devices on ESP32 boards.",
    link: { href: "/work/home-server-cluster", label: "See the home cluster" },
  },
  {
    claim: "Small things matter",
    drawing: "offline",
    body: "Sites lose power and internet. Most visitors would then see a browser error and wonder whether they broke something. I made this page so they know it is not their fault and that the service will come back. Other programs get a proper code (503) with a time to try again.",
    link: { href: "/work/rajarata-microgrid", label: "See the site it was made for" },
  },
];
