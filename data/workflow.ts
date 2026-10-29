export type Phase = {
  id: string;
  label: string;
  owner: string;
  summary: string;
  steps: string[];
  skills: string[];
  artifacts: string[];
  gate: string;
};

export const PHASES: Phase[] = [
  {
    id: "discovery",
    label: "Discovery",
    owner: "human + agent",
    summary:
      "Frame the problem, boundaries and vocabulary before any code exists.",
    steps: [
      "Interview the plan until open questions close",
      "Record vocabulary and constraints",
      "Write the approved Shaping handoff",
    ],
    skills: ["ginflow", "grill-with-docs"],
    artifacts: ["docs/plans/2026-10-29-workflow-page-design.md"],
    gate: "gin approves Shaping handoff",
  },
  {
    id: "shaping",
    label: "Shaping",
    owner: "agent drafts, human approves",
    summary: "Turn the handoff into a spec, a plan and blocked Kanban cards.",
    steps: [
      "Draft spec with observable acceptance",
      "Draft plan with ordered steps",
      "Create cards blocked, then unblock after review",
    ],
    skills: ["to-spec", "to-tickets"],
    artifacts: ["docs/specs/WF-1.md", "docs/plans/WF-1.md"],
    gate: "gin approves Execution Package; cards unblocked",
  },
  {
    id: "execution",
    label: "Execution",
    owner: "Hermes Kanban workers",
    summary:
      "One Hermes worker per card, in an isolated worktree, inside card scope.",
    steps: [
      "Read card, spec, plan and local rules",
      "Implement the smallest correct diff",
      "Run lint and build; attach evidence to the card",
    ],
    skills: ["ginflow", "implement", "verification-before-completion"],
    artifacts: ["AGENTS.md", "DESIGN.md"],
    gate: "ginflow-gate rejects missing evidence or drift",
  },
  {
    id: "decision",
    label: "Decision",
    owner: "human",
    summary: "Read-only human review of integrated work before any merge.",
    steps: [
      "Review integrated diff and evidence",
      "Mark approved_for_mr or send back",
      "Merge by hand",
    ],
    skills: ["ginflow", "code-review"],
    artifacts: ["docs/specs/WF-1.md"],
    gate: "approved_for_mr; gin merges, agents never push",
  },
];

// Captured 2026-10-29 with `HERMES_KANBAN_BOARD=matrix-port hermes kanban list`.
export const BOARD_SNAPSHOT = {
  command: "hermes kanban list",
  board: "matrix-port",
  capturedAt: "2026-10-29",
  lines: [
    "✓ t_8db1fc2b  done      ginb  PROJ-1 — Add project-origin filter",
    "✓ t_89f48622  done      ginb  HUB-1A — Ship unified Latest Hub",
    "✓ t_caec64b5  done      ginb  HUB-1B — Add shareable Hub filters and Archive",
    "✓ t_e4e3691f  done      ginb  HUB-1C — Canonicalize legacy Hub and Log links",
    "● t_8552c23b  running   ginb  WF-1 — Ship /workflow route with hero and phase track",
    "◻ t_ade2e64c  todo      ginb  WF-2 — Ownership figure and system boundary linked to selected phase",
    "◻ t_f4d0a613  todo      ginb  WF-3 — Hard limits, motion, and responsive finish",
  ],
};

// Per-phase duty, same order as PHASES. "—" = not owned in that phase.
export const OWNERSHIP = {
  human: ["frame", "approve", "—", "merge"],
  agent: ["research", "draft", "build", "—"],
};

export type Layer = {
  id: string;
  label: string;
  detail: string;
  active: string[]; // Phase ids where this layer is in play
  children?: Layer[];
};

const ALL = ["discovery", "shaping", "execution", "decision"];

// Nesting mirrors real containment (docs/specs/WF-2.md B3).
export const BOUNDARY: Layer[] = [
  {
    id: "human",
    label: "HUMAN",
    detail: "gin",
    active: ["discovery", "shaping", "decision"],
  },
  {
    id: "workspace",
    label: "WORKSPACE",
    detail: "herdr",
    active: ALL,
    children: [
      {
        id: "orchestration",
        label: "ORCHESTRATION",
        detail:
          "Hermes Agent · profiles gintary, ginb · Kanban · cron · memory",
        active: ["discovery", "shaping", "execution"],
        children: [
          {
            id: "harness",
            label: "HARNESS",
            detail:
              "gin-harness · ginflow skill, ginflow-gate, routing core, skills",
            active: ["shaping", "execution", "decision"],
          },
          {
            id: "workers",
            label: "WORKERS",
            detail: "Hermes Kanban workers · one per card · isolated worktree",
            active: ["execution"],
          },
        ],
      },
    ],
  },
  {
    id: "context",
    label: "CONTEXT",
    detail: "CodeGraph, drawio MCP, Open Design, Notion, NotebookLM, 9router",
    active: ["discovery", "shaping"],
  },
  {
    id: "target",
    label: "TARGET",
    detail: "repo + GitHub",
    active: ["execution", "decision"],
  },
];

export type Limit = { label: string; rule: string; mechanism: string };

// Each limit names the real mechanism that enforces it.
export const LIMITS: Limit[] = [
  {
    label: "NO PUSH",
    rule: "No git push to remote",
    mechanism:
      "Agent profile forbids remote push; gin merges by hand after approved_for_mr",
  },
  {
    label: "NO SECRETS",
    rule: "No secrets or .env access",
    mechanism: "AGENTS.md forbids editing .env* and credentials",
  },
  {
    label: "EVIDENCE REQUIRED",
    rule: "Completion blocked without fresh verification evidence",
    mechanism:
      "ginflow-gate rejects kanban_complete without evidence or on drift",
  },
  {
    label: "ONE CARD",
    rule: "One active card per workspace",
    mechanism: "Execution cards run in isolated worktrees (wt/<task-id>)",
  },
];
