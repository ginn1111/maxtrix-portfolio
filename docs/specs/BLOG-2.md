---
status: approved
size: M
scope: one published MDX blog post backed by Cloudflare D1
owner: gin
---

# Spec — BLOG-2 D1-backed MDX tracer

Source: [GitHub issue #2](https://github.com/ginn1111/maxtrix-portfolio/issues/2). Parent behavior: [GitHub issue #1](https://github.com/ginn1111/maxtrix-portfolio/issues/1).

## Problem

Blog archive and detail routes read hard-coded TypeScript records. Article bodies cannot use MDX cleanly, and publication state cannot change independently from code data.

## Desired behavior

- **B1** One existing Blog Post body must live in a trusted Git-tracked MDX file.
- **B2** D1 Content Registry must own that post's slug, title, excerpt, tags, reading metadata, Lifecycle State, counters, and timestamps.
- **B3** Public archive must list the seeded post only while its Lifecycle State is `published`.
- **B4** Public detail must render D1 metadata and matching manifest-approved MDX content.
- **B5** Draft, archived, unknown, missing-record, and missing-MDX cases must fail closed without exposing content.
- **B6** Archive and detail must preserve current public slug and visual design.

## Inputs / outputs

- Input: D1 `blog_posts` row keyed by stable slug.
- Input: explicit slug-to-MDX module manifest.
- Output: published archive metadata and rendered detail page.
- Output: `404` when published registry record and trusted MDX entry do not both exist.

## Data contract

One SQLite table must store:

- unique `slug` text key
- `title`, `excerpt`, and JSON-text `tags`
- `state` constrained to `draft`, `published`, or `archived`
- publication and reading metadata required by current UI
- non-negative `share_count` and `reaction_count`, both defaulting to zero
- creation and update timestamps

Plain SQL migrations and seed inputs must initialize local D1. No ORM may be added.

## Constraints

- MDX body remains in Git and must never come from D1 or other runtime input.
- MDX imports must use an explicit TypeScript manifest; no runtime filesystem scan or arbitrary dynamic import.
- Database access must sit behind one small repository seam; routes and components must not issue SQL directly.
- Only one existing post migrates in this tracer. Remaining posts and engagement writes belong to later cards.
- Existing unrelated workspace changes must remain untouched.

## Acceptance criteria

- [ ] **A1/B1-B2** Fresh local D1 initializes from committed migration and seed inputs for one existing post.
- [ ] **A2/B3-B4** Seeded Published Post appears in archive and renders its MDX body at its existing slug.
- [ ] **A3/B5** Draft, archived, unknown, missing-record, and missing-MDX cases do not render publicly.
- [ ] **A4/B2-B4** Archive metadata comes from D1 and article body comes from trusted MDX.
- [ ] **A5/B6** Existing blog presentation remains recognizable and accessible.
- [ ] **A6** Public-page integration tests against local D1 pass.
- [ ] **A7** `pnpm run lint` passes.
- [ ] **A8** `pnpm run build` passes once during final verification.

## Edge cases

- Published D1 row has no manifest entry: detail returns `404`; archive must not offer a broken link.
- Manifest entry has no D1 row: content remains private and unreachable.
- Invalid Lifecycle State, malformed tag JSON, or negative counters: SQLite rejects write.
- D1 access failure: request must fail; code must not fall back to stale hard-coded publication data.
