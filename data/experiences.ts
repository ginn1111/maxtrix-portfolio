export interface Experience {
  id: "aioz" | "yrism" | "payme" | "canalis";
  role: string;
  type: "FULL-TIME" | "CONTRACT";
  period: string;
  startDate: Date;
  endDate: Date;
  // Contract work is listed but left out of years-of-experience.
  includeInYOE?: boolean;
  company: string;
  domain: string;
  description: string;
  tech: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    role: "Full-Stack Developer",
    type: "FULL-TIME",
    period: "10/2025 - Present",
    startDate: new Date("2025-10-01"),
    endDate: new Date(),
    id: "aioz",
    company: "AIOZ Network",
    domain: "Web3, wallet, live streaming, geospatial, AI agent",
    description:
      "Built a Web3 live-streaming platform with Turborepo, Next.js, and Shaka Player, deployed on Vercel and Cloudflare. Integrated the Keplr multi-chain wallet to support blockchain features. Developed a global map-monitoring app with geospatial visualization. Built a multipart video-upload and highlight-detection service. Improved Lighthouse metrics, including reducing TBT by 2 seconds. Collaborated with designers on UI/UX, reviewed PRs, and contributed to technical knowledge-sharing sessions.",
    tech: [
      "AI Agent",
      "Turborepo",
      "Git submodule",
      "Next.js",
      "Shaka (media player for HLS, DASH)",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Echo",
      "Pydantic AI",
      "FastAPI",
    ],
  },
  {
    role: "Frontend Developer",
    type: "FULL-TIME",
    period: "08/2024 - 09/2025",
    startDate: new Date("2024-08-01"),
    endDate: new Date("2025-09-01"),
    id: "yrism",
    company: "YRISM VN COMPANY LIMITED",
    domain: "marketplace, SEO, e-commerce",
    description:
      "Built a marketplace platform from scratch and developed a responsive UI/UX across devices. Collaborated with backend engineers to design APIs, worked with designers to improve usability, and built reusable components for post creation, comments, and reactions. Applied SSR, streaming, lazy loading, and SEO optimization.",
    tech: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "RTK Query",
      "TypeScript",
      "Tailwind CSS",
      "SCSS",
      "Ant Design",
    ],
  },
  {
    role: "Frontend Developer",
    type: "FULL-TIME",
    period: "03/2023 - 07/2024",
    startDate: new Date("2023-03-01"),
    endDate: new Date("2024-07-01"),
    id: "payme",
    company: "PAYME TECHNOLOGY CORPORATION",
    domain: "finance, enterprise",
    description:
      "Developed and maintained web apps for a large-scale financial ecosystem across five projects: three existing and two new. Built complex dynamic forms for user management and data handling. Refactored legacy logic into reusable hooks, proposed a GraphQL type-definition approach that reduced TypeScript redundancy, and collaborated with backend engineers to design effective API structures. Worked in Agile teams using Jira, Git, and CI/CD.",
    tech: [
      "React",
      "Next.js",
      "Redux",
      "Redux Saga",
      "React Query",
      "TypeScript",
      "Tailwind CSS",
      "Ant Design",
      "GraphQL",
    ],
  },
  {
    role: "Freelancer",
    type: "CONTRACT",
    period: "2022 - 2023",
    startDate: new Date("2022-01-01"),
    endDate: new Date("2023-12-31"),
    includeInYOE: false,
    id: "canalis",
    company: "Canalis Club",
    domain: "mobile, loyalty, maps",
    description:
      "Developed a cross-platform news and loyalty app for Canalis Club, enabling customers to earn points, access discounts, and receive event notifications. Implemented Google and Apple social login with a custom authentication flow. Integrated Firebase Cloud Messaging for push notifications. Built a custom map-marker feature to display club locations. Added multilingual support in Vietnamese and English. Built a web-based admin panel to manage users, promotions, and notifications.",
    tech: [
      "React Native",
      "React",
      "React Router DOM",
      "Zustand",
      "Redux",
      "TypeScript",
      "Tailwind CSS",
      "Native Base",
      "Shadcn UI",
      "Firebase",
    ],
  },
];

export function getExperience(id: Experience["id"]): Experience {
  const experience = EXPERIENCES.find((e) => e.id === id);
  if (!experience) throw new Error(`Unknown experience: ${id}`);
  return experience;
}
