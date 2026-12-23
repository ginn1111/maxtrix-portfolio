export interface CaseStudySection {
  id: string;
  heading: string;
  // Paragraphs. Empty until the write-up exists.
  body: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  tags: string[];
  // Written sections rendered by the generic article. Omitted when the study
  // has a bespoke section component (the agentic workflow).
  sections?: CaseStudySection[];
}

export function getCaseStudy(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.id === id);
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "agentic-workflow",
    title: "Agentic workflow",
    kicker: "BUILD",
    summary:
      "How I built a workflow where I own intent and every gate, and agents run the rest.",
    tags: ["Hermes", "Kanban", "Agents"],
  },
  {
    id: "map-performance",
    title: "Map performance",
    kicker: "PROBLEM",
    summary:
      "Keeping a MapLibre-based global map responsive while it loads and processes huge data.",
    tags: ["Maplibre", "Next.js", "Performance"],
    sections: [
      { id: "problem", heading: "The problem", body: [] },
      { id: "investigation", heading: "What I measured", body: [] },
      { id: "fix", heading: "What I changed", body: [] },
      { id: "result", heading: "The result", body: [] },
    ],
  },
];
