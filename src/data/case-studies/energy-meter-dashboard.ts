import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "energy-meter-dashboard",
  projectTitle: "Energy Meter Dashboard for Homes & Apartments",
  displayTitle: "Energy Meter Dashboard",
  seoTitle: "MQTT energy meter dashboard for homes and apartments",
  headline:
    "A dashboard that shows each home or apartment its own electricity use. At today's size it costs close to nothing to run, and it can grow to many buildings without being rebuilt.",
  problem:
    "The electricity bill comes once a month with one number on it. In an apartment building several homes share one supply, and nobody can see who used what, or when. Many systems that show this are priced for factories, with a server to keep running and a fee every month. For one household that can cost more than it saves. The aim was a dashboard that a single home can afford and a large building can grow into.",
  role: "I lead this project. The first rules for sharing power between car chargers began here, and colleagues at Alta Vision have since adapted them for a separate charging platform. That platform is their work.",
  approach: [
    {
      title: "The meter in the basement",
      body: "Each home or apartment has an energy meter that sends its readings by itself, so nobody has to read a display or type in a number. The messaging is light and copes with a weak connection, which suits a meter in a basement. Each reading carries its time, so a household can see when it used power as well as how much.",
      figure: {
        src: "/images/themed/diagram-energy-meter.webp",
        alt: "Diagram of energy meters in homes and apartments sending readings over MQTT to a small cloud service, with a dashboard for each household",
        caption: "The way from the meter to the dashboard, in simple form.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "Why it costs almost nothing",
      body: "In the usual set-up a server waits for readings all day, and a few homes would pay for it every month. Here only one small part stays on, a relay that passes the readings along. The rest is done by cloud services that run, and cost money, only when a reading arrives or somebody opens the dashboard. At today's size that costs almost nothing. A new apartment adds one meter and a little more use, but no new machine.",
    },
    {
      title: "From meters to car chargers",
      body: "Once the supply is measured, you know how much of it is left over. The first rules for sharing that power between electric car chargers were written for this dashboard. The idea has since gone two ways. Colleagues built a controller into a charging platform, and I do my own research on chargers that cannot share power by themselves.",
    },
  ],
  decisions: [
    {
      choice: "Pay for what is used instead of renting a server.",
      reason:
        "A small rented server is familiar, but it costs the same with one home as with fifty, and somebody has to look after it. Paying by use costs almost nothing while the system is small, and the bill rises slowly with it. It does mean that we depend partly on the cloud provider.",
    },
    {
      choice: "Use MQTT, an open way to send readings, instead of a meter maker's own cloud.",
      reason:
        "The maker's app is the quickest way to see one meter, but it ties the building and its data to that maker. MQTT is open and common in factories. The readings stay in our own system, and a different meter can join later. We do have to translate them, because every meter model names its values in its own way.",
    },
  ],
  architecture: [
    "Energy meters in homes and apartments, sending readings over MQTT",
    "One small MQTT relay that stays on",
    "Cloud functions, charged by use, that receive, check and store the readings in short, separate steps",
    "Web dashboard for each household",
    "First version of the rules that share spare power between car chargers (supply limit less building use, divided between them)",
  ],
  outcomes: [
    { value: "Near zero", label: "Running cost at today's size" },
    { value: "Per home", label: "Each household sees its own use over time" },
    { value: "MQTT", label: "Open way to send readings, no meter maker's cloud needed" },
    { value: "2 projects", label: "Grew out of its rules for sharing power between chargers" },
  ],
};
