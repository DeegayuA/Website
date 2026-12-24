/** A short public user guide and further links for a story page, by slug. The
    full guides belong to the plants and are not public. */
export interface Guide {
  intro: string;
  sections: { title: string; body: string }[];
  /** Some chapters of the full guide, to show what it covers */
  chapters: string[];
  /** How many chapters it has in all */
  allChapters: number;
  links: { label: string; href: string; note: string }[];
}

export const guides: Record<string, Guide> = {
  "rajarata-microgrid": {
    intro:
      "The microgrid comes with a user guide, written in plain language for the people who watch, run and look after the plant. This is a short public summary. The full guide stays with the plant.",
    sections: [
      {
        title: "What an operator sees first",
        body: "After signing in, an operator starts on the maintenance page, with the next check of the day near the top. The dashboard is one click away, and one line near its top shows the solar power, the demand, the grid and the battery. The guide asks operators to read that line at the start of every shift, before they touch anything. People who only watch see the same dashboard, but its switches are greyed out for them.",
      },
      {
        title: "How to read a card",
        body: "Each card stands for one part of the plant, such as the solar panels, the battery or the grid. It has one large figure, an arrow that says whether it is rising, steady or falling, one line in plain words such as \"Importing from the grid\", and a small graph of the last hour. A healthy card says nothing more. A warning word appears only when the figure needs care, for example \"Check\" when a total is missing one of its parts.",
      },
      {
        title: "What the colours and dashes mean",
        body: "In the status signs, green means fine, amber means that something needs a look, red means that something is down or urgent, and grey means off or not set up. A word or a symbol goes with the colour, so nobody has to rely on colour alone. A dash means that there is no reading, while a real zero is shown as 0. On the circuit drawing, moving dashes show which way the power flows, and a grey line carries none.",
      },
      {
        title: "How alarms work",
        body: "An alarm says what is wrong, which reading it is about and how serious it is. A serious alarm opens over the whole screen, and an operator has to acknowledge it before going on. Acknowledging stops the sound on every screen and shows who has seen the alarm, but it does not fix the cause. If the problem gets worse or comes back, the alarm asks again.",
      },
      {
        title: "How a command is confirmed",
        body: "A person needs the right role to send a command, and the server checks that role again every time. For a switch, one click is never enough, because the person has to confirm a second time. The screen calls the change confirmed only when the plant itself reports the new position. If a switch cannot report its position, the screen says that it only shows the last command.",
      },
      {
        title: "When a connection is down",
        body: "A banner near the top tells two problems apart: the screen has lost its link to the server, or the server no longer hears from the plant. One rule comes before all others: when the screen cannot be trusted, do not operate equipment. A command that could not be sent is not kept and sent later. If only the internet is down, people at the plant who are already signed in can carry on, as long as they do not sign out. The weather, e-mail and the AI assistant stop until it is back.",
      },
      {
        title: "Reports and help",
        body: "Past readings can be downloaded as a spreadsheet, and a short report can be e-mailed every day to chosen people. When something looks wrong, a form in the app sends a problem report, with a screenshot if needed, to the administrators of the plant. The guide itself opens inside the app and can be saved as a PDF. It says clearly that the app is not an emergency service: in an emergency, the plant's own procedure comes first.",
      },
    ],
    chapters: [
      "Getting started",
      "The screen",
      "The Dashboard",
      "Plant in 3D",
      "Air conditioners and rooms",
      "The single-line diagram",
      "Alarms and notifications",
      "Graphs, history and export",
      "Maintenance",
      "The TV wall",
      "Your profile and personal settings",
      "When something looks wrong",
    ],
    allChapters: 32,
    links: [
      {
        label: "Alta Vision: research projects",
        href: "https://altavision.lk/research-and-development",
        note: "The company's own list, with the microgrid at Rajarata University in it.",
      },
      {
        label: "Faculty of Technology, Rajarata University of Sri Lanka",
        href: "https://fot.rjt.ac.lk/",
        note: "The home page of the faculty that is the partner in this project.",
      },
      {
        label: "Rajarata University: notice for the microgrid equipment, March 2024",
        href: "https://www.rjt.ac.lk/notice/procumentcrg-r2-rj2/",
        note: "The university's public call for offers for the equipment of its microgrid pilot project.",
      },
      {
        label: "Public Utilities Commission of Sri Lanka: study on microgrids (PDF)",
        href: "https://www.pucsl.gov.lk/wp-content/uploads/2025/03/Pre-Feasibility-Study-on-MG-developement-of-Sri-Lanka.pdf",
        note: "What a microgrid is, why the country could use them and which rules are still missing.",
      },
    ],
  },
};
