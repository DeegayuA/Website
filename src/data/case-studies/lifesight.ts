import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "lifesight",
  projectTitle: "LifeSight",
  displayTitle: "LifeSight",
  seoTitle: "Browser assistant for people with low vision, using Gemini",
  headline:
    "A website for people with low vision: point a camera and ask a question. Made by seven master's students in 2025. The Google AI model behind it is retired.",
  problem:
    "A person with low vision may have to ask somebody nearby to read a label, find a sign or say what is on the desk. LifeSight was our group's attempt to let an ordinary web page answer such questions, with nothing to install. We made it for the Master of Information Technology at the University of Kelaniya between January and April 2025.",
  role: "We were a team of seven. I led the front end (what the visitor sees) and the assistant. That covers the camera and voice steps, the request to Google Gemini, the settings and most of the public pages. My teammates built the volunteer and admin portals, the sign-in, and the server and database behind them.",
  approach: [
    {
      title: "Asking about a picture",
      body: "When somebody asks a question, the page takes one picture from the live camera and sends it to Google's AI model, Gemini, together with the words. We told the model to give clear help, step by step, and not to lie. It never gets live video. We did not train a model of our own, and an answer can be wrong.",
    },
    {
      title: "Talking to the page",
      body: "The assistant tries to switch on the camera and the microphone when it opens. The browser turns speech into text, and a few spoken commands start or stop the camera and the microphone or repeat the last answer. The browser is also meant to read the answer aloud, but we did not finish that part. The last version still lists it, and the layout on small screens, as known faults.",
    },
    {
      title: "Where it stands today",
      body: "LifeSight was a student project, and it stopped at version 0.5 in April 2025. The website is still online, but Google has since retired the Gemini model it calls, so the assistant may not answer today. It needs a current model, reliable speech output and a layout that works on a phone. We aimed at WCAG 2.2, the guidelines for websites that people with disabilities can use, but we have no recorded test that shows we met them.",
    },
  ],
  decisions: [
    {
      choice: "Use one AI request to read text and to describe a scene.",
      reason:
        "Our project notes still name a second service, Google Cloud Vision, for reading text in pictures. With two services, something has to decide whether a person wants text read or a scene described. One request to Gemini does both, with less to build and to run. Every answer then depends on one online model.",
    },
    {
      choice: "Start with voice, and keep typing as the second way in.",
      reason:
        "Somebody who cannot read the screen well should not have to hunt for a button. So the microphone starts with the page, and the main controls work by voice. Not every browser can recognise speech, which is why we kept a text box as well.",
    },
    {
      choice: "Let each person set up the page in their own way.",
      reason:
        "Low vision is different from person to person, so one standard look does not suit everybody. A panel changes the text size, line height, letter spacing, accent colour, contrast and motion, and the browser saves the choices for all the public pages. A second panel offers 66 languages through Google's translation tool.",
    },
  ],
  architecture: [
    "Next.js 15 and React 19 with TypeScript, hosted on Vercel",
    "Camera: one video frame drawn to a canvas and sent as a JPEG",
    "AI: one call to Google Gemini (1.5 Flash) with the picture and the question, and no separate OCR service",
    "Speech: the browser's Web Speech API, for listening and for speaking",
    "Settings: one shared React context, saved in the browser",
    "Languages: Google's translation widget",
    "Built by teammates: volunteer and admin portals, sign-in, API and MongoDB database",
  ],
  outcomes: [
    { value: "7 people", label: "Group project, Master of IT, University of Kelaniya" },
    { value: "1 request", label: "Carries the picture and the question to Gemini" },
    { value: "66 languages", label: "Offered through Google's translation tool" },
    { value: "V0.5", label: "Last version, April 2025. Site online, AI model retired" },
  ],
};
