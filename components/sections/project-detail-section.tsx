"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Separator } from "@base-ui/react/separator";
import type { Project } from "@/data/projects";
import { Badge } from "../ui/badge";
import MagicBento, { type MagicBentoItem } from "../ui/magic-bento";
import dayjs from "dayjs";
import Image from "next/image";

// Live MagicBento configuration (gin1111.dev). Colours come from the theme's
// CSS variables; the grid is one column below 768px from the first render.
const BENTO_THEME: CSSProperties = {
  "--mb-surface": "var(--c-bg)",
  "--mb-edge": "var(--c-border)",
  "--mb-line": "var(--c-border)",
  "--mb-ink": "var(--c-text)",
  "--mb-muted": "var(--c-text-muted)",
  "--mb-focus": "var(--c-action)",
  "--mb-pad": "10px",
} as CSSProperties;

const bentoProps = {
  radius: 0,
  gap: 8,
  theme: "dark",
  glowColor: "#1ad6b0",
  enableMagnetism: true,
  enableTilt: true,
  enableSpotlight: true,
  enableBorderGlow: true,
  textAutoHide: false,
  singleColumnBelow: 768,
  style: BENTO_THEME,
} as const;

const pad2 = (n: number) => n.toString().padStart(2, "0");

function Crosshairs() {
  return (
    <>
      <div className="crosshair crosshair-tl" />
      <div className="crosshair crosshair-br" />
    </>
  );
}

function Panel({
  id,
  title,
  count,
  label,
  children,
}: {
  id: string;
  title: string;
  count: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="mb-5 border border-outline-variant bg-surface-container-low"
      aria-labelledby={id}
    >
      <header className="flex items-center justify-between border-b border-outline-variant px-3 py-2">
        <h2
          id={id}
          className="font-heading text-base tracking-widest text-on-surface m-0"
        >
          {title}
        </h2>
        <span
          className="font-mono text-xs text-on-surface-variant tabular-nums"
          aria-label={`${count} ${label}`}
        >
          [{pad2(count)}]
        </span>
      </header>
      <div className="p-2">{children}</div>
    </section>
  );
}

function projectLinks(project: Project) {
  const links: { label: string; href: string }[] = [];
  if (project.isPublic && project.link)
    links.push({ label: "LIVE_DEMO", href: project.link });
  if (project.githubLink)
    links.push({ label: "GITHUB", href: project.githubLink });
  return links;
}

function linkItems(links: { label: string; href: string }[]): MagicBentoItem[] {
  if (links.length === 0) {
    return [
      {
        id: "denied",
        content: (
          <div className="relative flex size-full flex-col items-center justify-center gap-2">
            <div className="text-primary-fixed-dim font-mono text-code-sm">
              ACCESS_DENIED
            </div>
            <div className="text-[10px] font-mono text-primary-fixed-dim/70">
              INTERNAL_PROJECT // AUTHORIZATION_REQUIRED
            </div>
          </div>
        ),
      },
    ];
  }

  return links.map(({ label, href }) => ({
    id: label,
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    content: (
      <div className="relative size-full">
        <Crosshairs />
        <span className="mb-1 inline-block bg-primary-fixed-dim px-2 py-0.5 font-mono text-[10px] text-background">
          {label}
        </span>
        <div className="flex items-center gap-2 font-mono text-code-sm text-on-surface-variant">
          <span className="min-w-0 flex-1 truncate">{href}</span>
          <ArrowUpRight
            size={16}
            className="shrink-0 text-primary-fixed-dim"
            aria-hidden="true"
          />
        </div>
      </div>
    ),
  }));
}

interface ProjectDetailSectionProps {
  project: Project;
  back: { href: string; label: string };
}

