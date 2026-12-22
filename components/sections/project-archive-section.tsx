"use client";

import type { Project } from "@/data/projects";
import dayjs from "dayjs";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";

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

export function ProjectArchiveSection({
  projects,
  basePath,
}: ProjectArchiveSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      cardsRef.current.forEach((card) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            },
          );
        }
      });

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

  return (
    <div className="relative w-full">
      {/* DATA_NODES Grid */}
      <div
        ref={gridRef}
        className="grid min-w-0 grid-cols-1 gap-3 container px-5 lg:grid-cols-2"
      >
        {projects.map((project, index) => (
          <Link
            href={`${basePath}/${project.id}`}
            key={project.id}
            ref={(el) => {
              if (el !== null) {
                cardsRef.current[index] = el;
              }
            }}
            className="card-node group/project relative block min-w-0 cursor-pointer border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-primary hover:bg-surface-container-low"
          >
            <div className="crosshair crosshair-tl" />
            <div className="crosshair crosshair-br" />

            <div className="scanline-effect group-hover/project:animate-page-scan-specs" />
            <div className="absolute top-0 right-4 p-2 text-[10px] text-end text-primary-fixed-dim font-mono">
              NODE_ID:{" "}
              <span className="inline-block">{project.id.slice(20)}</span>
            </div>

            {/* Placeholder image area */}
            <div className="mb-6 h-40 w-full overflow-hidden border border-outline-variant bg-surface-container-low">
              <div className="h-full w-full bg-[radial-gradient(var(--accent-faint)_1px,transparent_1px)] [background-size:18px_18px]" />
            </div>

            <h3 className="font-heading text-headline-md text-primary-fixed-dim uppercase mb-2">
              {project.title}
            </h3>
            <div className="text-[10px] font-mono text-primary-fixed-dim mb-2">
              [{project.company}]
              <span
                className={`ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 text-[8px] font-mono uppercase ${
                  project.isPublic
                    ? "border border-[var(--public-border)] bg-[var(--public-bg)] text-[var(--public-fg)]"
                    : "border border-[var(--internal-border)] bg-[var(--internal-bg)] text-[var(--internal-fg)]"
                }`}
              >
                {project.isPublic ? "● PUBLIC" : "◼ INTERNAL"}
              </span>
            </div>
            <div className="text-on-surface-variant text-code-sm mb-4">
              SYSTEM_LOG: {project.description}
            </div>
          </Link>
        ))}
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
