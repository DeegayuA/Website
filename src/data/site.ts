import { projects } from "./projects";
import { certifications } from "./certifications";

/**
 * ─────────────────────────────────────────────────────────────────
 *  SITE-WIDE CONTENT — edit this file to update your name, links,
 *  contact details, stats and skills. No code changes needed.
 * ─────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Deeghayu Adhikari",
  sinhalaName: "දීඝායු සුවහස් අධිකාරි",
  /** Shown under your name in the hero — rotates through these. */
  roles: [
    "AI + Industrial IoT Engineer",
    "Software Architect",
    "R&D Engineer",
  ],
  /** The sentence at the bottom of the hero. They take turns, the first one
      shows first. Words between ** are bold. */
  intro: [
    "I lead teams that connect **factory and power-plant equipment** (controllers, meters, cameras) to **AI** and to **screens people can trust**.",
    "One screen for a campus with its own **solar, wind and batteries**, and software that **plans six hours ahead**. A person still decides.",
    "Cameras that **count coconuts** on a moving belt, or check who wears the right **safety gear**. The video **stays on site**.",
    "Two questions I ask first: **what does it cost each month**, and **what happens when it breaks**?",
    "I like to **pass things on**: I mentor interns at work, I have taught at a university, and some of my code is **public**.",
  ],
  tagline:
    "I lead teams that connect factory and power-plant equipment to AI, and to screens people can trust.",
  /** Short line near the contact buttons. */
  availability:
    "Open to interesting conversations and selected freelance projects.",
  bio: "I am an electronic engineer from Sri Lanka and I lead projects in research and development at Alta Vision PLC. My teams connect machines, energy meters and cameras to AI, and to screens that people use at work every day. I decide how a system is built, what it must prove and what comes first. Then I check it against the real equipment. I hold a Master of IT from the University of Kelaniya. I have finished all modules of a Master of Data Science & AI at the University of Moratuwa and am waiting for the final results.",
  location: "Kadawatha, Sri Lanka",
  locationUrl: "https://goo.gl/maps/gNUBb7oCYTCLjALT8",
  email: "deeghayuadhikari01@gmail.com",
  phone: "+94 70 220 70 70",
  phoneHref: "tel:+94702207070",
  whatsapp: "https://wa.me/94702207070",
  /** Path inside /public — replace the PDF to update your CV. */
  cv: "/cv/Deeghayu_Adhikari_CV.pdf",
  url: "https://deeghayu.netlify.app",
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/DeegayuA", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deeghayu/",
    icon: "linkedin",
  },
  { label: "X (Twitter)", href: "https://twitter.com/DeegayuA", icon: "twitter" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_mr.drac_/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Deeghayuadhikari",
    icon: "facebook",
  },
] as const;

/** Dynamic Stats calculated automatically from array lengths and current year */
const yearsSince = (start: number) => Math.floor((Date.now() - start) / 31_557_600_000);

export const stats = [
  { value: projects.length, suffix: "", label: "Projects" },
  { value: certifications.length, suffix: "", label: "Certifications" },
  { value: yearsSince(Date.UTC(2021, 6, 1)), suffix: "+", label: "Years building" },
];

export const skills = [
  "Industrial IoT",
  "Siemens S7",
  "MQTT",
  "Modbus",
  "OPC UA",
  "SCADA",
  "ESP32",
  "Computer vision",
  "ONNX Runtime",
  "Forecasting",
  "Optimisation",
  "Local LLMs",
  "Python",
  "TypeScript",
  "Next.js",
  "PostgreSQL",
  "Docker",
  "Linux servers",
  "Networking",
] as const;

/* "/#id" (not "#id") so links work from subpages like /work/[slug] too */
export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;