export function ProjectDetailSection({
  project,
  back,
}: ProjectDetailSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const links = projectLinks(project);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsap = (await import("gsap")).default;

      if (sectionRef.current) {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
        );
      }
    };

    loadGSAP();
  }, []);

  return (
    <div className="relative w-full px-5" ref={sectionRef}>
      <div className="max-w-container-max mx-auto w-full">
        {/* Back Button */}
        <Link
          href={back.href}
          className="inline-flex items-center gap-2 text-primary-fixed-dim hover:text-primary transition-colors font-mono mb-4 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          {back.label}
        </Link>

        {/* Project ID Header */}
        <div>
          <div className="text-[10px] text-primary-fixed-dim font-mono mb-2">
            PROJECT_ID: {project.id}
          </div>
          <h1 className="font-heading text-headline-xl text-primary-fixed-dim uppercase tracking-tighter animate-flicker">
            {project.title}
          </h1>
        </div>

        <Separator className="border border-primary-fixed-dim -mx-5 my-5!" />

        {/* Project Visual Placeholder */}
        <div className="relative mb-8 h-64 w-full overflow-hidden border border-outline-variant bg-surface-container-low crt-fallback crt-flicker">
          {project.previewImage ? (
            <Image
              src={project.previewImage}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="text-primary-fixed-dim font-heading text-display-md uppercase tracking-widest crt-color-aberration opacity-40">
                VISUAL_OUTPUT
              </div>
            </div>
          )}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary-fixed-dim opacity-50 z-10" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary-fixed-dim opacity-50 z-10" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary-fixed-dim opacity-50 z-10" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary-fixed-dim opacity-50 z-10" />
        </div>

        {/* Description / SYSTEM_LOG */}
        <section className="mb-8 border border-outline-variant p-6 bg-surface-container-low">
          <div className="flex items-center gap-2 text-primary-fixed-dim font-mono text-label-md mb-4">
            <span className="animate-pulse">●</span>
            SYSTEM_LOG:
          </div>
          <p className="text-on-surface-variant font-mono text-body-md">
            {project.description}
          </p>
        </section>

        {/* TECH_STACK */}
        <section className="mb-8">
          <div className="text-label-md font-mono text-primary-fixed-dim mb-4">
            TECH_STACKS:
          </div>
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <Badge variant="tech" key={tag}>
                {tag}
              </Badge>
            ))}
          </div>
        </section>

        {/* MODULES */}
        <Panel
          id="project-modules-heading"
          title="MODULES:"
          count={project.features.length}
          label="modules"
        >
          <MagicBento
            {...bentoProps}
            columns={2}
            rowHeight={84}
            items={project.features.map((feature, index) => ({
              id: index,
              content: (
                <div className="relative size-full">
                  <Crosshairs />
                  <span className="mb-1 inline-block bg-primary-fixed-dim px-2 py-0.5 font-mono text-[10px] text-background tabular-nums">
                    MOD_{pad2(index + 1)}
                  </span>
                  <p className="font-mono text-[11px] text-on-surface-variant leading-snug">
                    {feature}
                  </p>
                </div>
              ),
            }))}
          />
        </Panel>

        {/* LINKS */}
        <Panel
          id="project-links-heading"
          title="LINKS:"
          count={links.length}
          label="links"
        >
          <MagicBento
            {...bentoProps}
            columns={1}
            rowHeight={60}
            items={linkItems(links)}
          />
        </Panel>

        {/* Footer Output */}
        <section className="mt-12 border border-outline-variant p-4 font-mono bg-surface-container-low">
          <div className="flex items-center gap-2 text-primary-fixed-dim">
            <span className="animate-pulse animate-flicker">●</span>
            NODE_LOG:
          </div>
          <div className="text-[12px] mt-2 space-y-1 text-on-surface-variant opacity-70">
            <div>
              [ {dayjs().format("HH:mm:ss")} ] NODE_{project.id}:
              DISPLAYING_PROJECT_DETAILS
            </div>
            <div>
              [ {dayjs().format("HH:mm:ss")} ] SYS: DATA_STREAM_COMPLETE.
              READY_FOR_INPUT.
            </div>
            <div className="flex items-center">
              <span className="text-primary-fixed-dim mr-2">&gt;</span>
              <span className="blink-block animate-blink-block" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
