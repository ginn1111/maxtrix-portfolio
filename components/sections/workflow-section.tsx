"use client";

import { BOARD_SNAPSHOT, PHASES } from "@/data/workflow";
import { useRef, useState } from "react";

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
      <section aria-labelledby="wf-title" className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="font-mono text-code-sm text-on-surface-variant mb-4">
            00 / HERO
          </p>
          <h1 id="wf-title" className="text-4xl font-bold leading-tight">
            <span className="text-on-background">How I ship with agents.</span>{" "}
            <span className="text-on-surface-variant">
              I own intent and every gate; Hermes runs the rest.
            </span>
          </h1>
        </div>
        <figure className="bg-background border border-outline-variant p-1">
          <div className="bg-surface border border-outline-variant p-4">
            <figcaption className="font-mono text-code-sm text-on-surface-variant mb-3">
              SNAPSHOT {BOARD_SNAPSHOT.capturedAt} · board{" "}
              {BOARD_SNAPSHOT.board} · $ {BOARD_SNAPSHOT.command}
            </figcaption>
            <pre className="font-mono text-code-sm overflow-x-auto">
              {BOARD_SNAPSHOT.lines.join("\n")}
            </pre>
          </div>
        </figure>
      </section>

      <section aria-labelledby="wf-phases" className="mt-16">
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
            className="p-5 min-h-80 space-y-5"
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
      </section>
    </div>
  );
}
