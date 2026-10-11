---
status: approved
scope: unified Latest Hub tracer
owner: gin
---

# Spec — HUB-1A Unified Latest Hub

Source: GitHub issue #6. Parent behavior: GitHub issue #5 and `docs/specs/HUB-1.md`.

## Problem

`/hub` is a channel selector rather than a useful publishing surface. Readers must choose Log or Blog before seeing current work, and related short updates do not lead directly to their durable articles.

## Desired behavior

- **B1** `/hub` must feature the newest publicly available Blog Post.
- **B2** `/hub` must show at most six remaining Logs and Blog Posts in descending date order.
- **B3** Every feed entry must expose content type, date, tags, title, summary, optional media, and destination cue when it has a destination.
- **B4** Logs may declare one optional related Blog Post slug. Relationship resolution must use this explicit field only.
- **B5** A related Log must link directly to its declared Blog Post and show `READ FULL ARTICLE`.
- **B6** A standalone Log must remain readable in the Hub feed at fragment `log-{slug}` without a fabricated article link.
- **B7** Log and Blog Post authoring contracts must remain separate; Hub may normalize them only for presentation.
- **B8** Hub must preserve current Matrix design tokens, responsive behavior, keyboard access, visible focus, and reduced-motion usability.

## Inputs / outputs

- Input: current public Blog Post records.
- Input: current Log records, including optional related Blog Post slug.
- Output: one featured Blog Post and up to six remaining normalized feed entries.
- Output: existing Blog Post detail URLs for article destinations and stable Hub fragments for standalone Logs.

## Relationships

- `hub-split-into-channels` → `building-a-matrix-themed-portfolio`
- `crt-effects-without-the-sickness` → `understanding-crt-effects-with-css`
- `deleting-code-feels-better` → `typescript-patterns-for-scale`
- `day-one-of-the-hub` remains standalone.

Log display titles derive from first sentence of body for this tracer. Authored Log titles remain outside scope.

## Constraints

- Keep existing Blog Post slugs and detail routes.
- Keep storage concerns outside Hub composition so D1/MDX work can replace static Blog data later.
- Do not implement filters, Archive grouping, legacy redirects, or canonical share-link changes; GitHub issues #7 and #8 own those behaviors.
- Do not modify unrelated working-tree changes.
- Add no new dependency unless existing platform and project tools cannot provide required behavior.

## Acceptance criteria

- [ ] **A1/B1** Newest public Blog Post renders as featured story.
- [ ] **A2/B2-B3** Up to six remaining mixed entries render newest first with required display metadata.
- [ ] **A3/B4-B5** Declared Log relationships produce direct article links and `READ FULL ARTICLE` cues.
- [ ] **A4/B6** Standalone Logs render readable content at stable `log-{slug}` fragments without article links.
- [ ] **A5/B7** Existing Log and Blog Post source models stay separate behind one Hub presentation seam.
- [ ] **A6/B8** Responsive, keyboard, focus, and reduced-motion behavior remain usable.
- [ ] **A7** Focused public-route checks cover feature selection, ordering, entry limit, mapped destinations, and standalone fragments.
- [ ] **A8** `pnpm run lint` passes.
- [ ] **A9** `pnpm run build` passes once during final verification.

## Edge cases

- No Blog Posts: Hub must omit featured article without crashing and may still render Logs.
- Fewer than six remaining entries: render available entries only.
- Related slug missing from public Blog Posts: treat Log as standalone; do not emit broken link.
- Equal dates: preserve deterministic source order.
