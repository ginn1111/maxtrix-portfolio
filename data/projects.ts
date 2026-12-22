export interface Project {
  id: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  isPublic: boolean;
  features: string[];
  link?: string; // Live demo URL (for public projects)
  githubLink?: string; // GitHub repository URL
  previewImage?: string; // Preview screenshot under public/images/
}

// Work Gin built on his own initiative. Paid work lives in case-studies.ts.
export const PROJECTS: Project[] = [
  {
    id: "0xB8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5B6",
    title: "Building Project Management",
    company: "Pet Project",
    description:
      "Graduate project for managing tasks, subtasks, proposals, employees, projects, and supplies.",
    tags: ["React Native", "React", "TypeScript", "Zustand", "Firebase"],
    isPublic: true,
    githubLink: "https://github.com/ginn1111/project-management-docker",
    features: [
      "Task and subtask management",
      "Employee profiles",
      "Project progress tracking",
      "Supply inventory",
      "Proposal system",
    ],
  },
  {
    id: "0xC9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5B6C7",
    title: "Freelancer Mobile App",
    company: "Pet Project",
    description:
      "Loyalty app for Canalis Club with point accumulation, discounts, and event notifications.",
    tags: ["React Native", "Firebase", "Google Sign-In", "Apple Sign-In"],
    isPublic: true,
    link: "https://apps.apple.com/vn/app/cnl/id6478867928?l=vi",
    features: [
      "Loyalty point system",
      "Discount redemption",
      "Push notifications",
      "Club location map",
      "Multi-language support",
    ],
  },
  {
    id: "0xF8BA76EC53A33182E99877FE0F019014D1675A",
    title: "Gin-harness",
    company: "Pet Project",
    description:
      "Ginflow: workflow, routing, and completion-gate layer around Hermes Agent Kanban that keeps autonomous agent work scoped, restartable, and evidence-backed.",
    tags: ["Python", "Hermes Agent", "Kanban", "Shell", "Makefile", "GitHub Actions"],
    isPublic: true,
    githubLink: "https://github.com/ginn1111/gin-harness",
    features: [
      "Four-phase lifecycle: Discovery, Shaping, Execution, Decision",
      "Completion gates checking card fields, verification evidence, baseline commits, and drift",
      "Provider documents: local Markdown, GitHub Issue, or Linear Issue",
      "Reusable ginflow-core routing and Execution Package primitives",
      "Optional ginflow-trace logging and one-line installer",
    ],
  },
];

export function getProject(id: string) {
  return PROJECTS.find((p) => p.id === id);
}
