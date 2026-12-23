import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "greenwing",
  projectTitle: "GreenWing",
  displayTitle: "GreenWing",
  seoTitle: "ESP32 weather station and plant-triggered irrigation",
  headline:
    "A final-year team project about watering plants with less waste. I wrote the code for a weather station, a web dashboard, and a camera that starts a water pump when it sees a plant.",
  problem:
    "A timer can water a whole field, but it can waste water, because it does not know whether it has rained or where the plants are. Our final-year electronics team at the University of Kelaniya wanted a drone that takes water straight to where it is needed, and a weather station that says whether it is a good time to water. This page describes the parts I can show in the code, which is less than the whole idea.",
  role: "This was a team project. I wrote the code inside the weather station and the pump controller, the script that links the camera to the pump, and almost all of the dashboard. A teammate added its first chart. I am the second of nine authors on the abstract about it at ICAPS 2024, a conference of the University of Kelaniya.",
  approach: [
    {
      title: "The weather station",
      body: "The station runs on an ESP32, a small controller chip with Wi-Fi. It reads temperature, humidity, light and soil moisture. Rain is measured by a little bucket that tips over when it is full, and wind speed by a set of turning cups. The readings go to a web server. New software can be sent over Wi-Fi, so nobody has to take the station down for a small change.",
    },
    {
      title: "The camera and the pump",
      body: "When the laptop camera sees a plant, a small program sends a signal over the USB cable, and a different one when the plant is gone. At the other end an Arduino, a small controller board, runs the pump. It measures the water, shows the flow and the water left on a small display, and stops the pump when the one-litre tank is empty.",
    },
    {
      title: "The dashboard",
      body: "Whoever signs in to the website sees the latest readings from the station, with charts. The page also takes the current weather from OpenWeatherMap, an online service, and turns it into advice. More than 7.5\u00a0mm of rain an hour means do not water, and a strong wind means do not fly. These are fixed limits with no machine learning in them, and the website does not start the pump.",
    },
    {
      title: "What it does not do",
      body: "The code I can show does not fly the drone. It has a small test page with take-off and land buttons, and no flight control behind it. The dashboard shows how wet the soil is, but the pump does not use that reading. The team also trained two AI models of its own on a few hundred photos each. One did poorly. For the other we had no test pictures with the right answers marked, so I give no score for it. The website of that time is offline.",
    },
  ],
  decisions: [
    {
      choice: "Use a ready-made plant detector instead of our own model.",
      reason:
        "Our own model, trained on about 400 photos, scored only 0.2 out of 1 on the very photos it had learned from. The ready-made one already knows potted plants, which was enough to show a camera starting a pump. Our script labels them as chilli, but it cannot tell one crop from another.",
    },
    {
      choice: "Let the weather station sleep between readings.",
      reason:
        "A station that stays awake drains its battery. Ours wakes up, powers the sensors, sends the readings and sleeps for 111 seconds. The dashboard therefore shows the last reading, a little behind the real weather. A software update also has to catch the short moment when the station is awake.",
    },
    {
      choice: "Measure the water instead of timing the pump.",
      reason:
        "We could have run the pump for a fixed time, but the flow changes with the pump speed, and a timer does not notice an empty tank. So a sensor measures the water, and the pump stops when one litre has gone. The sensor's count had to be corrected, and its first few signals are ignored.",
    },
  ],
  architecture: [
    "Weather station: ESP32 with temperature, humidity, light, soil, rain and wind sensors",
    "Station firmware: tasks on both processor cores, deep sleep, battery level check, updates over Wi-Fi",
    "Pump controller: Arduino board, flow sensor with corrected pulses per millilitre, motor driver, display, commands over USB",
    "Plant detector: stock YOLOv8n with OpenCV in Python, on a laptop camera",
    "Our own detector, not used: YOLOv8, mAP50 of 0.2 on its training photos",
    "Dashboard: HTML, CSS and JavaScript with Chart.js, PHP and MySQL",
    "Weather advice: OpenWeatherMap data and fixed limits",
  ],
  outcomes: [
    { value: "6 readings", label: "Temperature, humidity, light, soil moisture, rain and wind" },
    { value: "111\u00a0s", label: "Sleep between readings to save the battery (configured)" },
    { value: "1 litre", label: "Size of the tank. The pump stops when it is empty" },
    { value: "ICAPS 2024", label: "Conference abstract with nine authors, I am the second" },
  ],
};
