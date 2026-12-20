"use client";

import { useEffect, useRef } from "react";
import { TerminalButton } from "@/components/terminal/terminal-button";
import Link from "next/link";
import { DigitalFlicker } from "../ui/glitch-text";
import { CASE_STUDIES } from "@/data/case-studies";
import { PROJECTS } from "@/data/projects";

export function TerminalLandingSection() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroBodyRef = useRef<HTMLParagraphElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      if (terminalRef.current) {
        gsap.fromTo(
          terminalRef.current,
          {
            opacity: 0,
            y: 50,
            scale: 0.95,
            filter: "brightness(0.5) blur(10px)",
          },
          {
            duration: 1.2,
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "brightness(1) blur(0px)",
            ease: "power4.out",
            scrollTrigger: {
              trigger: terminalRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      if (heroTitleRef.current) {
        gsap.fromTo(
          heroTitleRef.current,
          { opacity: 0, x: -20 },
          {
            duration: 0.8,
            opacity: 1,
            x: 0,
            delay: 0.5,
            ease: "steps(12)",
          },
        );
      }

      if (heroBodyRef.current) {
        gsap.fromTo(
          heroBodyRef.current,
          { opacity: 0, y: 10 },
          { duration: 1, opacity: 1, y: 0, delay: 0.3, ease: "power2.out" },
        );
      }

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

        <div
          ref={terminalRef}
          className="relative bg-background border border-primary-fixed-dim glow-md p-8 md:p-12 z-10"
        >
          <div className="flex justify-between items-center mb-8 border-b border-outline-variant pb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-50" />
              <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-30" />
              <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-10" />
            </div>
            <p className="font-mono text-primary-fixed-dim tracking-widest text-[10px]">
              STATUS: OPEN_FOR_FREELANCE // MODE: AI_ASSISTED
            </p>
          </div>

          <div className="space-y-6">
            <h1
              ref={heroTitleRef}
              className="font-heading text-headline-xl text-primary-fixed-dim text-glow uppercase leading-tight animate-flicker"
            >
              <DigitalFlicker>FULLSTACK DEVELOPER.</DigitalFlicker>
              <br />
              <DigitalFlicker>
                <span className="text-primary-container">AVAILABLE FOR HIRE.</span>
              </DigitalFlicker>
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p
                  ref={heroBodyRef}
                  className="text-body-lg font-body text-on-surface-variant leading-relaxed"
                >
                  I&apos;m Gin. I design and ship web and mobile products end to
                  end, from Web3 streaming to fintech dashboards, and AI agents
                  are part of how I work every day. Review the case studies,
                  then request a call.
                </p>
                <div className="space-y-1 font-mono text-on-surface-variant opacity-80 mt-8">
                  <p>STACK............REACT/NEXTJS/RN</p>
                  <p>LANGUAGES........TS/JS/GO/PYTHON</p>
                  <p>WORKFLOW.........[ AI_AGENTS ]</p>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4">
                <Link
                  href="/contact"
                  className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <TerminalButton
                    className="group w-full text-headline-md gap-0 h-min py-3"
                    variant="ghost"
                  >
                    COMMAND: REQUEST_CALL
                    <div className="absolute bottom-0 left-0 h-1 bg-primary-container w-0 group-hover:w-full transition-all duration-300" />
                  </TerminalButton>
                </Link>
                <Link
                  href="/case-studies"
                  className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <TerminalButton
                    className="group w-full text-headline-md gap-0 h-min py-3"
                    variant="ghost"
                  >
                    COMMAND: CASE_STUDIES
                    <div className="absolute bottom-0 left-0 h-1 bg-primary-container w-0 group-hover:w-full transition-all duration-300" />
                  </TerminalButton>
                </Link>
                <div className="p-4 border border-outline-variant bg-surface-container-lowest">
                  <p className="font-mono text-label-sm text-on-surface-variant mb-2">
                    [ SYSTEM_INDEX ]
                  </p>
                  <ul className="font-mono text-primary-fixed-dim space-y-1">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-primary-fixed-dim" />{" "}
                      CASE_STUDIES: {CASE_STUDIES.length.toString().padStart(2, "0")}
                    </li>
                    <li className="flex items-center gap-2 text-secondary-container">
                      <DigitalFlicker>
                        <span className="w-1 h-1 bg-secondary-container" />{" "}
                        FREELANCE_SLOT: OPEN
                      </DigitalFlicker>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-primary-fixed-dim" />{" "}
                      PROJECTS: {PROJECTS.length.toString().padStart(2, "0")}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-end">
            <span className="font-mono text-label-sm text-on-surface-variant opacity-40">
              GIN // PHAM VAN THUAN
            </span>
          </div>
        </div>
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
            href="/workflow"
            className="block font-mono text-label-sm text-primary-fixed-dim mb-1 hover:text-primary"
          >
            [ WORKFLOW ] →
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
