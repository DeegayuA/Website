import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "ai-dev-toolkit",
  projectTitle: "AI Development Toolkit",
  displayTitle: "AI Development Toolkit",
  seoTitle: "Running AI coding agents with cost and evidence control",
  headline:
    "Two tools I made for my own work with AI agents that write code. One runs them like a small team with a budget. The other prepares a mini PC for them with one click.",
  problem:
    "An AI coding agent writes code when I describe what I need. It is fast, but left alone it uses the most expensive AI model for simple work, stops halfway at a usage limit, and says \"done\" when nothing was tested. It also lives on one laptop, so closing the lid can end the job. I lead several projects at once and needed to see what was being worked on, what it cost, what proved that it worked and which decisions were still mine.",
  role: "Both tools are mine. I set the rules, the limits and the checks, and AI coding agents wrote much of the code under my direction. Both are built on Claude Code, the coding agent from Anthropic, and use skills (sets of instructions) that other people have published for it.",
  approach: [
    {
      title: "A small team of agents",
      body: "In the first tool a strong AI model acts as the manager. It cuts the goal into small tasks, each with the files it may touch and a test that shows it is finished. Cheaper models do the work, for example one that builds and one that reviews. A worker must report what it did and what came out, and the manager checks that against the test before it accepts the task. If the attempt fails, a stronger model takes over.",
      figure: {
        src: "/images/themed/diagram-dev-toolkit.webp",
        alt: "Diagram: a laptop connects over SSH to mini PCs that stay on, a planner model gives scoped tasks to cheaper models, a gate checks tests and review, and a person approves the release",
        caption: "How the two tools fit together, simplified. The mini PCs keep the sessions running. The checks and a person decide what is released.",
        width: 1600,
        height: 900,
      },
    },
    {
      title: "Keeping an eye on cost",
      body: "An AI plan has a usage limit, and hitting it in the middle of a change leaves a mess. So a small guard program watches the level. At 80\u00a0% no new task starts, and at 92\u00a0% the work stops until the limit resets. The guard blocks new workers itself, so this does not depend on a model remembering the rule. A dashboard on my own machine shows the tasks, the times and the estimated cost at list prices. The real bill can differ.",
    },
    {
      title: "A mini PC in one click",
      body: "The second tool is a small Mac app called Dev Servers. I pick a Linux mini PC, and the app sets it up over an encrypted connection with the programs, the settings and my project code from GitHub. After that one AI session stays running for each project, so the work goes on when the laptop is closed. Its messages are written for people who do not type commands all day, and every error says what to do next.",
    },
    {
      title: "What stays with a person",
      body: "Some things are not left to a model. A person decides whether finished work joins the main code and whether a new project folder can be trusted, and is asked when even the strongest model is stuck. Access tokens, which work like passwords, never appear on screen or in a log. One limit remains. The code an agent reads goes to the company that provides the model, so these tools do not suit data that must stay on site.",
    },
  ],
  decisions: [
    {
      choice: "Give each task to the cheapest model that can pass its test.",
      reason:
        "Using the strongest model for everything is simpler and feels safer. But most tasks are easy, such as finding a file, running tests or changing a setting. So a task starts on a cheap model and moves up only after a failure. Now and then an attempt is wasted, and each task has to be written with more care, because a small model needs clear instructions.",
    },
    {
      choice: "Stop before the usage limit is reached.",
      reason:
        "Running up to the limit uses every bit of the plan, but the work then stops at a random point, often with files half changed. Stopping earlier lets the running tasks finish and be recorded. Some of the plan stays unused, and the work has to wait until the limit resets.",
    },
    {
      choice: "Keep the progress of the work in a file instead of the chat.",
      reason:
        "A long chat seems to remember everything until it is closed, shortened or cut off by a limit. So the plan, the attempts, the results and the cost go into a file in the project folder, and a new session continues from there. Work that nobody wrote down has to be checked against the code before it counts.",
    },
    {
      choice: "Never let Dev Servers overwrite unsaved changes.",
      reason:
        "Sometimes the copy of a project on a server has unsaved changes. The easy fix is to reset it to match GitHub, and that can delete hours of work without a warning. Dev Servers leaves the changes alone and reports the problem. Somebody may then have to sort it out by hand, and I prefer that to lost work.",
    },
  ],
  architecture: [
    "Claude Code skill (efficient-software-team) with one manager and eight worker roles, on models of three price levels",
    "Python script that holds the plan, picks the next tasks and records attempts, time and cost",
    "Tasks that share a file never run at the same time",
    "Claude Code hooks that count tokens and block new workers when the usage guard says no",
    "Without live usage figures the guard works from an estimate, and a person can correct or overrule it",
    "Local web dashboard for tasks, models, time and cost per feature",
    "Dev Servers: Mac app built only from Python's standard library, with one settings file. It never stashes, resets or forces anything in git",
    "SSH and Bash set-up scripts for Ubuntu, safe to run again, with access tokens sent only over SSH",
    "tmux (a terminal that stays open) keeps one AI session alive per project",
  ],
  outcomes: [
    { value: "8 roles", label: "Kinds of worker, each with its own model and type of task" },
    { value: "80 / 92\u00a0%", label: "Usage levels where new tasks stop, then all work" },
    { value: "10\u00a0s", label: "How often the dashboard refreshes, with cost per task" },
    { value: "1 file", label: "Holds the settings for every server and project" },
  ],
};
