"use client";

import {
  BOARD_SNAPSHOT,
  BOUNDARY,
  FAQ,
  HARNESS_PANELS,
  HARNESS_STEPS,
  LIMITS,
  OWNERSHIP,
  PHASES,
  type Layer,
} from "@/data/workflow";
import TechText from "@/components/ui/tech-text";
import AnimatedContent from "@/components/ui/animated-content";
import {
  BoundaryGraph,
  HarnessGraph,
} from "@/components/workflow/workflow-graphs";
import { useRef, useState } from "react";

const CELL = 10;
const FADE =
  "[mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)]";
const REVEAL = { distance: 12, duration: 0.4, threshold: 0.1 } as const;

function BoundaryList({
  layers,
  phaseId,
  label,
}: {
  layers: Layer[];
  phaseId: string;
  label?: string;
}) {
  return (
    <ul aria-label={label} className="space-y-2">
      {layers.map((l) => {
        const on = l.active.includes(phaseId);
        return (
          <li
            key={l.id}
            aria-current={on ? "true" : undefined}
            className={`border p-3 break-words ${on ? "border-primary-fixed-dim" : "border-outline-variant"}`}
          >
            <p
              className={`font-mono text-code-sm ${on ? "text-primary-fixed-dim" : "text-on-surface-variant opacity-60"}`}
            >
              {l.label} {l.detail}
            </p>
            {l.children && (
              <div className="mt-2">
                <BoundaryList layers={l.children} phaseId={phaseId} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function WorkflowSection() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const phase = PHASES[selected];

  function onKeyDown(e: React.KeyboardEvent) {
    const n = PHASES.length;
    const next =
      e.key === "ArrowRight"
        ? (selected + 1) % n
        : e.key === "ArrowLeft"
          ? (selected - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="max-w-container-max mx-auto w-full px-5 pb-16">
      <section aria-labelledby="wf-title" className="grid gap-8">
        <div className="min-w-0">
          <p className="font-mono text-code-sm text-on-surface-variant mb-4">
            00 / HERO
          </p>
          <h1 id="wf-title" className="h-24 sm:h-32 lg:h-40 text-on-background">
            <TechText
              text="How I ship with agents."
              fontSize={96}
              fontWeight={700}
              align="left"
              intro="type"
              labels={false}
            />
          </h1>
          <p className="mt-4 text-on-surface-variant">
            I own intent and every gate; Hermes runs the rest.
          </p>
        </div>
        <figure className="min-w-0 bg-background border border-outline-variant p-1">
          <div className="bg-surface border border-outline-variant p-4">
            <figcaption className="font-mono text-code-sm text-on-surface-variant mb-3">
              SNAPSHOT {BOARD_SNAPSHOT.capturedAt} · board{" "}
              {BOARD_SNAPSHOT.board} · $ {BOARD_SNAPSHOT.command}
            </figcaption>
            <ul className="font-mono text-code-sm">
              {BOARD_SNAPSHOT.lines.map((line) => (
                <li
                  key={line}
                  data-testid="board-row"
                  className="whitespace-pre-wrap break-words"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </section>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-phases">
          <div className="grid gap-4 lg:grid-cols-2 mb-6">
            <h2 id="wf-phases" className="text-2xl font-bold">
              Four phases, human gates
            </h2>
            <p className="text-on-surface-variant">
              Each phase ends at a gate a human or a validator owns.
            </p>
          </div>
          <p className="font-mono text-code-sm text-on-surface-variant mb-2">
            01 / PHASE_TRACK
          </p>
          <div className="border border-outline-variant">
            <div
              role="tablist"
              aria-label="Workflow phases"
              className="grid grid-cols-2 md:grid-cols-4 border-b border-outline-variant"
              onKeyDown={onKeyDown}
            >
              {PHASES.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`tab-${p.id}`}
                  role="tab"
                  type="button"
                  aria-selected={i === selected}
                  aria-controls="phase-panel"
                  tabIndex={i === selected ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className={`min-h-11 px-4 py-3 text-left font-mono text-code-sm uppercase border-r border-outline-variant last:border-r-0 ${
                    i === selected
                      ? "bg-primary-container text-on-primary-container"
                      : "text-on-surface-variant hover:text-primary-fixed"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {p.label}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="phase-panel"
              aria-labelledby={`tab-${phase.id}`}
              className="p-5 min-h-80"
            >
              <div
                key={phase.id}
                className="space-y-5 transition-opacity duration-150 starting:opacity-0 motion-reduce:transition-none"
              >
                <p>
                  <span className="font-mono text-code-sm text-on-surface-variant">
                    OWNER: {phase.owner}
                  </span>
                  <br />
                  {phase.summary}
                </p>
                <ol className="list-decimal pl-5 space-y-1">
                  {phase.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="font-mono text-code-sm">
                  <span className="text-on-surface-variant">SKILLS </span>
                  {phase.skills.join(" · ")}
                </p>
                <ul className="font-mono text-code-sm">
                  {phase.artifacts.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="font-mono text-code-sm text-secondary border border-secondary px-3 py-2">
                  GATE · {phase.gate}
                </p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-owner">
          <h2 id="wf-owner" className="text-2xl font-bold mb-2">
            Who owns each phase
          </h2>
          <p className="font-mono text-code-sm text-on-surface-variant mb-2">
            02 / OWNERSHIP
          </p>
          <figure className="border border-outline-variant bg-surface p-4">
            <pre
              aria-hidden="true"
              className={`font-mono text-code-sm overflow-x-auto ${FADE}`}
            >
              {[
                { name: "", cells: PHASES.map((p) => p.label) },
                { name: "human", cells: OWNERSHIP.human },
                { name: "agent", cells: OWNERSHIP.agent },
                {
                  name: "",
                  cells: PHASES.map((_, i) => (i === selected ? "▲" : "")),
                },
              ].map((row, r) => (
                <span key={r} className="block">
                  {row.name.padEnd(7)}
                  {row.cells.map((c, i) => (
                    <span
                      key={i}
                      data-testid={
                        r === 3 && i === selected ? "owner-marker" : undefined
                      }
                      className={
                        i === selected
                          ? "text-primary-fixed-dim"
                          : "text-on-surface-variant"
                      }
                    >
                      {c.padEnd(CELL)}
                    </span>
                  ))}
                </span>
              ))}
            </pre>
            <figcaption className="font-mono text-code-sm text-on-surface-variant mt-3">
              Selected: {phase.label}. Human: {OWNERSHIP.human[selected]}.
              Agent: {OWNERSHIP.agent[selected]}. (— = not owned in this phase.)
            </figcaption>
          </figure>
        </section>
      </AnimatedContent>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-boundary">
          <h2 id="wf-boundary" className="text-2xl font-bold mb-2">
            System boundary
          </h2>
          <p className="font-mono text-code-sm text-on-surface-variant mb-2">
            03 / BOUNDARY · lit = in play during {phase.label}
          </p>
          <BoundaryGraph phase={phase} />
          <div className="sr-only">
            <BoundaryList
              layers={BOUNDARY}
              phaseId={phase.id}
              label="System boundary layers"
            />
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-harness">
          <h2 id="wf-harness" className="text-2xl font-bold mb-2">
            Gin harness
          </h2>
          <p className="font-mono text-code-sm text-on-surface-variant mb-2">
            04 / HARNESS
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0">
              <HarnessGraph phase={phase} />
              <p className="font-mono text-code-sm text-on-surface-variant mt-2">
                lit = selected phase · amber = rejected, back to Execution
              </p>
              <ol aria-label="Harness steps" className="sr-only">
                {HARNESS_STEPS.map((st) => (
                  <li
                    key={st.id}
                    aria-current={
                      st.active.includes(phase.id) ? "true" : undefined
                    }
                  >
                    {st.label} {st.detail}
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0 space-y-5">
              <div>
                <h3 className="font-mono text-code-sm text-on-surface-variant mb-1">
                  WHAT IT IS
                </h3>
                <p>{HARNESS_PANELS.whatItIs}</p>
              </div>
              <div>
                <h3 className="font-mono text-code-sm text-on-surface-variant mb-1">
                  HOW THE WORKFLOW RUNS
                </h3>
                <p>{HARNESS_PANELS.howItRuns}</p>
              </div>
              <div>
                <h3 className="font-mono text-code-sm text-on-surface-variant mb-1">
                  WHAT IT SOLVES
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {HARNESS_PANELS.solves.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-faq">
          <h2 id="wf-faq" className="text-2xl font-bold mb-2">
            Questions people ask
          </h2>
          <p className="font-mono text-code-sm text-on-surface-variant mb-4">
            05 / FAQ
          </p>
          <div className="grid gap-3">
            {FAQ.map((f) => (
              <details
                key={f.question}
                data-testid="faq-item"
                className="group border border-outline-variant p-4"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                  <span>{f.question}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-primary group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-primary hidden group-open:inline"
                  >
                    −
                  </span>
                </summary>
                <p className="mt-3 text-on-surface-variant">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent {...REVEAL} className="mt-16">
        <section aria-labelledby="wf-limits">
          <h2 id="wf-limits" className="text-2xl font-bold mb-2">
            Hard limits
          </h2>
          <p className="font-mono text-code-sm text-on-surface-variant mb-2">
            06 / LIMITS
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {LIMITS.map((l) => (
              <li key={l.label} className="border border-outline-variant p-4">
                <p className="font-mono text-code-sm text-secondary border border-secondary px-2 py-1 inline-block mb-3">
                  {l.label}
                </p>
                <p className="font-bold">{l.rule}</p>
                <p className="font-mono text-code-sm text-on-surface-variant mt-2 break-words">
                  ENFORCED BY · {l.mechanism}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </AnimatedContent>
    </div>
  );
}
