import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "nn-auto-car",
  projectTitle: "NN-Auto-Car: Master's Capstone",
  displayTitle: "NN-Auto-Car",
  seoTitle: "Neural network that learns to drive on real map roads",
  headline:
    "A small neural network, trained with a genetic algorithm (GA), learned to drive real Sri Lankan roads in a simulation. My improved GA doubled its distance, about level with a well-tuned rule-based driver.",
  problem:
    "In many self-driving demos, a car learns one track. That proves little, because the car may only have memorised it. My driver is a small neural network, a program that learns from practice. I wanted to know how far it can drive on a map of real roads, from places it never trained on, and whether it is better than a few simple rules. Both sides got the same sensors, the same controls and the same test. The training area is Kadawatha in Sri Lanka, with 231\u00a0km of road.",
  role: "This was my individual capstone for the Master of Data Science & AI at the University of Moratuwa, finalised in December 2026. I set the question, designed the improved training, and built the simulator, the learning methods and the tests. A few geometry helpers are adapted from Radu Mariescu-Istodor's MIT-licensed course code. The map data comes from OpenStreetMap contributors.",
  approach: [
    {
      title: "Real roads from a map",
      body: "In the raw map data, some roads stop a metre or two short of each other. My import tool joins them and reads the speed limits. The car measures the distance to the edge of the road with five beams, and the neural network switches forward, left, right and reverse on or off. A crash ends the run. The score is progress along the roads, so a car cannot win by going round in circles.",
    },
    {
      title: "The genetic algorithm (GA)",
      body: "The driver learns with a genetic algorithm (GA), an idea borrowed from evolution. It starts with 100 random drivers. Each one gets a score, and the better ones are mixed and slightly changed to make the next generation, for 30 generations. The network is tiny, with only 246 adjustable numbers. I also built three other ways to learn: copying a teacher, trial and error with rewards, and copying followed by the GA. For comparison there are two tuned drivers that do not learn, and an autopilot that can read the map and shows what is possible with more information.",
    },
    {
      title: "It only knew one road",
      body: "My first trained network looked good. It drove 1,655\u00a0m from the place where it was trained. Then I started it from 40 places it had never trained on, and the average was 514\u00a0m. I kept the network and changed the training. Now each generation begins from random places, every driver is scored on three of them, and the winner is picked on a separate set of starts. The average rose to 1,051\u00a0m, which is very unlikely to be luck. Random starts alone did not help. Together with either the careful choice of the winner or the three drives per driver, they gave most of the gain.",
    },
    {
      title: "Level with well-tuned rules",
      body: "On the same 40 starts, my improved GA driver averaged 1,051\u00a0m and the rule-based driver 1,009\u00a0m. A gap that small can well be chance, so I call it a tie. That makes sense. With only five numbers to go on and four switches to press, a few good rules already capture most of what driving needs here. One variant did better on paper. It trained for 90 generations, with one drive per driver instead of three, and reached 1,216\u00a0m. That is promising. But I had not planned that comparison beforehand, and the gap can still be chance, so I do not count it as a win.",
    },
    {
      title: "The same test in Colombo",
      body: "Colombo Fort played no part in the training, so I put all but one of the drivers on its roads too. The improved network reached 866\u00a0m and the first version 454\u00a0m, so the gain was not tied to one map. The rules reached 931\u00a0m, which is again a tie. All of this is a flat simulation, with no other traffic, no lanes and no collisions with buildings. Both maps are from one country, and I designed the improved training after seeing the first test results. Nothing here is ready for a real car.",
    },
  ],
  decisions: [
    {
      choice: "Publish the tie with the simple rules.",
      reason:
        "\"Twice as far\" would have been the easier story, and it is true only against my own first version. Leaving out the rule-based driver would have hidden the most useful finding. This task does not need a neural network, and that tells an engineer when a few rules are the better choice.",
    },
    {
      choice: "Change the training and keep the network small.",
      reason:
        "The usual next step is a larger network or a newer method. None of the three other methods clearly beat my first version on the new starts. Training from many places and choosing the winner on separate starts did, with the same 246 numbers. It takes more simulated runs, because each driver is scored three times.",
    },
    {
      choice: "Build it without an AI library or a game engine.",
      reason:
        "Both would have saved work. Without them I had to build the network, its training and the drawing code, and everything runs on the computer's main processor only. In return, every step can be read and tested, and the page opens in a browser with nothing to install.",
    },
    {
      choice: "Check the scores before trusting the learning.",
      reason:
        "An earlier version looked fine on the screen and showed no error. But two parts of the program did not match, and all 60 cars got the same score, so evolution had nothing to choose from. After the repair there were 27 different scores. Watching the demo would not have shown this, so I check the scores too.",
    },
  ],
  architecture: [
    "Simulator: plain JavaScript in the browser, with no build step and no runtime packages",
    "Map data: OpenStreetMap roads for Kadawatha (231\u00a0km, 1,113 junctions, 717 dead ends) and Colombo Fort (130\u00a0km), bundled for offline use, with bridges on their own level",
    "Car: five 22\u00a0m range beams, four on or off controls, 60 steps a second, speed capped by the road limit",
    "Main network: 5-12-10-4 layers, 246 weights and biases, with step outputs",
    "Learners: genetic algorithm (improved version GA-G), DAgger, Double DQN (half its planned training, not tested in Colombo), and DAgger followed by evolution",
    "Baselines: tuned rule-based driver, tuned PID, random network and a map-reading autopilot",
    "Experiments: the same source files in Node.js, with fixed random seeds and stored results",
    "Test starts: 40, at least 250\u00a0m from every GA-G training start, in runs of up to 180 seconds, with a separate set of 20 validation starts to pick the winner",
    "Average progress: autopilot 1,746\u00a0m, GA variant with 90 generations and one start per driver 1,216\u00a0m (not a planned comparison, p = 0.26 against GA-G), GA-G 1,051\u00a0m, rules 1,009\u00a0m, PID 755\u00a0m, DAgger followed by evolution 528\u00a0m, first version 514\u00a0m, DAgger 482\u00a0m, Double DQN 66\u00a0m, random 43\u00a0m",
    "Every run ends at the first crash, and 76\u00a0% of the GA-G test runs ended that way",
    "Statistics: 95\u00a0% bootstrap intervals and Wilcoxon signed-rank tests with Holm correction, giving p < 0.001 for GA-G against the first version and p = 0.63 against the rules",
  ],
  outcomes: [
    { value: "1,051\u00a0m", label: "Average from 40 new starting points, in simulation" },
    { value: "514\u00a0m", label: "My first version, on the same 40 starts" },
    { value: "A tie", label: "With a simple rule-based driver, which averaged 1,009\u00a0m" },
    { value: "866\u00a0m", label: "On unseen Colombo roads, where the rules reached 931\u00a0m" },
  ],
};
