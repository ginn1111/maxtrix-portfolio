"use client";

import type { Project } from "@/data/projects";
import dayjs from "dayjs";
import Image from "next/image";
import MagicBento from "@/components/ui/magic-bento";
import { useEffect, useSyncExternalStore, type CSSProperties } from "react";

interface ProjectArchiveSectionProps {
  projects: Project[];
  // Route prefix for detail links: "/projects" or "/case-studies".
  basePath: string;
}

// Time is read only on the client after hydration (server snapshot is a
// placeholder), so server and client markup match. "--:--:--" has the same
// width as "HH:mm:ss".
const PLACEHOLDER = "--:--:--";
let mountedAt: string | null = null;
const noopSubscribe = () => () => {};
const clientTime = () => (mountedAt ??= dayjs().format("HH:mm:ss"));

function LogClock() {
  const time = useSyncExternalStore(
    noopSubscribe,
    clientTime,
    () => PLACEHOLDER,
  );
  return <span data-log-clock>{time}</span>;
}

// Live MagicBento configuration (gin1111.dev). Colours come from the theme's
// CSS variables; the grid is one column below 768px from the first render.
const BENTO_THEME: CSSProperties = {
  "--mb-surface": "var(--c-bg)",
  "--mb-edge": "var(--c-border)",
  "--mb-line": "var(--c-border)",
  "--mb-ink": "var(--c-text)",
  "--mb-muted": "var(--c-text-muted)",
  "--mb-focus": "var(--c-action)",
} as CSSProperties;

function ProjectCardContent({ project }: { project: Project }) {
  return (
    <div className="flex h-full min-w-0 flex-col p-6 font-mono">
      <div className="mb-2 text-end text-[10px] text-primary-fixed-dim">
        NODE_ID: <span className="inline-block">{project.id.slice(20)}</span>
      </div>

      <div className="mb-6 h-40 w-full flex-none overflow-hidden border border-outline-variant bg-surface-container-low">
        {project.previewImage ? (
          <Image
            src={project.previewImage}
            alt={`${project.title} preview`}
            width={1672}
            height={941}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            data-preview-placeholder
            className="h-full w-full bg-[radial-gradient(var(--accent-faint)_1px,transparent_1px)] [background-size:18px_18px]"
          />
        )}
      </div>

      <h3 className="font-heading text-headline-md text-primary-fixed-dim uppercase mb-2">
        {project.title}
      </h3>
      <div className="text-[10px] text-primary-fixed-dim mb-2">
        [{project.company}]
        <span
          className={`ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 text-[8px] uppercase ${
            project.isPublic
              ? "border border-[var(--public-border)] bg-[var(--public-bg)] text-[var(--public-fg)]"
              : "border border-[var(--internal-border)] bg-[var(--internal-bg)] text-[var(--internal-fg)]"
          }`}
        >
          {project.isPublic ? "● PUBLIC" : "◼ INTERNAL"}
        </span>
      </div>
      <div className="text-on-surface-variant text-code-sm">
        SYSTEM_LOG: {project.description}
      </div>
    </div>
  );
}

export function ProjectArchiveSection({
  projects,
  basePath,
}: ProjectArchiveSectionProps) {
  useEffect(() => {
    const loadGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      gsap.to("body", {
        backgroundPositionY: "200px",
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    };

    loadGSAP();
  }, []);

  // Two-column rules: index 0 spans both columns; after it the cards pair up,
  // so a lone last card (odd count left over) spans both too. The grid ignores
  // spans in its one-column mode.
  const lastIsAlone = projects.length > 1 && (projects.length - 1) % 2 === 1;
  const items = projects.map((project, i) => ({
    id: project.id,
    colSpan: i === 0 || (lastIsAlone && i === projects.length - 1) ? 2 : 1,
    href: `${basePath}/${project.id}`,
    content: <ProjectCardContent project={project} />,
  }));

  return (
    <div className="relative w-full">
      {/* DATA_NODES Grid */}
      <div className="container min-w-0 px-5">
        <MagicBento
          items={items}
          columns={2}
          rowHeight={400}
          gap={12}
          radius={0}
          theme="dark"
          glowColor="#1ad6b0"
          enableMagnetism
          enableTilt
          enableSpotlight
          enableBorderGlow
          textAutoHide={false}
          intro={false}
          singleColumnBelow={768}
          style={BENTO_THEME}
        />
      </div>

      {/* Terminal Footer Output */}
      <section className="mt-12 border border-outline-variant p-4 font-mono bg-surface-container-low">
        <div className="flex items-center gap-2 text-primary-fixed-dim">
          <span className="animate-pulse animate-flicker">●</span>
          LIVE_LOG_FEED:
        </div>
        <div className="text-[12px] mt-2 space-y-1 text-on-surface-variant opacity-70">
          <div>
            [ <LogClock /> ] NODE_CONNECTION: ESTABLISHED
          </div>
          <div>
            [ <LogClock /> ] SYS: ALL_SYSTEMS_OPERATIONAL.
            READY_FOR_COMMAND.
          </div>
          <div className="flex items-center">
            <span className="text-primary-fixed-dim mr-2">&gt;</span>
            <span className="blink-block animate-blink-block" />
          </div>
        </div>
      </section>
    </div>
  );
}
