import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "ev-charger-load-balancing",
  projectTitle: "Load Balancing for OCPP EV Chargers",
  displayTitle: "EV Charger Load Balancing",
  seoTitle: "OCPP EV charger load balancing with an MQTT energy meter",
  headline:
    "Research into sharing a building's spare power between electric car chargers that cannot do it alone, with one energy meter and software. No field results yet.",
  problem:
    "A building can only take so much electricity before its main breaker cuts the power. Add several cars to the lifts, the cooling and the kitchen, and the total can go over. Some chargers cannot sense what else is running. The usual answers are to buy chargers that can, to pay for a bigger supply, or to charge slowly all day. I want to know whether one energy meter and some software can do the job with chargers a site already has.",
  role: "I lead this research and direct AI coding agents that build from my specifications. My tested parts are the charging software and the program that reads the meters. The first rules for sharing power came from our home energy dashboard, which I lead. Colleagues at Alta Vision adapted them for a separate charging platform, and that controller is their work.",
  approach: [
    {
      title: "How it is meant to work",
      body: "One energy meter sits where the power enters the building. The software takes the size of the main breaker, keeps a safety margin, and subtracts what the building uses without the cars. The rest is shared between the chargers. Each one receives its limit through OCPP, an open standard that many chargers understand. When the building needs more, the cars get less.",
      figure: {
        src: "/images/themed/diagram-ev-balancing.webp",
        alt: "Diagram of the load balancing idea: a smart meter at the building supply, a balancer, an OCPP server and the chargers.",
        caption: "The planned path from the meter to the chargers. This is a design drawing of a system that has not been installed.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "Six cars and little power",
      body: "Say six cars are plugged in and only a little power is free. Giving each car a sixth does not work, because the common charging standard does not allow less than 6 amperes (6\u00a0A) per car. So the software serves the cars in order of priority. Each one gets at least 6\u00a0A, or it is paused. What one car does not take goes to the others. Charging can also follow spare solar power or wait for cheaper hours. These are fixed rules, with no AI.",
    },
    {
      title: "What I have so far",
      body: "Two parts are built. One is a small program that reads the energy meters. It runs on a live microgrid (a small local power network), but not for car charging. The other is the core of the charging software, with the sharing rules. Its 161 automated tests pass, but it has never talked to a real charger, and that connection is still to be built. The two parts are not joined yet either, so the software works to a fixed limit and does not see what the building is using.",
    },
    {
      title: "What I do not know yet",
      body: "I do not know how fast each charger model obeys a new limit, or whether it keeps it after a restart or a lost connection. The meter reports about once a minute, too slow for a sudden jump. The breaker protects the building even then, but I have to find the right safety margin. Two more open points are a charger that loses contact with the software and a car that takes too much. I plan to test this in a simulator first, then on one charger with low limits, before I claim anything about a building.",
    },
  ],
  decisions: [
    {
      choice: "Put the meter on the supply of the whole building.",
      reason:
        "One fixed limit for all chargers is simpler and needs no meter. But it has to be set for the building's busiest hour, so the cars charge slowly even when the building is quiet. A meter at the supply sees everything, though it is one more device that can fail.",
    },
    {
      choice: "Use OCPP, the open standard, instead of one maker's own system.",
      reason:
        "The charger maker's own kit for sharing power may be easier to install, but it ties the site to that maker. OCPP is meant to work across brands. Chargers may still handle the same message differently, so I have to try every model before I trust it.",
    },
    {
      choice: "Lower a limit at once, but raise it slowly.",
      reason:
        "When the free power hovers around the minimum for one car, a charger that followed every reading would switch on and off again and again. So a lower limit goes out at once, but a higher one waits 30 seconds, and a restart after a pause waits 2 minutes. The cars lose a little charging time.",
    },
    {
      choice: "Treat a missing reading as unknown.",
      reason:
        "The dangerous case is a silent meter, because its last reading may promise power that is no longer there. Filling the gap with a zero would tell the software that power is free when nobody knows. So the software marks the reading as missing, and pauses solar charging when it cannot tell how much solar power is spare. A faulty meter then slows charging even when there is enough power.",
    },
    {
      choice: "Test the sharing rules before touching a charger.",
      reason:
        "Connecting a charger early would make a better demo. But old readings, or too many cars at once, are difficult and risky to create on real equipment. The sharing rules are only code and need no equipment, so each of these cases can be an automated test.",
    },
  ],
  architecture: [
    "Supply meter: Acrel ADW300, with the current for each phase",
    "Meter link: MQTT relay that joins split readings and skips replayed ones older than 10 minutes (in use on a microgrid)",
    "Balancer: for each phase, breaker rating less margin less other building load, and a low, safe current when readings stop (design)",
    "Sharing rules: TypeScript function with priority order, 6\u00a0A minimum for AC charging (IEC 61851) and solar following, within the site limit (built, tested)",
    "Solar readings: fresh for 30 seconds. For up to 2 minutes a solar charge keeps its offer but cannot raise it, then it pauses",
    "Charging core: OCPP 1.6J messages, sessions, tariffs and SQLite storage (built, tested)",
    "Charger link: OCPP server and control loop that send a charging profile to each charger (not built)",
    "Final protection: the building's own breaker, which the software never replaces",
  ],
  outcomes: [
    { value: "Research", label: "No charger connected and no field results yet" },
    { value: "161 tests", label: "Pass on the charging software, without a real charger" },
    { value: "6\u00a0A", label: "Lowest current offered to a car before it is paused" },
    { value: "Open", label: "How fast real chargers obey a new limit" },
  ],
  roadmap: [
    {
      title: "Meter link and charging core",
      status: "Built",
      body: "The program that reads the meters is in use on a microgrid. The charging software passes its tests but is not part of a released product yet.",
    },
    {
      title: "Join them and simulate",
      status: "Next",
      body: "Let the software subtract what the building uses, build the connection to the chargers, and try lost readings and overloads on simulated ones.",
    },
    {
      title: "One real charger",
      status: "Not started",
      body: "See how one model obeys, keeps and forgets its limits at low current. Several chargers in a working building come only after that.",
    },
  ],
};
