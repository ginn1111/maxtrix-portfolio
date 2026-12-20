"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BLOG_POSTS } from "@/data/blog";
import { LOG_POSTS } from "@/data/log";

const HUB_NODES = [
  {
    href: "/hub/log",
    code: "LOG",
    title: "DISPATCHES",
    desc: "Short-form story log. Raw notes from the build, newest first.",
    count: LOG_POSTS.length,
    cta: "[ OPEN_LOG ]",
  },
  {
    href: "/hub/blog",
    code: "BLOG",
    title: "ARCHIVE",
    desc: "Long-form articles. Polished write-ups on process and craft.",
    count: BLOG_POSTS.length,
    cta: "[ OPEN_ARCHIVE ]",
  },
];

export default function HubPage() {
  const cardsRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const context = gsap.context(() => {
        gsap.fromTo(
          cardsRef.current,
          reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24, filter: "blur(2px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: reduceMotion ? 0 : 0.42,
            stagger: reduceMotion ? 0 : 0.1,
            ease: "power3.out",
          },
        );
      });
      cleanup = () => context.revert();
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-container-max px-5 py-8">
      <header className="mb-8 border-b border-outline-variant pb-4">
        <h1 className="font-heading text-headline-lg font-bold uppercase text-primary-fixed-dim animate-flicker">
          HUB.SYS
        </h1>
        <p className="mt-2 font-mono text-code-sm text-on-surface-variant">
          SELECT_CHANNEL... | NODES_DETECTED:{" "}
          {(LOG_POSTS.length + BLOG_POSTS.length).toString().padStart(2, "0")}
        </p>
      </header>

      <section className="grid gap-3 md:grid-cols-2" aria-label="Hub channels">
        {HUB_NODES.map((node, index) => (
          <Link
            key={node.href}
            href={node.href}
            ref={(element) => {
              if (element) cardsRef.current[index] = element;
            }}
            className="group relative block min-w-0 cursor-pointer border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-primary hover:bg-surface-container-low"
          >
            <span className="crosshair crosshair-tl" aria-hidden="true" />
            <span className="crosshair crosshair-br" aria-hidden="true" />
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
              CHANNEL: {node.code} {"//"} NODES:{" "}
              {node.count.toString().padStart(2, "0")}
            </div>
            <h2 className="mt-4 font-heading uppercase text-xl text-primary-fixed-dim">
              {node.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              {node.desc}
            </p>
            <span className="mt-6 block border border-outline-variant p-3 text-center font-mono text-[11px] uppercase text-on-surface-variant transition-colors group-hover:bg-primary-container group-hover:text-on-primary-container">
              {node.cta}
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
