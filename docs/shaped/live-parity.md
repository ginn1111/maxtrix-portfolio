---
slug: live-parity
status: shaped # draft | shaped | completed. Committing `shaped` hands the spec off; this branch becomes the Parent Branch.
followup_count: 0
tasks:
  - id: visual-baselines
    title: Screenshot baselines and a clean console on every nav page
    acceptance: [AC-1, AC-2, AC-3, AC-4]
  - id: install-react-bits
    title: Vendor LetterGlitch, TechText, Lanyard and MagicBento with their dependencies
    depends_on: [visual-baselines]
    acceptance: [AC-5]
  - id: letter-glitch
    title: LetterGlitch matrix background on every page
    depends_on: [install-react-bits, mobile-menu]
    acceptance: [AC-6, AC-7, AC-8]
  - id: tech-text
    title: TechText hero on the Workflow page
    depends_on: [install-react-bits, mobile-menu]
    acceptance: [AC-9, AC-10, AC-11]
  - id: lanyard
    title: Lanyard ID badge on the Specs page
    depends_on: [install-react-bits, mobile-menu]
    acceptance: [AC-12, AC-13, AC-14]
  - id: magic-bento
    title: MagicBento grid for Projects and Case Studies
    depends_on: [install-react-bits, mobile-menu]
    acceptance: [AC-15, AC-16, AC-17]
  - id: metadata-404
    title: Live metadata and real 404s
    depends_on: [visual-baselines]
    acceptance: [AC-18, AC-19]
  - id: bento-finish
    title: Bento spans, preview images, YRISM VN and per-route counts
    depends_on: [magic-bento]
    acceptance: [AC-20, AC-21]
  - id: workflow-faq
    title: Workflow FAQ
    depends_on: [tech-text]
    acceptance: [AC-22, AC-23]
  - id: workflow-graphs
    title: Workflow harness and boundary graphs
    depends_on: [workflow-faq]
    acceptance: [AC-24, AC-25, AC-26]
  - id: post-and-filter
    title: How I Ship With Agents Post and real tag filters
    depends_on: [mobile-menu]
    acceptance: [AC-27, AC-28]
  - id: chips-and-bio
    title: Experiences chip strip and Specs bio wording
    depends_on: [lanyard]
    acceptance: [AC-29, AC-30]
  - id: mobile-menu
    title: Mobile menu header
    depends_on: [visual-baselines]
    acceptance: [AC-31, AC-32]
---

# Spec: live parity — React Bits visual layer and remaining #13 work

Sources: GitHub issues #34 (tickets #35–#39) and #40 (tickets #41–#47), both children of #13. Read #34 and #40 for the Problem Statements, user stories, evidence from the live bundles, and the reasoning behind each decision below. Domain terms (Client, Case Study, Project, Post, Workflow, Booking) are defined in `GLOSSARY.md`.

Ticket mapping:
- #34: `visual-baselines` = #35, `letter-glitch` = #36, `tech-text` = #37, `lanyard` = #38, `magic-bento` = #39. `install-react-bits` is a prefactor that pulls the vendoring and the lockfile change out of #36–#39, so the four effect Tasks can run in parallel without conflicting on `package.json` or `pnpm-lock.yaml`.
- #40: `metadata-404` = #41, `bento-finish` = #42, `workflow-faq` = #43, `workflow-graphs` = #44, `post-and-filter` = #45, `chips-and-bio` = #46, `mobile-menu` = #47.
- Order exists to prevent merge conflicts as well as to satisfy real dependencies:
  - `install-react-bits` follows `visual-baselines` because both edit `package.json`.
  - Every Task that changes a page's screenshot baselines follows `mobile-menu`, because `mobile-menu` rewrites every 390px baseline (binary PNGs can't be merged).
  - `workflow-faq` follows `tech-text`, and `chips-and-bio` follows `lanyard`, because each pair edits the same section file.
  - No two Tasks that can run in parallel touch the same file.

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
  This Task's review checks are exactly: the four files exist with their header comments; the `package.json` and lockfile diff adds only the three named dependencies; no file outside the Task's Allowed File Scope changed; and `pnpm run lint && pnpm run build` passes. The Task adds no page-visible behaviour, so `pnpm run test:e2e` is not required for it (the Checks rule below applies to the other Tasks). Vendored files may carry targeted `eslint-disable` comments, each noting why, when the registry code fails a lint rule; nothing else in the vendored code is changed.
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
- **AC-18**: The default title is "GIN — AI-assistant Fullstack Developer", and the default description mentions software engineering, AI tools and AI agents. Project detail pages generate their own title and description from the Project, as Case Study detail pages already do. Playwright checks the home title and that both kinds of detail page have a title containing their own name.
- **AC-19**: Playwright: `/projects/<unknown-id>`, `/case-studies/<unknown-id>` and an unknown URL each return HTTP 404 and show NODE_NOT_FOUND.
- **AC-20**: In the grids on both routes:
  - in two-column mode, index 0 spans both columns, and so does the last item when it lands alone in its row;
  - in one-column mode, every card has the same width.
  Playwright checks both rules by comparing bounding-box widths at 1440px and 390px.
