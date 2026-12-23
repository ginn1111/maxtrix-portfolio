"use client";

import dynamic from "next/dynamic";
import {
  BOUNDARY,
  HARNESS_STEPS,
  type Layer,
  type Phase,
} from "@/data/workflow";
import type { FlowSpec } from "./flow-graph";

// React Flow loads only with this chunk, never on routes that skip it.
const FlowGraph = dynamic(() => import("./flow-graph"), {
  ssr: false,
  loading: () => (
    <div
      className="h-72 border border-outline-variant bg-surface"
      aria-hidden
    />
  ),
});

function flatten(layers: Layer[]): Layer[] {
  return layers.flatMap((l) => [l, ...flatten(l.children ?? [])]);
}

const HARNESS_POS: Record<string, [number, number]> = {
  discovery: [0, 0],
  shaping: [190, 0],
  execution: [380, 0],
  gate: [380, 120],
  decision: [190, 120],
  merge: [0, 120],
};

export function HarnessGraph({ phase }: { phase: Phase }) {
  const lit = (id: string) =>
    HARNESS_STEPS.find((s) => s.id === id)!.active.includes(phase.id);
  const spec: FlowSpec = {
    testId: "harness-graph",
    label: `Gin harness graph. Lit: ${HARNESS_STEPS.filter((s) => lit(s.id))
      .map((s) => s.label)
      .join(", ")} (selected phase ${phase.label}).`,
    height: 260,
    nodes: HARNESS_STEPS.map((s) => ({
      id: s.id,
      label: s.label,
      detail: s.detail,
      x: HARNESS_POS[s.id][0],
      y: HARNESS_POS[s.id][1],
      w: 160,
      lit: lit(s.id),
    })),
    edges: [
      { from: "discovery", to: "shaping", fromSide: "r", toSide: "l" },
      { from: "shaping", to: "execution", fromSide: "r", toSide: "l" },
      { from: "execution", to: "gate", fromSide: "b", toSide: "t" },
      { from: "gate", to: "decision", fromSide: "l", toSide: "r" },
      { from: "decision", to: "merge", fromSide: "l", toSide: "r" },
      {
        from: "gate",
        to: "execution",
        fromSide: "r",
        toSide: "r",
        rejected: true,
      },
    ].map((e) => ({
      ...e,
      lit: lit(e.from) && lit(e.to),
    })),
  };
  return <FlowGraph spec={spec} />;
}

const BOUNDARY_POS: Record<string, [number, number, number]> = {
  human: [0, 0, 200],
  context: [260, 0, 240],
  workspace: [130, 110, 200],
  target: [390, 110, 150],
  orchestration: [90, 220, 280],
  harness: [0, 350, 220],
  workers: [260, 350, 220],
};

const BOUNDARY_EDGES: [string, string, string, string][] = [
  ["human", "workspace", "b", "t"],
  ["context", "workspace", "b", "t"],
  ["workspace", "orchestration", "b", "t"],
  ["workspace", "target", "r", "l"],
  ["orchestration", "harness", "b", "t"],
  ["orchestration", "workers", "b", "t"],
];

export function BoundaryGraph({ phase }: { phase: Phase }) {
  const layers = flatten(BOUNDARY);
  const lit = (id: string) =>
    layers.find((l) => l.id === id)!.active.includes(phase.id);
  const spec: FlowSpec = {
    testId: "boundary-graph",
    label: `System boundary graph. Lit during ${phase.label}: ${layers
      .filter((l) => lit(l.id))
      .map((l) => l.label)
      .join(", ")}.`,
    height: 440,
    nodes: layers.map((l) => ({
      id: l.id,
      label: l.label,
      detail: l.detail,
      x: BOUNDARY_POS[l.id][0],
      y: BOUNDARY_POS[l.id][1],
      w: BOUNDARY_POS[l.id][2],
      lit: lit(l.id),
    })),
    edges: BOUNDARY_EDGES.map(([from, to, fromSide, toSide]) => ({
      from,
      to,
      fromSide,
      toSide,
      lit: lit(from) && lit(to),
    })),
  };
  return <FlowGraph spec={spec} />;
}
