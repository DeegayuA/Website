import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "ai-energy-manager",
  projectTitle: "AI Energy Manager for Microgrids",
  displayTitle: "AI Energy Manager",
  seoTitle: "Microgrid energy management with forecasts and a solver",
  headline:
    "Planning software for a university microgrid with solar and batteries. Every 15 minutes it plans six hours ahead. It only gives advice and switches nothing.",
  problem:
    "The person who runs a microgrid, a small local power system, has to judge how much sun is coming, how much power the site will need and what to do if the grid fails this evening. Fixed rules only react to the present. Software that looks ahead could help, but a forecast can be wrong, a sensor can freeze, and operators cannot trust a plan they cannot question. So the planning and the evidence came first. The software gets no control until it has shown it is good enough.",
  role: "I led the project and am the main author of the forecasts, planner, plan checks and operator pages. I set the specs, made the product and safety decisions and reviewed the results. AI coding agents wrote much of the code under my direction. Teammates at Alta Vision reviewed the merged work, and the team built the wider plant system together.",
  approach: [
    {
      title: "Throwing out bad readings",
      body: "A meter can freeze, or report solar power at night. The software removes readings like that before it forecasts anything, together with outdated copies, impossible values and error codes. When we replayed past plant data offline, the forecast improved once the data was cleaned and each run started from the latest reading. If a reading is bad or more than 30 minutes old, the plan is marked as degraded and leaves more room for error. If the battery charge is unknown, the new plan is saved for the record but not passed on.",
      figure: {
        src: "/images/themed/diagram-ems.webp",
        alt: "Diagram of the AI energy manager, from plant readings through forecasts and the solver to a signed plan, checks and advice for operators",
        caption:
          "How the AI energy manager works. The last link, from the advice back to the plant, is locked today.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "Sun and demand, two days ahead",
      body: "On 23 December 2026 the screen at the plant showed measured solar power until 10:50, and after that the forecasts for solar and for demand. Each one is a range with a low, a middle and a high value, and about 80\u00a0% of real values should land inside it. They come from statistics, without machine learning. The software starts from the same time of day on the last seven clean days, then adjusts to the latest reading. For solar it also works out how much sun a clear sky would give. Wind and prices are not forecast.",
      figure: {
        src: "/images/ems-forecast.webp",
        alt: "Energy timeline with measured solar power up to 10:50, then dashed solar and load forecasts with shaded likely ranges until midnight",
        caption:
          "Live plant, 23 December 2026. The rising solid line is measured solar power, and the flat one at the bottom is wind. The dashed lines are the forecasts for solar and load (demand), with their likely ranges. The label on the screen says \"AI forecast\", but the forecast in use comes from statistics, without machine learning.",
        width: 2000,
        height: 1074,
      },
    },
    {
      title: "Planning for power cuts",
      body: "From past power cuts the software builds up to five possible evenings. In one of them nothing happens. In each of the others the grid fails for an hour, at a different time. A mathematical solver then looks for the plan with the lowest expected cost across all of them, counting energy, battery wear, fuel, peak demand and comfort. The solver does not know which evening will come, so it must choose the same steps for all of them until a cut would show. The plan never cuts off critical equipment.",
    },
    {
      title: "What the operator sees",
      body: "The operator opens a page with the plan and a reason for each step, for example that the grid is down or that some solar has to be held back. Rules write those reasons, without a language model. Each plan has a digital signature and an expiry time, and the plant's own server rejects one that was changed or is too old. Any switching it proposes must pass 17 checks, and a check that cannot be answered counts as a no. There are five modes, from Off to Auto. The plant is in Advisory, which only shows the plan.",
      figure: {
        src: "/images/ems-advisory.webp",
        alt: "Top of the AI energy manager page: the service is running, the mode is Advisory, and a sentence says that it switches nothing",
        caption:
          "The top of the plan page at the plant. It tells the operators at once that it switches nothing.",
        width: 1600,
        height: 254,
      },
    },
    {
      title: "Results so far",
      body: "The scores here come from two days only, 8 and 9 December 2026. Our solar forecast for the next hour was off by 4.46\u00a0kW on average. Copying yesterday would have given 11.33\u00a0kW, and repeating the last reading 4.60\u00a0kW, almost as good as ours. For ordinary demand (the base load), copying yesterday beat our forecast however far ahead we looked, and the app shows operators that comparison. Our ranges for demand were too narrow. No money saving has been measured. The AI cannot command the battery here, so in early December its plan had little to move.",
    },
  ],
  decisions: [
    {
      choice: "Put the lock on AI commands in the code itself.",
      reason:
        "It is easy to change a switch on a settings page by mistake. So the lock is a fixed value in the program. It blocks AI commands in every mode, and an automated test checks that it stays shut. Opening it takes a reviewed code change and a new build. Until then the system cannot prove savings by acting. For a live power system, I think advice should come first.",
    },
    {
      choice: "Keep the machine learning model out until it wins.",
      reason:
        "Once a day the software trains this model on the plant's data. In replays, an earlier and weaker test let a demand model through, and it then lost on all 80 scored days. Now it must beat the simple forecast on at least five of seven check days, with a lower average error. On 10 December 2026 it won one day for demand and four for solar, so it stayed out.",
    },
    {
      choice: "Let a mathematical solver make the plan, without an AI chat model.",
      reason:
        "A chat model can write a plan that sounds right, but it cannot guarantee that the power adds up or that the limits hold. A solver works with those rules directly, and we can trace its choices back to a cost or a limit. It took more work, because each device needs its own equations. The app's chat assistant can only read plans and settings and run what-if questions.",
    },
    {
      choice: "Plan for several possible evenings.",
      reason:
        "A plan that assumes the grid never fails is simpler, until a cut catches it short. With several evenings in view, the solver puts a price on that risk and can keep a reserve for critical equipment. Only the grid differs between them. Solar and demand use the middle forecast. This takes more computing, so each round has a 60-second limit. If a round runs out of time, the last plan stays in use until it expires. If the solver gives up sooner, a plan made from rules steps in.",
    },
    {
      choice: "Leave the weather forecast out until we can test it fairly.",
      reason:
        "Adding a weather forecast to a solar model looks obvious. But our stored data holds only the newest forecast for each hour, and what it said a day earlier is not there. A model trained on that would see things it could never know in real use, and its score would look too good. Waiting may cost accuracy now, and our solar forecast beyond six hours is still weak.",
    },
  ],
  architecture: [
    "Siemens S7 and MQTT readings, passed through a signal map and a reading guard",
    "Python service with FastAPI and SQLite, running beside the SCADA on the plant's own server",
    "Statistics, in use: seven-day median, pvlib clear-sky model and conformal calibration, with P10, P50 and P90 for each of 192 steps",
    "Calibration by time horizon starts after 14 clean days of data; until then one width covers the whole forecast",
    "Machine learning, trained once a day on up to 60 days of plant data and not in use as of 10 December 2026: LightGBM quantile regression",
    "Solver, in use: stochastic mixed-integer program in HiGHS with up to five weighted power-cut scenarios, 48 hours in 15-minute steps; it can cover batteries, generators, vehicle chargers and air conditioning",
    "Rules: plan reasons, fallback plan and device protections",
    "ed25519-signed plans, verified by a TypeScript agent on the plant server",
    "17-check gate, PIN approval, a write lock that is closed in code, and five modes: Off, Shadow, Advisory, Supervised and Auto",
    "Next.js operator pages: Now, Plan, Approvals, Devices, Weather, History, Setup",
  ],
  outcomes: [
    { value: "48\u00a0h, then 6", label: "Looks 48 hours ahead and plans 6, every 15 minutes" },
    { value: "5 of 7 days", label: "A trained model must win these before we use it" },
    { value: "17 checks", label: "Before any switch, tested on a simulated plant only" },
    { value: "0 AI writes", label: "No AI command has gone to the plant, only advice" },
  ],
  roadmap: [
    {
      title: "More evidence in Advisory mode",
      status: "In progress",
      body: "We are collecting more scored days at the plant. Our targets include at least two weeks of beating a simple forecast, with 75 to 85\u00a0% of real values inside the likely range.",
    },
    {
      title: "Site limits and device list",
      status: "Next",
      body: "Confirm the meter on the grid supply, set the remaining hard limits, and list and test each device the AI may ask to switch.",
    },
    {
      title: "Supervised mode",
      status: "Later",
      body: "A person approves each action with a PIN. By our own bar, operators must already be applying at least 80\u00a0% of the advice. The lock also has to be opened in a reviewed code change.",
    },
  ],
};
