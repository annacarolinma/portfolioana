import type { ReactNode } from "react";
import type { DesignSolutionItem } from "../projects/prototypes";

export type ArchNode = { label: string; detail: string; mine?: boolean };

export interface CaseStudyData {
  title: string;
  tagline: string;
  cover: string;
  tags: string[];

  snapshot: {
    role: string;
    team: string;
    timeline: string;
    platform: string;
    stack: string[];
    links: { label: string; href: string }[];
  };

  summary: { problem: string; solution: string; outcome: string };

  problem: ReactNode;
  stat?: { value: string; label: string; source?: { label: string; href: string } };

  research: { method: ReactNode; insights: { title: string; text: string }[] };

  decisions: { title: string; why: string; instead: string }[];

  design: {
    intro: ReactNode;
    flows: { title: string; image: string }[];
    screens: readonly string[];
    demoVideo?: string;
    solutions: readonly DesignSolutionItem[];
    variant?: "default" | "orbs";
  };

  engineering: {
    intro: ReactNode;
    /** rows of the architecture diagram, rendered left → right */
    architecture: ArchNode[][];
    myPart: string[];
    spotlight?: { title: string; body: ReactNode };
  };

  outcome: { items: string[] };

  learnings: { title: string; text: ReactNode }[];
}
