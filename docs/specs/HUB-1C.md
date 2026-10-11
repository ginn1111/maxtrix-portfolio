---
status: approved
scope: canonical legacy Hub and Log links
owner: gin
---

# Spec — HUB-1C Canonical Legacy Hub and Log Links

Source: GitHub issue #8. Parent behavior: GitHub issue #5 and `docs/specs/HUB-1.md`. Depends on HUB-1A.

## Problem

Unified Hub changes public discovery, but existing Log and Blog index URLs plus Log detail URLs remain inbound entry points. Without explicit compatibility behavior, bookmarks and shared links may retain duplicate or obsolete destinations.

## Desired behavior

- **B1** `/hub/log` must redirect to `/hub?view=logs`.
- **B2** `/hub/blog` must redirect to `/hub?view=articles`.
- **B3** A mapped `/hub/log/[slug]` must permanently redirect to its declared `/hub/blog/[articleSlug]`.
- **B4** A standalone `/hub/log/[slug]` must redirect to `/hub#log-{slug}`.
- **B5** Existing Blog Post detail URLs must remain unchanged.
- **B6** Log share controls must use the same canonical destination as Log redirect behavior.
- **B7** Unknown Log slugs must retain not-found behavior and must not redirect to unrelated content.
- **B8** Redirect and sharing behavior must consume one explicit Log destination contract; no tags, dates, titles, or body inference is allowed.

## Inputs / outputs

- Input: legacy Hub index route or Log slug.
- Input: HUB-1A explicit optional related Blog Post slug.
- Output: filtered Hub URL, canonical Blog Post URL, standalone Hub fragment, or not-found response.
- Output: share URL matching the same canonical destination.

## Constraints

- Preserve existing Blog Post slugs and detail routes.
- Reuse HUB-1A relationship contract and standalone fragment format.
- Use framework-native redirect and not-found behavior supported by repository's Next.js version.
- Do not alter filtering or Archive presentation owned by HUB-1B.
- Do not change Blog storage, Lifecycle State, engagement counters, or unrelated workspace changes.

## Acceptance criteria

- [ ] **A1/B1-B2** Legacy Log and Blog indexes redirect to filtered Hub URLs and preserve content intent.
- [ ] **A2/B3** Every mapped Log detail permanently redirects to its declared Blog Post.
- [ ] **A3/B4** Every standalone Log detail redirects to its stable Hub fragment.
- [ ] **A4/B5** Existing Blog Post detail URLs remain unchanged.
- [ ] **A5/B6-B8** Share controls and route redirects consume one explicit canonical destination contract.
- [ ] **A6/B7** Unknown Log slugs remain not found and never redirect to unrelated content.
- [ ] **A7** Focused public-route checks cover redirect status/location, filter intent, mapped destinations, standalone fragments, sharing destinations, and unknown slugs.
- [ ] **A8** `pnpm run lint` passes.
- [ ] **A9** `pnpm run build` passes once during final verification.

## Edge cases

- Related Blog Post slug is absent from public Blog Posts: treat Log as standalone rather than emit broken Blog link.
- Fragment destination must exactly match HUB-1A `log-{slug}` identifier.
- Share API unavailable: clipboard fallback must still receive canonical destination.
