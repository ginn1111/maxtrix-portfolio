---
slug: react-bits
status: draft # draft | shaped | completed. Committing `shaped` hands the spec off; this branch becomes the Parent Branch.
followup_count: 0
tasks:
  - id: visual-baselines
    title: Screenshot baselines and a clean console on every nav page
    acceptance: [AC-1, AC-2, AC-3, AC-4]
  - id: install-react-bits
    title: Vendor LetterGlitch, TechText, Lanyard and MagicBento with their dependencies
    acceptance: [AC-5]
  - id: letter-glitch
    title: LetterGlitch matrix background on every page
    depends_on: [visual-baselines, install-react-bits]
    acceptance: [AC-6, AC-7, AC-8]
  - id: tech-text
    title: TechText hero on the Workflow page
    depends_on: [visual-baselines, install-react-bits]
    acceptance: [AC-9, AC-10, AC-11]
  - id: lanyard
    title: Lanyard ID badge on the Specs page
    depends_on: [visual-baselines, install-react-bits]
    acceptance: [AC-12, AC-13, AC-14]
  - id: magic-bento
    title: MagicBento grid for Projects and Case Studies
    depends_on: [visual-baselines, install-react-bits]
    acceptance: [AC-15, AC-16, AC-17]
---

# Spec: React Bits visual layer (parity with gin1111.dev)

Source: GitHub issue #34 (tickets #35–#39), child of #13. Read #34 for the Problem Statement, the user stories, the evidence from the live bundles, and the reasoning behind each decision below. Domain terms (Client, Case Study, Project, Post, Workflow, Booking) are defined in `GLOSSARY.md`.

Ticket mapping: `visual-baselines` = #35, `letter-glitch` = #36, `tech-text` = #37, `lanyard` = #38, `magic-bento` = #39. `install-react-bits` is a prefactor that pulls the vendoring and the lockfile change out of #36–#39, so the four effect Tasks can run in parallel without conflicting on `package.json` or `pnpm-lock.yaml`.

Live configuration recovered from the gin1111.dev bundles (use exactly):

- LetterGlitch: `baseColor "#83f5c8"`, `glitchColors ["#1ad6b0", "#18e000"]`, `baseOpacity 0.08`, `centerFade 0.6`, fixed to the viewport behind the content, pointer events off.
- TechText: `text "How I ship with agents."`, `fontSize 96` on desktop, `fontWeight 700`, `align "left"`, `intro "type"`, `labels false`.
- MagicBento: `rowHeight 400`, `gap 12`, `radius 0`, `theme "dark"`, `glowColor "#1ad6b0"`, `enableMagnetism`, `enableTilt`, `enableSpotlight` and `enableBorderGlow` all true, `textAutoHide false`, surface/border/text colours from the existing CSS variables.
- Lanyard: not recoverable. Use the component defaults, `/images/avatar.png` as the front image, strap and card colours from the theme, sized to the Specs profile card.

## Acceptance criteria

- **AC-1**: A Playwright test loads every nav page (`/`, `/specs`, `/experiences`, `/case-studies`, `/projects`, `/workflow`, `/testimonials`, `/hub`, `/contact`) on the production build and fails on any console error or hydration warning.
- **AC-2**: The Projects/Case Studies live log feed sets its time only on the client after mount. The server renders a placeholder of the same width, and AC-1 passes for `/projects` and `/case-studies`.
- **AC-3**: `toHaveScreenshot` comparisons cover `/`, `/specs`, `/experiences`, `/case-studies`, `/projects`, `/workflow`, `/hub`, `/contact` at 1440×900 and 390×844 (full page), with:
  - reduced motion emulated;
  - every `canvas` hidden through a screenshot stylesheet (not masked: the background canvas covers the whole viewport);
  - the log-feed clock hidden;
  - a `maxDiffPixelRatio` of at most 0.01.
  The darwin baselines are committed, and the suite passes twice in a row on the same machine.
- **AC-4**: A `package.json` script updates the screenshot baselines on purpose (build, then Playwright with `--update-snapshots`), and the Playwright config documents when to use it in a comment.
- **AC-5**: LetterGlitch, TechText, Lanyard and MagicBento, in their TypeScript + Tailwind variants from the React Bits shadcn registry, exist as kebab-case files under `components/ui/` (the same convention as `animated-content.tsx`). Each starts with a comment naming its registry item and URL. `three`, `@hugeicons/react` and `@hugeicons/core-free-icons` are the only new dependencies. No page imports the components yet, and `pnpm run lint && pnpm run build` passes.
- **AC-6**: LetterGlitch is mounted once in the shared app shell, as the first layer behind the sidebar, header, main content and footer, with the live configuration above. The background layer is `aria-hidden` and doesn't catch pointer events.
- **AC-7**: Playwright, on every nav page:
  - there is exactly one `aria-hidden` background canvas;
  - a nav link inside the area the background covers receives the click and navigates;
  - at 390px, `document.documentElement.scrollWidth` equals `clientWidth`.
