import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "oversight",
  projectTitle: "Oversight Energy Platform",
  displayTitle: "Oversight",
  seoTitle: "Energy management platform for homes, solar and utilities",
  headline:
    "Meters, smart devices, solar and batteries in one live view. The Syntax Genie team has built this energy platform since 2022. I have led it since October 2026.",
  problem:
    "A factory has its meters, a battery has its own app, and a solar company often has a separate website for each brand of solar equipment. A household only sees the bill, after the month has ended. An electricity utility wants homes to use less in the busy hours and needs a way to ask them. Oversight was built to bring all this into one place. My task is to move it forward without breaking what others built.",
  role: "Oversight belongs to Syntax Genie, a company in the same group as my employer, Alta Vision. Its engineers designed and built the platform from 2022 on, and the awards on this page are theirs. I have led the project since October 2026, and the team still writes the code.",
  approach: [
    {
      title: "Four kinds of user",
      body: "A family wants to know why the bill is so high. A factory or a hotel wants to see what is using power right now. A solar company wants to follow every solar plant it looks after, and a utility wants less demand for power in the busy hours. The same system serves all four. Readings come in from the equipment, and people get live pages, bills, reports and alerts. The platform can also send commands, for example to switch a device or control a battery.",
      figure: {
        src: "/images/themed/diagram-oversight.webp",
        alt: "Diagram: energy meters, smart devices, solar inverters and batteries connect to Oversight, which collects, stores, controls and alerts for homes, plant and building operators, solar companies and utilities",
        caption: "The platform in simple form. An arrow with two heads marks equipment that can also receive commands.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "One reading on its way",
      body: "A smart plug sends its reading to a connector service, which hands it to the main service. That one looks after users, devices, bills and alerts. Solar plants have their own part. A small program at the plant reads the equipment and sends the readings to the platform. There they are stored with their time, and each customer's data is kept apart. New values appear on open pages without anybody pressing refresh. The team made these choices before I arrived.",
    },
    {
      title: "Forecasts and fixed rules",
      body: "Before I joined, the team trained neural networks (programs that learn from past data) to estimate how much power a building will need and how much its solar panels will give. Their accuracy has not been checked for this page, so I give no figure. Alerts follow fixed rules instead. So does the choice of power source in a mini-grid, a small local network with its own supply. Solar and wind come first, then the battery, then the grid, and the generator last.",
    },
    {
      title: "What the team has won",
      body: "These prizes belong to the Syntax Genie team, and they came before my time on the project. In 2025 Oversight was one of 25 global finalists in IEEE Empower a Billion Lives and won the track prize named Best Control, Automation, and Cyber-Physical Solution. The grand prize went to another team. In 2024 it won Best Tech for Good Software Innovation or Product at the SLASSCOM Ingenuity Awards, and silver in Resources, Energy & Utilities (Industrial) at Sri Lanka's National ICT Awards (NBQSA). The mini-grid part grew out of a pilot in Colombo, funded by Innovate UK.",
    },
    {
      title: "Since I took over",
      body: "There is only one change to show so far. The web pages of the solar part got a new design. The Syntax Genie engineers did the work, I approved the design, and it joined the product's main code on 21 December 2026. The services behind those pages stayed as they were. I have no measured result yet, such as a saving or a number of users. When there is one, I will add it and say how it was measured.",
    },
  ],
  architecture: [
    "Main service: Java with Spring Boot, for users, devices, tariffs, bills, reports and alerts",
    "Device connector: Java with Spring Boot and Azure IoT Hub, for smart plugs, air-conditioner controllers and load monitors",
    "Plant agent: Node.js program that reads OPC UA, Modbus TCP, Siemens S7 and MQTT, and sends over HTTPS",
    "Solar data: a database made for time series, with each customer's rows kept apart",
    "Live pages: Server-Sent Events in the solar part, WebSocket in the older apps",
    "Apps: React with TypeScript on the web, Flutter on the phone",
    "Forecasting, the team's earlier work: LSTM networks in Python with TensorFlow and Keras on Azure Functions",
    "Mini-grid pilot in Colombo, also the team's earlier work: 20\u00a0kW of solar, 2\u00a0kW of wind and a 50\u00a0kWh battery",
    "Hosting: Microsoft Azure",
  ],
  outcomes: [
    { value: "October 2026", label: "When I took over the lead" },
    { value: "21 Dec 2026", label: "The solar web redesign I approved joined the main code" },
    { value: "Track winner", label: "IEEE Empower a Billion Lives 2025, won by the team" },
    { value: "2024", label: "The team won a SLASSCOM award and national ICT silver" },
  ],
};
