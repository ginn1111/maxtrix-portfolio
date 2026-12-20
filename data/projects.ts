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
];

export function getProject(id: string) {
  return PROJECTS.find((p) => p.id === id);
}
