import type { Experience } from "./experiences";
import type { Project } from "./projects";

// Work someone paid Gin to do: a Client (freelance) or an Employer (full-time).
// `company` names the Client or Employer; `experienceId` links the engagement.
export interface CaseStudy extends Project {
  experienceId: Experience["id"];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "0xA1F2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0",
    title: "AIOZ Stream",
    company: "AIOZ Network",
    experienceId: "aioz",
    description:
      "Web3 live-streaming platform with HLS/DASH support, multipart video-upload, video highlight-detection, real-time analytics, and scalable video streaming via Turborepo, Vercel, and Cloudflare.",
    tags: [
      "Next.js",
      "TailwindCSS",
      "Shaka Player",
      "Turborepo",
      "Echo",
      "Pydantic AI",
      "FastAPI",
      "Docker",
    ],
    isPublic: true,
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
    experienceId: "aioz",
    description:
      "Multi-chain Web3 wallet integration built on Keplr infrastructure for blockchain connectivity and transaction management.",
    tags: ["React", "Next.js", "Keplr Wallet", "Web3"],
    isPublic: false,
    features: [
      "Multi-chain wallet integration",
      "Transaction history & balance management",
      "Token swap functionality",
      "Account security settings",
    ],
  },
  {
    id: "0xC3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1",
    title: "AIOZ Global Map",
    company: "AIOZ Network",
    experienceId: "aioz",
    description:
      "Global map monitoring app with interactive geospatial visualization for real-time data monitoring and workflows.",
    tags: ["Next.js", "Mapbox", "REST API"],
    isPublic: false,
    features: [
      "Interactive world map",
      "Geospatial data visualization",
      "Real-time monitoring",
      "Country filtering",
      "Bookmark functionality",
    ],
  },
  {
    id: "0xD4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2",
    title: "6ixgo",
    company: "YRISM",
    experienceId: "yrism",
    description:
      "Social marketplace module enabling users to share classifieds, services, products, restaurants, and jobs.",
    tags: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query"],
    isPublic: true,
    link: "https://6ixgo.com/",
    features: [
      "Post creation with images",
      "Social reactions and comments",
      "Category-based filtering",
      "User profile pages",
      "Search functionality",
    ],
  },
  {
    id: "0xD5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0B1C2D3",
    title: "YRISM VN Marketplace",
    company: "YRISM",
    experienceId: "yrism",
    description:
      "Marketplace platform built from scratch with a responsive UI/UX across devices, SSR, streaming, lazy loading, and SEO optimization.",
    tags: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "RTK Query",
      "TypeScript",
      "Tailwind CSS",
    ],
    isPublic: false,
    features: [
      "Responsive UI/UX across devices",
      "Reusable components for post creation, comments, and reactions",
      "API design with backend engineers",
      "SSR, streaming, lazy loading, and SEO optimization",
    ],
  },
  {
    id: "0xE5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3",
    title: "Payme Dashboard",
    company: "PAYME",
    experienceId: "payme",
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
  },
  {
    id: "0xF6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4",
    title: "Payme Merchant Dashboard",
    company: "PAYME",
    experienceId: "payme",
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
  },
  {
    id: "0xA7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5",
    title: "Payme B2C Sites",
    company: "PAYME",
    experienceId: "payme",
    description:
      "Mini-checkout pages allowing merchants to accept multiple payment methods.",
    tags: ["React", "Next.js", "TypeScript", "Ant Design", "REST API"],
    isPublic: false,
    features: [
      "Multiple payment method support",
      "Checkout form optimization",
      "Payment gateway integration",
      "Transaction confirmation",
      "Receipt generation",
    ],
  },
  {
    id: "0xC9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5B6C7",
    title: "Canalis Club Loyalty App",
    company: "Canalis Club",
    experienceId: "canalis",
    description:
      "Cross-platform news and loyalty app for Canalis Club with point accumulation, discounts, and event notifications, plus a web admin panel.",
    tags: ["React Native", "Firebase", "Google Sign-In", "Apple Sign-In"],
    isPublic: true,
    link: "https://apps.apple.com/vn/app/cnl/id6478867928?l=vi",
    features: [
      "Loyalty point system",
      "Discount redemption",
      "Push notifications",
      "Club location map",
      "Multi-language support",
      "Web admin panel for users, promotions, and notifications",
    ],
  },
];

export function getCaseStudy(id: string) {
  return CASE_STUDIES.find((c) => c.id === id);
}
