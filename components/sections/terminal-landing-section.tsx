"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { TerminalSlot } from "@/components/terminal/ask-terminal";

export function TerminalLandingSection() {
  const nodesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      nodesRef.current.forEach((node) => {
        if (node) {
          gsap.fromTo(
            node,
            { opacity: 0, y: 30 },
            {
              duration: 0.8,
              opacity: 1,
              y: 0,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: node,
                start: "top 95%",
                toggleActions: "play none none none",
              },
            },
          );
        }
      });
    };

    loadGSAP();
  }, []);

  return (
    <div className="my-auto px-5">
      {/* Hero Terminal Section */}
      <div className="max-w-4xl w-full relative mb-12">
        <div className="absolute -top-12 -left-12 w-32 h-32 border border-outline-variant/30 hidden lg:block" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 border border-outline-variant/30 hidden lg:block" />

        {/* The layout's ask-terminal positions itself over this slot. */}
        <TerminalSlot className="h-[min(640px,78vh)]" />
      </div>

      {/* Bento Grid Elements */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div
          ref={(el) => {
            if (el !== null) {
              nodesRef.current[0] = el;
            }
          }}
          className="border border-outline-variant p-4 bg-background/60"
        >
          <Link
            href="/case-studies"
            className="block font-mono text-label-sm text-primary-fixed-dim mb-1 hover:text-primary"
          >
            [ CASE_STUDIES ] →
          </Link>
          <p className="font-mono text-on-surface-variant">AI_AGENTS_DAILY</p>
        </div>
        <div
          ref={(el) => {
            if (el !== null) {
              nodesRef.current[1] = el;
            }
          }}
          className="border border-outline-variant p-4 bg-background/60"
        >
          <Link
            href="/hub"
            className="block font-mono text-label-sm text-primary-fixed-dim mb-1 hover:text-primary"
          >
            [ HUB ] →
          </Link>
          <p className="font-mono text-on-surface-variant">POSTS_AND_DISPATCHES</p>
        </div>
        <div
          ref={(el) => {
            if (el !== null) {
              nodesRef.current[2] = el;
            }
          }}
          className="border border-outline-variant p-4 bg-background/60 flex items-center justify-between"
        >
          <Link
            href="/testimonials"
            className="font-mono text-label-sm text-primary-fixed-dim hover:text-primary"
          >
            [ TESTIMONIALS ] →
          </Link>
          <svg
            className="size-5 text-primary-fixed-dim"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M7 11V7a5 5 0 0 1 10 0v4h-2V7a3 3 0 0 0-6 0v4zM5 11h14v9H5z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
