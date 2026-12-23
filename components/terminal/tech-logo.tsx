import type { ComponentType } from "react";
import { RiBearSmileLine } from "react-icons/ri";
import {
  SiAntdesign,
  SiClaude,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGo,
  SiGraphql,
  SiNextdotjs,
  SiPydantic,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiRedux,
  SiReduxsaga,
  SiSass,
  SiShadcnui,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
} from "react-icons/si";

type Glyph = ComponentType<{ className?: string }>;

const GLYPHS: Record<string, Glyph> = {
  "AI Agent": SiClaude,
  "Ant Design": SiAntdesign,
  Echo: SiGo,
  FastAPI: SiFastapi,
  Firebase: SiFirebase,
  "Git submodule": SiGit,
  GraphQL: SiGraphql,
  "Next.js": SiNextdotjs,
  "Pydantic AI": SiPydantic,
  React: SiReact,
  "React Native": SiReact,
  "React Query": SiReactquery,
  "React Router DOM": SiReactrouter,
  Redux: SiRedux,
  "Redux Saga": SiReduxsaga,
  "Redux Toolkit": SiRedux,
  "RTK Query": SiRedux,
  SCSS: SiSass,
  "Shadcn UI": SiShadcnui,
  "Tailwind CSS": SiTailwindcss,
  Turborepo: SiTurborepo,
  TypeScript: SiTypescript,
  Zustand: RiBearSmileLine,
};

// No glyph in react-icons: monochrome SVGs in /public/logos, painted via mask
// so they follow `currentColor`. `ratio` is width / height.
const MASKS: Record<string, { src: string; ratio: number }> = {
  "Native Base": { src: "/logos/nativebase.svg", ratio: 1 },
  "Shaka (media player for HLS, DASH)": {
    src: "/logos/shaka-player.svg",
    ratio: 1.84,
  },
};

export function TechLogo({ name }: { name: string }) {
  const Glyph = GLYPHS[name];
  if (Glyph) return <Glyph className="size-5 shrink-0" />;

  const mask = MASKS[name];
  if (!mask) return null;
  return (
    <span
      aria-hidden="true"
      className="block h-5 shrink-0 bg-current"
      style={{
        aspectRatio: mask.ratio,
        mask: `url(${mask.src}) center / contain no-repeat`,
        WebkitMask: `url(${mask.src}) center / contain no-repeat`,
      }}
    />
  );
}
