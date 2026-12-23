import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "logpup",
  projectTitle: "LogPup",
  displayTitle: "LogPup",
  seoTitle: "Team capacity, sprints and AI meeting notes in one tool",
  headline:
    "A tool I built to run an engineering team, in use at Alta Vision. It shows who does what and who is overloaded, and AI writes notes from our meetings in mixed English and Sinhala.",
  problem:
    "A small engineering team with many projects keeps its facts in many places. There is a sheet for who does what, a board for tasks and a chat for decisions. Nobody sees that one person has been promised to three projects until they are late or tired. Meetings made it worse. We mix English and Sinhala in one sentence, and what we agreed often lived only in somebody's memory. I wanted one place that shows every morning who is on what, who has too much work, and what we decided.",
  role: "I designed LogPup and am its main author, with AI coding agents working under my direction. I decided how the data is organised, who may change what, and how workload and meetings are handled. Colleagues have contributed too, and they have carried on the work since October 2026.",
  approach: [
    {
      title: "Seeing who has too much",
      body: "Every project takes a share of somebody's week. LogPup adds the shares up and draws one bar per person, which turns amber from 80\u00a0% and red above 100\u00a0%. Somebody who works part-time is measured against their own week, and the calendar knows Sri Lanka's mercantile (company) holidays and the Poya days at full moon. The aim is a short talk this week instead of a missed date next month.",
      figure: {
        src: "/images/themed/logpup.webp",
        alt: "LogPup public home page introducing the tool for apps, people and sprints",
        caption: "The public home page of LogPup. The names shown are samples.",
        width: 1600,
        height: 880,
      },
    },
    {
      title: "Meetings in two languages",
      body: "Somebody presses record in the browser, with or without a shared screen. Google's AI, Gemini, turns the mix of English and Sinhala into text. From that it writes notes for each person, tasks with dates, a list of technical terms and questions to ask next time. Those questions come back when the next meeting for that project is prepared. Closing the tab does not lose the meeting, because any part that is not text yet waits in the browser for up to seven days.",
    },
    {
      title: "Who may change what",
      body: "When somebody drags a card across the task board, it moves on the screen at once. Meanwhile the server looks up that person's role and decides whether the move is allowed. Every change is checked like this. Admins can change everything, project managers and leads can run the projects they hold, and members update their own tasks.",
    },
  ],
  decisions: [
    {
      choice: "Ask people what they finished, and do not track their keystrokes or screens.",
      reason:
        "An activity tracker shows how busy a person looks, and it teaches people to look busy. LogPup asks everybody for a short note each day about what they finished. That is still their own account, so LogPup can compare it with finished tasks, code changes and meetings attended. A run of quiet days only leads to a question.",
    },
    {
      choice: "Do not store the sound of a meeting on our servers.",
      reason:
        "With a recording we could check a doubtful sentence later, or try again with a better AI model. We would also be holding hours of people's voices. So LogPup keeps the written text, the notes and still pictures of a shared screen. When the text is wrong, there is no recording on the server to compare it with.",
    },
    {
      choice: "Use fixed rules instead of AI to suggest who should attend a meeting.",
      reason:
        "Asking an AI model who to invite would have been quick to build. But nobody could say why a name was on the list, and the next day the answer might be different. Our rules look at plain facts, such as overdue tasks and unanswered follow-up questions, and show them beside each name. A fuller score for each person is written and tested, but not connected yet.",
    },
    {
      choice: "Let each person use their own key for the AI.",
      reason:
        "A key is the secret code that lets LogPup use Google's AI. One paid key for everybody is easier to set up, but it means one bill and one secret for the whole team. Here each person brings their own key, encrypted before it is stored. Until somebody adds one, the AI features do nothing for them.",
    },
  ],
  architecture: [
    "Next.js 16 App Router with React 19: Server Components read, Server Actions check the role and write",
    "No separate public API for the app. A colleague wrote a small one, protected by a key, for our attendance app",
    "Neon Postgres through Drizzle ORM, with a nightly encrypted backup",
    "Auth.js v5 sign-in, limited to allowed email domains",
    "Google Gemini for transcription, notes and drafts, with all AI features in one registry",
    "AES-256-GCM encryption for each person's own Gemini key",
    "Browser storage (IndexedDB) holds audio until it is transcribed, for seven days at most",
    "Sprint boards with drag and drop, and a one-way export to Notion",
    "Tests with Vitest and Playwright. In September 2026 about 4,600 automated tests ran in about 40 seconds",
    "Hosting on Vercel",
  ],
  outcomes: [
    { value: "Live", label: "In use by the team at Alta Vision" },
    { value: "EN + සිංහල", label: "Meetings in mixed English and Sinhala turned into text" },
    { value: "80 / 100\u00a0%", label: "Where a person's workload bar turns amber, then red" },
    { value: "About 4,600", label: "Automated tests, counted in September 2026" },
  ],
};
