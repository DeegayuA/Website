/**
 * ─────────────────────────────────────────────────────────────────
 *  EXPERIENCE & EDUCATION — edit or add entries here.
 *  Newest first; they render top-down in the timeline.
 * ─────────────────────────────────────────────────────────────────
 */

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
  detail?: string;
  /** Still running — renders an "In progress" pill. */
  ongoing?: boolean;
  /** Org logo in /public/images/logos. */
  logo?: string;
}

export const work: TimelineEntry[] = [
  {
    title: "Research and Development Engineer",
    org: "Alta Vision PLC",
    logo: "/images/logos/altavision.png",
    period: "Mar 2025 — Present",
    detail: "I lead the technical side of factory systems, camera AI, a university microgrid and business software. I decide how each system is built, write down what it must pass, and review the work before it goes out. I also mentor interns.",
  },
  {
    title: "Visiting Lecturer",
    org: "Gampaha Wickramarachchi University of Indigenous Medicine",
    logo: "/images/logos/gwuim.png",
    period: "Sep 2025 — Oct 2026",
    detail: "Taught web application development, mobile app development and artificial intelligence.",
  },
  {
    title: "Graduate Teaching Assistant",
    org: "Department of Physics & Electronics, University of Kelaniya",
    logo: "/images/logos/uok.png",
    period: "Jul 2024 — Mar 2025",
    detail: "Ran electronics laboratory sessions and tutorials, taught circuit board design and microprocessor programming, and mentored undergraduates.",
  },
  {
    title: "Voluntary Research Assistant",
    org: "Electronics Design & Innovation Centre (EDIC), FOS, University of Kelaniya",
    logo: "/images/logos/uok.png",
    period: "May 2024 — Mar 2025",
    detail: "Built prototypes and helped with research on small electronics, connected devices and machine learning.",
  },
  {
    title: "Electronics Lead",
    org: "Project E-WASTE, University of Kelaniya",
    logo: "/images/logos/uok.png",
    period: "Dec 2023 — Nov 2024",
    detail: "Led the electronics design and the e-waste recycling work.",
  },
  {
    title: "Freelance Web Developer",
    org: "Self-employed, remote",
    period: "2021 — 2023",
    detail: "Built websites and web apps for clients, from plain HTML, CSS and JavaScript to React and Next.js.",
  },
];

export const education: TimelineEntry[] = [
  {
    title: "Master of Data Science & AI",
    org: "Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa (UOM)",
    logo: "/images/logos/uom-crest.png",
    period: "Apr 2025 — Present",
    detail: "All modules done, waiting for the final results. Current GPA 3.95 of 4. Machine learning, deep learning and computer vision.",
    ongoing: true,
  },
  {
    title: "Master of Information Technology (MIT)",
    org: "Department of Industrial Management, Faculty of Science, University of Kelaniya (UOK)",
    logo: "/images/logos/uok.png",
    period: "Aug 2024 — Nov 2025",
    detail: "Graduated with a GPA of 3.7 of 4. Software systems, web development and how to plan large IT systems.",
  },
  {
    title: "BSc in Physical Science",
    org: "Department of Physics & Electronics, Faculty of Science, University of Kelaniya (UOK)",
    logo: "/images/logos/uok.png",
    period: "Jul 2021 — Apr 2024",
    detail: "Computer studies, electronics and physics.",
  },
];