- **AC-8**: Playwright: after client-side navigation via a sidebar link, the background canvas element handle taken before the navigation is still connected (no remount). With WebGL disabled in Chromium, loading `/` logs no console errors.
- **AC-9**: Playwright: `/workflow` has exactly one `h1`, whose accessible name is exactly "How I ship with agents.", rendered by TechText with the live configuration. The subline "I own intent and every gate; Hermes runs the rest." is visible as text.
- **AC-10**: The `hermes kanban list` snapshot sits below the hero, and none of its rows is cropped. A Playwright test asserts that each row's `scrollWidth` is at most its `clientWidth` at 1440px and 390px, and that `/workflow` doesn't scroll sideways at 390px.
- **AC-11**: The TechText font size scales down so the headline fits the hero width at 390px; a Playwright test checks that its bounding box sits inside the viewport. With reduced motion emulated, the headline shows the finished drawing and no typing intro (the component's built-in reduced-motion path).
- **AC-12**: On `/specs`, Lanyard replaces the portrait frame, using the avatar as its front image. It loads through a client-only dynamic import, after a server-rendered placeholder of the same size. The designation, stacks, languages, socials and contact rows stay as text, and the portrait keeps an accessible name equivalent to the current one.
- **AC-13**: Playwright:
  - with WebGL disabled in Chromium, `/specs` shows the static avatar image with its alt text;
  - no JavaScript response loaded by `/`, `/projects` or `/hub` contains `WebGLRenderer` (so `three` loads only on Specs).
- **AC-14**: Playwright at 390px: the badge's bounding box is inside the profile card, and `/specs` doesn't scroll sideways.
- **AC-15**: `/projects` and `/case-studies` render their cards through MagicBento with the live configuration. Each card is an anchor to its own `/projects/<id>` or `/case-studies/<id>`. Every entry from `data/projects.ts` and `data/case-studies.ts` is still listed, and the existing smoke tests for these routes pass unchanged.
- **AC-16**: At 390px the grid is one column on the first render. A Playwright test with JavaScript disabled checks that every card on both routes is stacked vertically (each card's left edge is the same and its top edge is below the previous card's bottom). With JavaScript enabled, neither page scrolls sideways at 390px.
- **AC-17**: Playwright, on both routes:
  - Tab reaches a card and Enter opens its detail page;
  - with reduced motion emulated, hovering a card leaves its bounding box unchanged.

## Allowed File Scope

Every Task except `install-react-bits` may also add its own `e2e/<task-id>.spec.ts`, and may update the screenshot baselines only for the pages it changes, in Playwright's snapshot folder next to `e2e/visual.spec.ts`.

- visual-baselines: `e2e/visual.spec.ts`, `e2e/console.spec.ts`, that spec's snapshot folder, `playwright.config.ts`, `package.json` (scripts only), `.gitignore` (Playwright artifacts only), `components/sections/project-archive-section.tsx` (log-feed clock only)
- install-react-bits: `components/ui/letter-glitch.tsx`, `components/ui/tech-text.tsx`, `components/ui/lanyard.tsx`, `components/ui/magic-bento.tsx`, `package.json` (dependencies only), `pnpm-lock.yaml`
- letter-glitch: `app/shared/index.tsx`, `app/globals.css` (stacking for the background layer only), `components/ui/letter-glitch.tsx` (theme or bug fixes only, each noted in a comment)
- tech-text: `components/sections/workflow-section.tsx`, `data/workflow.ts` (hero copy only, if it lives there), `components/ui/tech-text.tsx` (theme or bug fixes only, noted)
- lanyard: `components/sections/system-specs-section.tsx`, `app/specs/page.tsx`, `components/ui/lanyard.tsx` (theme or bug fixes only, noted)
- magic-bento: `components/sections/project-archive-section.tsx`, `components/terminal/project-card.tsx`, `app/projects/page.tsx`, `app/case-studies/page.tsx`, `components/ui/magic-bento.tsx` (responsive columns, theme or bug fixes only, noted)

## Decision Boundaries

- **Dependencies:** the only new dependencies are `three`, `@hugeicons/react` and `@hugeicons/core-free-icons`. Any other dependency (`@react-three/*`, `motion`, `@xyflow/react`, …) needs Gin's approval first.
- **Live configuration:** the LetterGlitch, TechText and MagicBento values listed above are fixed. Don't tune them by eye. If a value looks wrong in the theme, stop and ask Gin.
- **Lanyard look:** decisions beyond "defaults + avatar + theme colours + fits the card" (back image, strap image, finish, metal, physics values) go to Gin. Don't invent a badge design.
- **Vendored code:** change it only to fit the theme or fix a bug you found here, and add a comment saying what changed and why. Don't refactor it or remove features you don't use.
- **Baselines:** a Task updates baselines only for pages it changed. An unexpected diff on another page means stop and report it, not update it. Never raise `maxDiffPixelRatio` to make a run pass.
- **WebGL off:** if Chromium in Playwright can't be made to run without WebGL (launch flags or an init script that blocks `getContext('webgl'|'webgl2')`), stop and ask before choosing another approach or dropping AC-8/AC-13.
- **Neighbouring tickets:**
  - #16's bento spans, preview images, the YRISM VN label and header counts stay out of `magic-bento`.
  - The React Flow graphs (#18), the mobile menu (#21), the Post (#19) and the FAQ (#17) stay out of every Task.
  - Contact and Booking work stays with the `reconcile-live` spec.
- **Copy:** don't change the landing or contact copy. Workflow hero text comes from the configuration above and the existing subline only.
- **Merging Case Studies into /projects** is still deferred. Keep the two routes separate.
- **Checks:** every Task must pass `pnpm run lint && pnpm run build` and `pnpm run test:e2e` before review.