- **AC-21**:
  - The shared Project shape gets one optional preview image field.
  - Only images already under `public/images/` are wired: AIOZ Stream, 6ixgo, and the Payme payment preview on a Payme Case Study.
  - A card shows its image with alt text naming the work, and the dotted placeholder otherwise.
  - The YRISM Case Study's company label is "YRISM VN".
  - Each route's header count equals its own list length.
  Playwright checks the image alt, the placeholder, "YRISM VN" and the counts.
- **AC-22**: The Workflow page has a "05 / FAQ" section holding the seven live questions and answers word for word, stored with the existing Workflow data:
  - why not just prompt the agent;
  - what stops fake done (ginflow-gate);
  - can an agent push or merge;
  - blocked cards (retried up to 3 times);
  - does the harness live inside the project;
  - plan changes mid-way;
  - is it finished (early; lists what isn't built yet).
- **AC-23**: Playwright: there are seven questions; each answer is hidden at first, opens with Enter and with Space, and exposes its expanded state (native details/summary or `aria-expanded`).
- **AC-24**: A "04 / HARNESS" section shows, with the live copy word for word:
  - a read-only `@xyflow/react` graph: Discovery → Shaping → Execution → ginflow-gate → Decision → Merge, with the rejected path back to Execution in amber;
  - beside it, the WHAT IT IS / HOW THE WORKFLOW RUNS / WHAT IT SOLVES panels, with the five problems listed.
  LIMITS stays, renumbered after the new sections.
- **AC-25**: The System Boundary becomes a read-only `@xyflow/react` graph (human, workspace, orchestration, harness, workers, context, target).
  - Both graphs read the existing phase selection: one source of truth.
  - The highlight is also exposed as text or ARIA state.
  - Text lists of the boundary layers and the harness steps remain.
  - Pan and zoom are allowed; nodes can't be dragged, connected or deleted.
  - With reduced motion the graphs don't animate.
- **AC-26**: Playwright:
  - picking another phase changes what is highlighted in the ownership table and in both graphs;
  - a dragged node is back in its place after release;
  - `/workflow` doesn't scroll sideways at 390px;
  - no JavaScript response loaded by `/` contains React Flow code.
- **AC-27**: The Blog data has Post 004, `how-i-ship-with-agents`, "How I Ship With Agents", tagged AI AGENTS and WORKFLOW, with the live summary. Its body is written from the Workflow page in four sections: phases, ownership, boundary, harness. The blog filter buttons come from the unique tags across all Posts, plus "all".
- **AC-28**: Playwright:
  - `/hub/blog` lists 4 Posts;
  - the Post page returns 200 with its title and four section headings;
  - every tag filter shows at least one Post, and "all" shows all four;
  - `/hub` shows a Blog count of 4.
- **AC-29**: The tech chips on each Experiences card loop in a horizontal strip:
  - the repeated copies are `aria-hidden`;
  - chips without an icon show the first two letters in capitals;
  - with reduced motion the strip is static and wraps.
  The YOE rule is unchanged.
- **AC-30**: The Specs bio uses the live wording, including "I build agentic workflows that multiply my productivity across the entire SDLC.", and the shorter live "What's next" line. Playwright checks:
  - the YOE badge equals the value worked out from the Experience data;
  - with reduced motion every chip is visible without scrolling;
  - each chip name is exposed to assistive technology once;
  - the bio sentence is present.
- **AC-31**: Below the desktop breakpoint, the header shows:
  - the GIN brand;
  - the current page's name (detail routes match their list route);
  - a "menu" button with `aria-expanded` and `aria-controls`, which opens a panel listing every shared nav item, including CASE_STUDIES.
  The panel traps focus, closes on Escape or navigation, and returns focus to the button. Sidebar and menu share one nav item list, and the desktop sidebar doesn't change.
- **AC-32**: Playwright:
  - at 390px no nav page scrolls sideways and the header shows the current page's name;
  - the expanded state toggles, and the panel lists every nav item;
  - Escape closes the panel and returns focus to the button;
  - picking a page navigates and closes the panel;
  - at 1440px the sidebar renders and the menu button doesn't.

## Allowed File Scope

Every Task except `install-react-bits` may also add its own `e2e/<task-id>.spec.ts`, and may update the screenshot baselines only for the pages it changes, in Playwright's snapshot folder next to `e2e/visual.spec.ts`.

- visual-baselines: `e2e/visual.spec.ts`, `e2e/console.spec.ts`, that spec's snapshot folder, `playwright.config.ts`, `package.json` (scripts only), `.gitignore` (Playwright artifacts only), `components/sections/project-archive-section.tsx` (log-feed clock only)
- install-react-bits: `components/ui/letter-glitch.tsx`, `components/ui/tech-text.tsx`, `components/ui/lanyard.tsx`, `components/ui/magic-bento.tsx`, `package.json` (dependencies only), `pnpm-lock.yaml`
- letter-glitch: `app/shared/index.tsx`, `app/globals.css` (stacking for the background layer only), `components/ui/letter-glitch.tsx` (theme or bug fixes only, each noted in a comment)
- tech-text: `components/sections/workflow-section.tsx`, `data/workflow.ts` (hero copy only, if it lives there), `components/ui/tech-text.tsx` (theme or bug fixes only, noted)
- lanyard: `components/sections/system-specs-section.tsx`, `app/specs/page.tsx`, `components/ui/lanyard.tsx` (theme or bug fixes only, noted)
- magic-bento: `components/sections/project-archive-section.tsx`, `components/terminal/project-card.tsx`, `app/projects/page.tsx`, `app/case-studies/page.tsx`, `components/ui/magic-bento.tsx` (responsive columns, theme or bug fixes only, noted)
- metadata-404: `app/layout.tsx` (metadata only), `app/projects/[id]/page.tsx`, `app/case-studies/[id]/page.tsx`, `app/not-found.tsx`
- bento-finish: `data/projects.ts`, `data/case-studies.ts`, `components/sections/project-archive-section.tsx`, `components/terminal/project-card.tsx`, `app/projects/page.tsx`, `app/case-studies/page.tsx`
- workflow-faq: `data/workflow.ts`, `components/sections/workflow-section.tsx`, new files under `components/workflow/`
- workflow-graphs: `data/workflow.ts`, `components/sections/workflow-section.tsx`, `components/workflow/**` (including React Flow theme overrides, imported by the graph components, not added to `app/globals.css`), `package.json` (`@xyflow/react` only), `pnpm-lock.yaml`
- post-and-filter: `data/blog.ts`, `components/blog/blog-archive.tsx`, `components/blog/blog-filter.tsx`, `components/blog/blog-grid.tsx`, `app/hub/blog/**`, `app/hub/page.tsx` (counts only)
- chips-and-bio: `components/sections/experiences-section.tsx`, `components/terminal/chip.tsx`, a new chip-strip component under `components/terminal/`, `components/sections/system-specs-section.tsx` (bio text only)
- mobile-menu: `app/shared/header.tsx`, `app/shared/sidebar.tsx` (sharing the nav item list only), a new mobile-menu component under `app/shared/`, `components/layout/**`

## Decision Boundaries

- **Dependencies:** the only new dependencies are `three`, `@hugeicons/react` and `@hugeicons/core-free-icons` (in `install-react-bits`) and `@xyflow/react` (in `workflow-graphs`). Any other dependency (`@react-three/*`, `motion`, focus-trap or menu libraries, …) needs Gin's approval first.
- **Live copy:** FAQ answers, HARNESS panel text, the Post summary and the Specs bio are copied word for word from gin1111.dev. If live text can't be read, stop and ask. Don't paraphrase or invent. The Post body is the one exception: it is written from the Workflow page, because the live page returns 500.
- **Preview images:** wire only images already in `public/images/`. Producing, downloading or generating new screenshots is out.
- **Workflow phase state:** the existing phase selection stays the only source of truth. Don't add a second store, URL parameter or context without asking.
- **Live configuration:** the LetterGlitch, TechText and MagicBento values listed above are fixed. Don't tune them by eye. If a value looks wrong in the theme, stop and ask Gin.
- **Lanyard look:** decisions beyond "defaults + avatar + theme colours + fits the card" (back image, strap image, finish, metal, physics values) go to Gin. Don't invent a badge design.
- **Vendored code:** change it only to fit the theme or fix a bug you found here, and add a comment saying what changed and why. Don't refactor it or remove features you don't use.
- **Baselines:** a Task updates baselines only for pages it changed. An unexpected diff on another page means stop and report it, not update it. Never raise `maxDiffPixelRatio` to make a run pass.
- **WebGL off:** if Chromium in Playwright can't be made to run without WebGL (launch flags or an init script that blocks `getContext('webgl'|'webgl2')`), stop and ask before choosing another approach or dropping AC-8/AC-13.
- **Neighbouring tickets:**
  - Bento spans, preview images, the YRISM VN label and header counts belong to `bento-finish`, not `magic-bento`.
  - Each #40 Task stays inside its own ticket. In particular, the graphs stay out of `workflow-faq`, and the bio stays out of `lanyard`.
  - Contact and Booking work (#27) stays with the `reconcile-live` spec.
  - The MDX blog on D1 (#1–#8) is out.
- **Copy:** don't change the landing or contact copy. Workflow hero text comes from the configuration above and the existing subline only.
- **Merging Case Studies into /projects** is still deferred. Keep the two routes separate.
- **Checks:** every Task except `install-react-bits` must pass `pnpm run lint && pnpm run build` and `pnpm run test:e2e` before review. `install-react-bits` must pass `pnpm run lint && pnpm run build` only (see AC-5).
