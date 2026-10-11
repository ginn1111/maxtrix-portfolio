---
status: approved
scope: unified Latest Hub tracer execution
owner: ginb
---

# Plan — HUB-1A Unified Latest Hub

1. Read relevant Next.js 16 App Router guidance plus current Hub, Log, Blog, media, token, and accessibility patterns. Confirm smallest public-route verification seam before edits. Covers A6-A7.
2. Add focused checks for featured selection, mixed descending order, six-entry limit, explicit mapped destinations, missing-target fallback, and standalone fragments. Capture failing evidence before behavior change when existing tooling supports it. Covers A1-A4, A7.
3. Extend Log content contract with optional related Blog Post slug and seed only approved relationships. Keep source models separate. Covers A3-A5.
4. Add one small Hub composition module that derives display titles, validates related destinations against public Blog Posts, selects newest featured Blog Post, normalizes remaining entries, and sorts deterministically. Covers A1-A5.
5. Replace channel-selector landing with server-rendered editorial presentation using existing design tokens and media primitives: featured article followed by up to six entries. Preserve semantic headings, focus, responsive layout, and reduced-motion usability. Covers A1-A6.
6. Run focused checks and `pnpm run lint`; inspect scoped diff and fix only HUB-1A failures. Covers A1-A8.
7. Run `pnpm run build` once for final verification. Mark linked spec and plan completed, commit scoped implementation and artifacts, run Ginflow candidate-baseline harness, then request review with exact verification and artifact-baseline evidence. Covers A9.
