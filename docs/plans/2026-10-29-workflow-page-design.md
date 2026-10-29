---
status: approved
scope: /workflow agentic development routine showcase page
owner: gin
---

# Design — `/workflow` Agentic Workflow Page

## Goal

Show recruiters and clients how gin ships software with agents, and where humans keep control. The page uses one pipeline and one system boundary. There are no case-study galleries and no invented metrics.

## Research basis

- Credibility pages for this audience sit in the top nav at a stable URL (adityagangwani.me "How I work"; davidpaterni.com "AI Operating System").
- Strong pages show what the human owns versus what the AI does, plus the quality gates. Pages that only list tools read as hype.
- Hub holds dated posts. This page is evergreen, so it lives at its own route.

## Placement

- Route: `/workflow`.
- Sidebar item after PROJECTS: `{ href: "/workflow", label: "WORKFLOW", icon: "hub", scrambleText: "AGENT_MESH" }` in `app/shared/sidebar.tsx`.

## Content model

The four Ginflow phases form the backbone:

| Phase | Owner | Gate |
| --- | --- | --- |
| Discovery | human + agent | gin approves Shaping handoff |
| Shaping | agent drafts, human approves | gin approves Execution Package; cards unblocked |
| Execution | Hermes Kanban workers | `ginflow-gate` rejects missing evidence or drift |
| Decision | human | `approved_for_mr`; gin merges, agents never push |

The system boundary uses real containment:

```
HUMAN (gin)
WORKSPACE herdr
  └ ORCHESTRATION Hermes Agent (profiles gintary, ginb · Kanban · cron · memory)
      ├ HARNESS gin-harness (ginflow skill · ginflow-gate · routing core · skills)
      └ WORKERS Hermes Kanban workers (one per card, isolated worktree)
  └ CONTEXT CodeGraph · drawio MCP · Open Design · Notion · NotebookLM · 9router
TARGET repo + GitHub (specs · plans · ADRs · lint + build · gh issues)
```

Hermes Agent is the only worker. External agent CLIs are not listed.

Hard limits: no `git push` to remote; no secrets or `.env` access; completion is blocked without fresh verification evidence; one active card per workspace.

Content rule: every artifact path and card ID must exist in this repo or on the matrix-port board.

## Page sections

No two adjacent sections share a shape. Headers sit off-center: headline left, description right, numbered index line.

| # | Section | Shape |
| --- | --- | --- |
| 0 | Hero: two-tone headline, plus a framed real `hermes kanban list` snapshot from the matrix-port board, labelled as a snapshot | Text + terminal frame |
| 1 | Phase track: 4 tabs + detail panel (steps, skills, artifacts, amber GATE) | Tabbed frame |
| 2 | Ownership: human/agent × phase as a character-cell `<pre>` figure; selected column marked | Character-cell figure |
| 3 | Boundary: nested containment map; layers used by the selected phase lit, others at 60% opacity | Nested boxes |
| 4 | Hard limits: rule left, enforcing mechanism right | Hairline rows |

One `useState<number>` for the selected phase drives sections 1–3.

## Visual system

- matrGINx tokens from `DESIGN.md` only (`--c-*`). Square corners, 1px hairlines, no shadows.
- Structure and discipline come from the terminal-dark skill, not its palette: one double frame (outer `--c-bg`, inner `--c-surface`, 4px gap, radius 0), no repeated section shapes, `mask-image` fades, no loops.
- Headings use the mono display face, body uses the sans body face. Mono is only for paths, commands, skills and IDs.
- Cyan marks only the active tab and the selected column. Amber marks only human gates and limits.

## Motion

- React Bits `AnimatedContent-TS-TW` (gsap, already installed): `once`, distance 12, 0.4s, scroll trigger, on sections 1–4.
- Tab content cross-fades in 150ms, with reserved `min-height`.
- No type-on, loops, count-ups or glows. Under `prefers-reduced-motion` the page is static and complete.
- Rejected React Bits components: DecryptedText (new `motion` dependency, duplicates `scramble-text`); CountUp, ShinyText, GradientText, ElectricBorder, Noise and cursors (break DESIGN.md and terminal-dark rules).

## Accessibility

- Tabs follow the WAI-ARIA tabs pattern with arrow-key roving focus.
- The boundary is a nested `<ul>`; lit layers carry `aria-current`.
- Status is never shown by color alone (GATE and ✕ labels).
- At 375px: single column, the figure scrolls inside its frame with a mask fade, and there is no page-level horizontal scroll.

## Files

| File | Change |
| --- | --- |
| `components/ui/animated-content.tsx` | Add via `pnpm dlx shadcn@latest add @react-bits/AnimatedContent-TS-TW` |
| `data/workflow.ts` | `PHASES`, `LAYERS`, `OWNERSHIP`, `LIMITS`, `BOARD_SNAPSHOT` |
| `components/sections/workflow-section.tsx` | Client section |
| `app/workflow/page.tsx` | Server page + metadata |
| `app/shared/sidebar.tsx` | Add WORKFLOW item |

Delete `sketches/` once the page ships.

## Acceptance

- `/workflow` renders, and the sidebar item is active on that route.
- Phase tabs update the detail panel, the ownership column and the lit layers; arrow keys move between tabs.
- Reduced motion renders a static, complete page.
- No horizontal page scroll at 375px.
- `pnpm run lint && pnpm run build` passes.
