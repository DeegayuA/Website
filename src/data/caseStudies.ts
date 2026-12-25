/**
 * ─────────────────────────────────────────────────────────────────
 *  CASE STUDIES — deep pages at /work/[slug] for flagship projects.
 *  `projectTitle` must exactly match a title in projects.ts; the page
 *  pulls image, tech and links from there so nothing is duplicated.
 *  Content comes from the live products and the repo READMEs.
 *  A number and its unit are joined with \u00a0, a space that never breaks.
 * ─────────────────────────────────────────────────────────────────
 */

import { study as rajarataMicrogrid } from "@/data/case-studies/rajarata-microgrid";
import { study as aiEnergyManager } from "@/data/case-studies/ai-energy-manager";
import { study as ieslDigitalPlatform } from "@/data/case-studies/iesl-digital-platform";
import { study as ppeSafetyPlatform } from "@/data/case-studies/ppe-safety-platform";
import { study as coconutCounting } from "@/data/case-studies/coconut-counting";
import { study as fleetFlow } from "@/data/case-studies/fleet-flow";
import { study as energyMeterDashboard } from "@/data/case-studies/energy-meter-dashboard";
import { study as nnAutoCar } from "@/data/case-studies/nn-auto-car";
import { study as evChargerLoadBalancing } from "@/data/case-studies/ev-charger-load-balancing";
import { study as oversight } from "@/data/case-studies/oversight";
import { study as logpup } from "@/data/case-studies/logpup";
import { study as amperearcWebsite } from "@/data/case-studies/amperearc-website";
import { study as aiDevToolkit } from "@/data/case-studies/ai-dev-toolkit";
import { study as tvHome } from "@/data/case-studies/tv-home";
import { study as homeServerCluster } from "@/data/case-studies/home-server-cluster";
import { study as solarOperations } from "@/data/case-studies/solar-operations";
import { study as projecthub } from "@/data/case-studies/projecthub";
import { study as workforceAttendance } from "@/data/case-studies/workforce-attendance";
import { study as solarScada } from "@/data/case-studies/solar-scada";
import { study as amperearc } from "@/data/case-studies/amperearc";
import { study as solarBatterySolucion } from "@/data/case-studies/solar-battery-solucion";
import { study as lifesight } from "@/data/case-studies/lifesight";
import { study as greenwing } from "@/data/case-studies/greenwing";

export interface CaseStudyFigure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudyChapter {
  title: string;
  body: string;
  figure?: CaseStudyFigure;
}

export interface CaseStudyOutcome {
  value: string;
  label: string;
}

export interface CaseStudyDecision {
  /** What was chosen, as one plain sentence. */
  choice: string;
  /** What the obvious alternative was and why it lost. */
  reason: string;
}

export interface CaseStudyMilestone {
  title: string;
  status: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  projectTitle: string;
  /** Short display title for headings and next/prev navigation. */
  displayTitle: string;
  /** Search-result title, 60 characters at most, without the site name. */
  seoTitle: string;
  /** Also the page description, which is cut after 160 characters: the status
      of the project has to stand before that. */
  headline: string;
  problem: string;
  role: string;
  approach: CaseStudyChapter[];
  /** The main decisions, each with its reason. */
  decisions?: CaseStudyDecision[];
  architecture: string[];
  outcomes: CaseStudyOutcome[];
  /** Upcoming milestones, in delivery order — for projects still being built. */
  roadmap?: CaseStudyMilestone[];
}

/* Order here is the order of the "next case study" links. */
export const caseStudies: CaseStudy[] = [
  rajarataMicrogrid,
  aiEnergyManager,
  ieslDigitalPlatform,
  ppeSafetyPlatform,
  coconutCounting,
  fleetFlow,
  energyMeterDashboard,
  nnAutoCar,
  evChargerLoadBalancing,
  oversight,
  logpup,
  amperearcWebsite,
  aiDevToolkit,
  tvHome,
  homeServerCluster,
  solarOperations,
  projecthub,
  workforceAttendance,
  solarScada,
  amperearc,
  solarBatterySolucion,
  lifesight,
  greenwing,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function caseStudySlugFor(projectTitle: string): string | undefined {
  return caseStudies.find((c) => c.projectTitle === projectTitle)?.slug;
}
