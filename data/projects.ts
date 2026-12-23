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

// Paid engagements (Clients and Employers) and Gin's own initiatives, as on gin1111.dev.
export const PROJECTS: Project[] = [
] = [
  {
    id: "0xA1F2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0",
    title: "AIOZ Stream",
    company: "AIOZ Network",
    description:
      "Web3 live-streaming platform with HLS/DASH support, multipart video-upload, video highlight-detection, real-time analytics, and scalable video streaming via Turborepo, Vercel, and Cloudflare.",
    tags: [
      "Next.js",
      "TailwindCSS",
      "Storybook",
      "Shaka Player",
      "Turborepo",
      "Echo",
      "Pydantic AI",
      "FastAPI",
      "Docker",
    ],
    isPublic: true,
    previewImage: "/images/aiozstream_preview.png",
    link: "https://aiozstream.network/",
    features: [
      "Organizing the git submodules and monorepo packages",
      "Implement HLS VOD/streaming with Shaka Player",
      "Maintain and custom Shaka Player opensource",
      "Configuration to deploy on Vercel and Cloudflare",
      "Built the multipart video-upload and editor service",
      "Built the AI agent video highlight-detection service",
    ],
  },
  {
    id: "0xB2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0",
    title: "AIOZ Wallet",
    company: "AIOZ Network",
    description:
      "Multi-chain Web3 wallet integration built on Keplr infrastructure for blockchain connectivity and transaction management.",
    tags: ["React", "Extension", "Next.js", "Keplr Wallet", "Ethereum", "Cosmos"],
    isPublic: false,
    features: [
      "Maintain and implement wallet creation and validation",
      "Maintain and implement Ethereum and Cosmos send transfer, bridge transfer and IBC transfer",
      "Code review",
    ],
  },
  {
    id: "0xC3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1",
    title: "AIOZ Global Map",
    company: "AIOZ Network",
    description:
      "Global map monitoring app with interactive geospatial visualization for real-time data monitoring and workflows.",
    tags: ["Next.js", "TailwindCSS", "Maplibre", "Performance"],
    isPublic: false,
    features: [
      "Organizing the folder structure, architecture app layers",
      "Built UI/UX pattern, app's color schema design system",
      "Proposed and built widgets pattern layout, widgets and template management",
      "Built the harness layers, agent skills to boots the productivity",
      "Enhance performance, make the app responsive even though load and process huge data",
      "Built the weather template with many widgets",
      "Built the finance template with many widgets",
      "Built the cyber-security template with many widgets",
      "Code review",
    ],
  },
  {
    id: "0xD4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2",
    title: "6ixgo",
    company: "YRISM VN",
    description:
      "Social marketplace module enabling users to share classifieds, services, products, restaurants, and jobs.",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Ant Design",
      "Redux Toolkit",
      "RTK Query",
      "Multilingual",
      "Multi-Regional",
    ],
    isPublic: true,
    previewImage: "/images/6ixgo_preview.png",
    link: "https://6ixgo.com/",
    features: [
      "Implement social features module with multiple types (Linkedin-like, facebook-like, foody-like)",
      "Built the multilingual system with multi-region (VIE, KOR, ENG, MSA) x (VNM, KOR, MYS)",
      "PDF-generate for file-upload (word, excel and ppt format) with google-drive trick (but it be fixed now)",
      "Proposal and implement mobile-heavily responsive",
      "Implement and monitoring SEO using google analytics",
      "Measure and enhance the lighthouse metrics",
    ],
  },
  {
    id: "0xE5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3",
    title: "Payme Dashboard",
    company: "PAYME",
    description:
      "Internal management dashboard for merchant management, fee configuration, payment methods, and KYC processing.",
    tags: ["React", "Next.js", "TypeScript", "Ant Design", "GraphQL"],
    isPublic: false,
    features: [
      "Merchant management",
      "Fee configuration",
      "Payment method setup",
      "KYC workflow processing",
      "Transaction monitoring",
    ],
    previewImage: "/images/payment_preview.png",
  },
  {
    id: "0xF6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4",
    title: "Payme Merchant Dashboard",
    company: "PAYME",
    description:
      "Merchant-facing dashboard for managing payin, payout, and B2C settings.",
    tags: ["React", "Next.js", "TypeScript", "Ant Design", "GraphQL"],
    isPublic: false,
    features: [
      "Payin management",
      "Payout processing",
      "B2C settings configuration",
      "Payment analytics",
      "Settlement reports",
    ],
    previewImage: "/images/payment_preview.png",
  },
  {
    id: "0xA7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5",
    title: "Payme B2C Sites",
    company: "PAYME",
    description:
      "Mini-checkout pages allowing merchants to accept multiple payment methods.",
    tags: ["React", "Next.js", "TypeScript", "Ant Design", "REST API"],
    isPublic: false,
    previewImage: "/images/payment_preview.png",
    features: [
      "Multiple payment method support",
      "Checkout form optimization",
      "Payment gateway integration",
      "Transaction confirmation",
      "Receipt generation",
    ],
  },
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
