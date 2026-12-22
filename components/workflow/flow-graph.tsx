"use client";

import "@xyflow/react/dist/style.css";
import "./flow-theme.css";
import {
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { useSyncExternalStore } from "react";

type NodeData = {
  id: string;
  label: string;
  detail: string;
  lit: boolean;
};

const SIDES = [
  ["t", Position.Top],
  ["b", Position.Bottom],
  ["l", Position.Left],
  ["r", Position.Right],
] as const;

function StepNode({ data }: NodeProps<Node<NodeData>>) {
  return (
    <div
      className="wf-node font-mono"
      data-node={data.id}
      data-lit={data.lit ? "true" : "false"}
    >
      {SIDES.map(([k, pos]) => (
        <span key={k}>
          <Handle id={`s-${k}`} type="source" position={pos} />
          <Handle id={`t-${k}`} type="target" position={pos} />
        </span>
      ))}
      <b>{data.label}</b>
      {data.detail}
    </div>
  );
}

const NODE_TYPES = { step: StepNode };

const query = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

export type FlowSpec = {
  testId: string;
  label: string;
  nodes: {
    id: string;
    label: string;
    detail: string;
    x: number;
    y: number;
    w: number;
    lit: boolean;
  }[];
  edges: {
    from: string;
    to: string;
    fromSide: string;
    toSide: string;
    lit?: boolean;
    rejected?: boolean;
  }[];
  height: number;
};

export default function FlowGraph({ spec }: { spec: FlowSpec }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  const nodes: Node<NodeData>[] = spec.nodes.map((n) => ({
    id: n.id,
    type: "step",
    position: { x: n.x, y: n.y },
    width: n.w,
    data: { id: n.id, label: n.label, detail: n.detail, lit: n.lit },
  }));
  const edges: Edge[] = spec.edges.map((e) => ({
    id: `${e.from}-${e.to}`,
    source: e.from,
    target: e.to,
    sourceHandle: `s-${e.fromSide}`,
    targetHandle: `t-${e.toSide}`,
    type: "smoothstep",
    animated: !reduced && !!e.lit,
    className: e.rejected ? "rejected" : e.lit ? "lit" : undefined,
    markerEnd: { type: "arrowclosed" as never },
    label: e.rejected ? "rejected" : undefined,
    labelStyle: { fill: "#ffb000", fontSize: 10 },
    labelBgStyle: { fill: "#131313" },
  }));

  return (
    <div
      role="img"
      aria-label={spec.label}
      data-testid={spec.testId}
      style={{ height: spec.height }}
      className="w-full border border-outline-variant bg-surface"
    >
      <ReactFlow
        className="wf-flow"
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.08, duration: 0 }}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        deleteKeyCode={null}
        selectionKeyCode={null}
        multiSelectionKeyCode={null}
        panActivationKeyCode={null}
        zoomActivationKeyCode={null}
        disableKeyboardA11y
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnDoubleClick={false}
        zoomOnPinch
        preventScrolling={false}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      />
    </div>
  );
}
