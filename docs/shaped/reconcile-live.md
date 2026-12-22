---
slug: reconcile-live
status: shaped # draft | shaped | completed. Committing `shaped` hands the spec off; this branch becomes the Parent Branch.
followup_count: 0
tasks:
  - id: restore-projects
    title: Restore Gin-harness and Freelancer Mobile App as Projects
    acceptance: [AC-1, AC-2]
  - id: case-studies-nav
    title: Case Studies reachable from nav and landing
    acceptance: [AC-3, AC-4, AC-5]
  - id: remove-mdx
    title: Remove MDX test routes
    acceptance: [AC-6, AC-7]
  - id: booking-contact
    title: Contact leads to a Booking with a durable rate limit
    acceptance: [AC-8, AC-9, AC-10]
  - id: http-smoke
    title: HTTP smoke tests over the production build
    depends_on: [restore-projects, case-studies-nav, remove-mdx, booking-contact]
    acceptance: [AC-11, AC-12]
---

# Spec: reconcile local portfolio with live gin1111.dev

Source: GitHub issue #22 (tickets #23-#28). Ticket #23, the baseline commit, is done by Gin before shaping because this branch cannot exist without it.

## Acceptance criteria

- **AC-1**: /projects lists Building Project Management, Gin-harness and Freelancer Mobile App, each with a working detail page, links and features.
- **AC-2**: No Case Study is listed or reachable under /projects.
- **AC-3**: CASE_STUDIES appears in the desktop sidebar and mobile header nav and is highlighted on list and detail routes.
- **AC-4**: The landing page links to /case-studies.
- **AC-5**: Every paid item from live Projects (AIOZ Stream, Wallet, Global Map, 6ixgo, Payme x3) is a Case Study exactly once. 6ixgo already covers YRISM VN. Canalis Club is the Freelancer Mobile App Project (same app on live), so it is not a Case Study; an unknown Case Study id shows not-found.
- **AC-6**: The standalone MDX page and the blog test-mdx page return not-found.
- **AC-7**: Real Blog Posts still render and `pnpm run lint && pnpm run build` pass.
- **AC-8**: Landing and Contact each show a Booking action that leads to call scheduling.
- **AC-9**: The contact form shows success and readable validation errors.
- **AC-10**: Repeat submissions inside the window are rejected with remaining time, with state that holds on the Cloudflare/open-next runtime (not an in-process map).
- **AC-11**: One command builds, serves and runs a Playwright suite covering: every nav link returns 200, /case-studies and a detail page, /projects contents, removed routes 404, contact success and error states.
- **AC-12**: The suite fails when a listed Project or Case Study is dropped or a nav link 404s.

## Allowed File Scope

- restore-projects: `data/projects.ts`, `app/projects/**`, `components/sections/project-*`, `components/terminal/project-card.tsx`
- case-studies-nav: `data/case-studies.ts`, `app/case-studies/**`, `app/shared/sidebar.tsx`, `app/shared/header.tsx`, `components/layout/**`, `components/sections/terminal-landing-section.tsx`
- remove-mdx: `app/mdx/**`, `app/hub/blog/test-mdx/**`, `mdx-components.tsx` only if unused
- booking-contact: `app/contact/**`, `app/api/contact/**`, `components/sections/secure-contact-section.tsx`, `components/sections/terminal-landing-section.tsx` (Booking action only), `wrangler.jsonc` and `open-next.config.ts` for bindings
- http-smoke: `package.json` (scripts, devDependencies), `pnpm-lock.yaml`, `playwright.config.*`, `e2e/**`, `.gitignore` (Playwright artifacts only)

## Decision Boundaries

- Booking provider (Cal.com, Calendly, other) is undecided: the booking-contact worker must stop and ask Gin before choosing one.
- Durable rate-limit store (KV, D1, Durable Object, Turnstile) is undecided: ask before adding a Cloudflare binding.
- Project descriptions and tags for Gin-harness and Freelancer Mobile App come from the live site; do not invent features.
- Do not change Hub, Workflow, Testimonials, Experiences or Specs content.
- Do not modify `.env*`, credentials or deployment secrets; no visual redesign.
- Baseline commit (#23) is out of this spec; it must already exist on the default branch.
- Merging Case Studies into /projects is deferred; Gin will decide later. Until then Case Studies and Projects stay separate.
