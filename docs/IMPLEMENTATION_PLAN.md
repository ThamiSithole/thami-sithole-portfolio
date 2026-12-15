# Implementation Plan — Thami Sithole Portfolio (responsive + build + craft)

**Status:** Companion to `docs/PRD.md` v1.14 · **Version:** v1.13 · **Date:** 2026-12-08
**Source of truth for requirements:** [`docs/PRD.md`](./PRD.md)  
**Target folder:** `/home/kayron1/Work/thami-sithole-portfolio`

> Every version through PR #30 was approved, tracked and shipped on `main`. No slice is in review. Per-project content corrections stay in the user-led backlog.
> **Doc parity rule:** any scope change in this file must be mirrored in `PRD.md` and `docs/designs/stitch-prompts.md`, and vice versa. Section 10 maps every PRD section to a task so there are no uncovered requirements.

---

## 0. Plan details

| Field | Value |
| --- | --- |
| App name | Thami Sithole Portfolio |
| Built from PRD version | v1.13 |
| Screen designs | `docs/designs/stitch-prompts.md` v1.11 (S1–S5). No Stitch project URL yet. |
| Plan version | v1.12 (Riverside evidence, PRD v1.13 parity) |
| Repository | https://github.com/ThamiSithole/thami-sithole-portfolio |
| Local path | `/home/kayron1/Work/thami-sithole-portfolio` (tracked Git checkout on `main`) |
| Asset tooling | Higgsfield CLI 1.2.3 at `~/.local/bin/higgsfield` (authenticated, workspace selected, CLI generation blocked on trial); Higgsfield MCP connected and used for the full brand kit. |
| Status | T0 to T17 shipped (PRs #12 to #31). T18 in progress: Riverside Community Hub real screenshots and Evidence figure. Per-project copy corrections remain in the user-led backlog. |
| Last updated | 8 Dec 2026 |

---

## 1. Start here (instructions for the coding agent)

Before writing any code:

1. Read this whole file from top to bottom.
2. Read `docs/PRD.md` v1.13.
3. Look at the screen designs in `docs/designs/stitch-prompts.md` v1.10 (S1–S5), especially the Style Guide and craft gates.
4. Check Section 10. If a PRD requirement has no task, or this file contradicts the PRD or prompts, stop and ask the human. Do not guess.
5. Check the stack and local constraints in Sections 3–4 (Node 26, npm, browser tooling, tracked Git history, CLI auth).
6. Start at **T0 only**. When that task's **Verify** step passes, stop and wait for the human to say "continue". Do not batch tasks unless explicitly allowed.
7. Before **T4**, confirm either Higgsfield CLI auth with a selected workspace or the connected Higgsfield MCP. If CLI returns `only_mcp_usage_on_trial_is_available`, use the MCP path; ask the human only if no allowed generation path exists. Do not substitute CSS-only placeholders or spoof an MCP client header to bypass the account restriction.
8. **T10** was started only after the human asked after launch and is now shipped. Do not expand it without a new scope decision.

---

## 2. Rules for the coding agent (portfolio edition — binding)

1. **One task at a time.** Only work on the task the human asked for. When its Definition of Done/Verify step is complete, stop and wait for the next instruction.
2. **Thin slices.** Implement → verify → continue. Never stack untested changes.
3. **Never weaken a check.** Do not skip lint, typecheck or build, and do not add suppressions or disable rules just to get green. If a check fails, fix the cause.
4. **Build only what is planned.** Build only what is in this file, `docs/PRD.md` and `docs/designs/stitch-prompts.md`. Never build deferred cleanup. T10 stayed out of T0 to T9 and was activated later by explicit request.
5. **Ask, don't guess.** If anything is missing, unclear or contradictory, stop and ask the human. Never invent labels, links, project data or screenshots.
6. **Match the designs.** Every screen must match its Stitch prompt: layout, order, labels, text, colours, spacing and generated assets. Use the refreshed tokens in `src/app/globals.css`; never hard-code colours, font sizes or spacing.
7. **Every state, every screen.** Each screen must handle all six states listed in its prompt (Normal, Empty, Loading, Error, Offline, Success), with `N/A` where the static site has no such state.
8. **Exact wording.** Use the exact labels and messages from the PRD, current code and Stitch prompts. Never invent wording.
9. **One content source.** Every card renders from `src/content/projects.ts`. Do not duplicate project data in components.
10. **Client components only where needed.** Only the mobile menu, project filter and the hero grade-shift interaction may use `"use client"`.
11. **Secret hygiene.** Never put keys, tokens or credentials in app code, logs, tests, docs or Git. No `.env` in the repo.
12. **No surprise libraries.** Do not add, remove or upgrade any library or tool not listed in Section 3 without asking. shadcn/ui and `lucide-react` are shipped under T10; `simple-icons` is an approved dev-only source for local brand SVGs under T11. Do not expand any icon zone without a new scope decision.
13. **Full check before "done".** Run `npm run check` on Node 26, then report the exact result before claiming a task is complete.
14. **Stuck rule.** If the same problem is still failing after 3 attempts, stop and report what you tried, the exact error, and what you need from the human.
15. **Doc parity.** If scope changes, update `PRD.md`, this file and the Stitch prompts in the same session. Do not leave the docs out of sync.
16. **Craft gates.** No em/en-dashes in visible strings; one label per CTA intent; eyebrow ration; no three equal feature cards; one 12px radius with the nav pill exception; one accent; declared mobile collapse; real generated assets; one signature motion effect with reduced-motion fallback.
17. **Asset honesty.** A `TODO` slot is acceptable only while generation is blocked. Never ship a CSS gradient blob or fake UI as a final visual.

---

## 3. Stack (verified, not assumed)

| Layer | Installed version / choice |
| --- | --- |
| Framework | Next.js **15.5.29**, App Router |
| Language | TypeScript (strict) |
| UI runtime | React **19.3.0** + react-dom 19.3.0 |
| Styling | Tailwind CSS **4.3.3** via `@tailwindcss/postcss`; refreshed tokens in `src/app/globals.css` |
| Fonts | Satoshi via `next/font/local`; JetBrains Mono via `next/font/google`; no Inter in page UI |
| Lint | ESLint 8 + `eslint-config-next` 15.5.29 |
| Scripts | `dev`, `build`, `start`, `lint`, `typecheck`, `check` |
| CI/CD | GitHub Actions, Node **26**, Vercel deploy workflow with GitHub-only secrets |
| Asset tool | Higgsfield MCP (connected), generation only; CLI 1.2.3 installed but blocked on trial; not an app dependency or runtime service |
| Icon source | `simple-icons` **15.0.0** (dev only, CC0-1.0) generates local brand SVGs; `lucide-react` **1.80.0** supplies conceptual badge glyphs |
| Not installed | Test runner, backend, CMS, auth. T10 added shadcn `badge`, `button` and `lucide-react` after launch and is shipped. |

**React note:** React is already the foundation — Next.js is a React framework. Do not add it again as a dependency. It belongs in the skills list, not in an install step.

**shadcn/ui note:** shadcn/ui is a copy-in component source system (Radix primitives + Tailwind), not a normal npm UI package, and its icons come from `lucide-react`. It stayed outside T0 to T9 and is now shipped under **T10** in section 7. Brand SVG icons remain the default; `lucide-react` is confined to the functional filter zone and conceptual technology badge glyphs, never to the Toolkit or external-link icon zone.

---

## 4. Baseline findings (pre-T0, 2026-11-24)

Recorded before implementation; the final state is in §9 Definition of done and §12 Shipped record.

- Routes `/`, `/about`, `/projects`, `/contact` existed with shared `SiteHeader`, `SiteFooter`, skip link and `main` wrapper in `layout.tsx`; T8 later added `not-found.tsx`.
- Design tokens and `prefers-reduced-motion` rules existed in `globals.css`; global `:focus-visible` outline was present. Tokens were refreshed, not preserved, under v1.3.
- Header had a mobile toggle with `aria-expanded`/`aria-controls`, but no Escape handler, route-change close or focus return; T3 added those behaviours and PR #18 made the header a fixed glass pill.
- `/projects` was a static 2-column grid with no filtering, and home showed only the first 2 projects; T6 and T7 replaced both.
- `Project` type had 10 fields with no category/featured/proof/screenshot support; data had 3 projects, including a known-broken Indlela URL.
- `.github/workflows/` initially contained only `vercel-deploy.yml` (Node 26); T1 added PR CI for lint/typecheck/build.
- The repository was later connected to `ThamiSithole/thami-sithole-portfolio`; local `main` is now a tracked Git checkout. PRs use reviewed branches; CI status and branch protection are repository settings.
- Higgsfield CLI was installed at `~/.local/bin/higgsfield`, version 1.2.3. Login and workspace selection were complete, but CLI generation returned `only_mcp_usage_on_trial_is_available`. The Higgsfield MCP was the connected, working generation path: the full brand kit was generated through it into `public/assets/` (hero pair 2688 x 1520; other slots at their target sizes).

---

## 5. Execution principles

1. **Thin slices** — implement → verify → continue. Never stack untested changes.
2. **One content source** — every card renders from `src/content/projects.ts`.
3. **Server-first** — client components only for the header toggle, project filter and hero grade-shift.
4. **Verify in a real browser** — Chrome DevTools MCP if configured; otherwise an ephemeral Upstash browser box. No paid/keep-alive resources.
5. **Accuracy deferred** — the user will correct project copy, links and attribution later; the content model must already support those corrections.
6. **Doc parity** — `PRD.md` defines *what*, the Stitch prompts define *how it looks*, and this file defines *how it is built and verified*. None may silently change scope.
7. **Craft before code** — refresh tokens/fonts and generate assets before wiring screens, so components are built against the final visual language.

---

## 6. Dependency order

```text
T0 → T1
     ↓
T2 → T3 → T4 → T5 → T6 → T7 → T8 → T9
                                       ↓
                                    T10 (shipped, post-launch)
```

T1 can run in parallel with T2–T8. T4 depends on Higgsfield auth or the connected MCP path. T5 depends on generated assets from T4. T9 must be last before launch. T10 is now shipped but was never a launch blocker.

---

## 7. Task breakdown

### T0 — Baseline and guardrails
**Files:** none (read-only + local run).  
**Actions:** confirm `node -v`; run `npm ci` and `npm run check`; record baseline; list every outbound URL in `projects.ts`.  
**Acceptance:** baseline documented, Node matches CI/Vercel (26), no pre-existing failure is ignored. The generated `next-env.d.ts` is excluded from ESLint via `.eslintignore`; authored `.ts`/`.tsx` files are still fully linted.  
**Verify:** `npm ci && npm run check`.

### T1 — CI workflow for pull requests
**Files:** `.github/workflows/ci.yml` (new).  
**Actions:** on `pull_request` and push to `main`: checkout, `setup-node@v4` with `node-version: 26` and npm cache, then `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`. Leave `vercel-deploy.yml` unchanged.  
**Acceptance:** CI runs on PRs, Node 26, no secrets in CI; any protection of `main` is a GitHub repository setting, not a code change.
**Verify:** open a test PR and confirm all steps green; confirm the required status check in repository settings.

### T2 — Refresh tokens, fonts and responsive foundation
**Files:** `src/app/globals.css`, `src/app/layout.tsx`, font assets.  
**Actions:** replace cyan/violet tokens with the v1.3 slate/coral palette (`#11131a`, `#1a1e28`, `#242a37`, `#2e3545`, `#eef1f6`, `#a6adbd`, `#e2655c`, `#f07b72`); load Satoshi locally and JetBrains Mono from Google; add fluid heading scale with `clamp()`; one 12px radius scale (nav pill exception); standardise gutters (`px-4 sm:px-6 lg:px-8`) and section spacing; body text ≥16px with 1.5–1.7 line height; add `.status-badge` utility; preserve skip link and reduced-motion rules.
**Acceptance:** one accent, no Inter in page UI, no horizontal overflow at 320/375/414/768/1024/1440px; ≥44px touch targets; reduced motion still respected.  
**Verify:** browser screenshots at all six widths.

### T3 — Harden header and footer navigation
**Files:** `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`.  
**Actions:** close mobile menu on route change and Escape; return focus to the toggle; keep `aria-expanded`/`aria-controls`; visible focus states; footer wraps cleanly at 320px; use the generated monogram and icon set; declared mobile collapse. Do **not** add both GitHub identities here — that is deferred PRD cleanup.  
**Nav treatment:** fixed centred glass pill with a 1px outline; nav links and toggle stay 12px, the pill is the sole 999px exception; the mobile dropdown opens below it with unchanged ARIA, Escape, route-change and focus-return behaviour.
**Acceptance:** mouse, touch and keyboard paths open/close reliably; no focus trap; `aria-current="page"` on active link.  
**Verify:** keyboard-only pass (Tab, Enter, Escape) in browser.

### T4 — Generate brand asset kit
**Files:** `public/assets/**` (new), `docs/designs/stitch-prompts.md` slot table updated with real filenames.  
**Actions:** confirm an allowed Higgsfield path; generate hero dormant/live grades, section plate, profile portrait, profile-card monogram, one icon set, monogram and favicon set, OG card, cover and 404 artwork via MCP; download into `public/assets/`; keep rejects out of `public/`; reference every file from a route or component.
**Acceptance:** all slots filled and no final deploy; one coherent grade; no watermark or model-rendered text; hero art ≥1500px wide.  
**Verify:** batch coherence check, then `ls public/assets` against the prompt slot table.  
**Guard:** if `higgsfield auth login` is required and MCP is unavailable, or no allowed generation path exists, stop and ask the human. A `only_mcp_usage_on_trial_is_available` CLI error means use MCP, not a stop. Never substitute CSS-only visuals and never spoof an MCP client header to bypass the trial restriction.

### T5 — Extend content model and upgrade ProjectCard
**Files:** `src/content/projects.ts`, `src/components/ProjectCard.tsx`.  
**Actions:** apply the exact `Project` type from PRD §7.4 — `categories?: ProjectCategory[]`, `featured?: boolean`, `proofLinks?`, `screenshots?` — so current entries still compile. Add all 11 strong projects from PRD §7.5 with verified URLs only. Mark the first three `featured: true` in order **Straina → StokvelOS → Riverside Community Hub**. Render the status badge with its existing treatment, category labels with the tag treatment, and technology badges using shadcn `Badge`; keep `Badge` out of status and category treatments. Render optional `proofLinks` and optional screenshot slot via `next/image` with `sizes` and meaningful alt text from the optional `screenshotAlt` field, falling back to a project-named alt; published screenshots use 1200x887 crops so intrinsic dimensions match the file. Keep `h-full` and `mt-auto` link row for aligned grids. Generated icons hidden with `aria-hidden="true"`. Each card is its own component instance, not a shared utility class.
**Acceptance:** all 11 records typecheck; featured order correct; no fabricated links; readable from 320px up; external links use `target="_blank" rel="noreferrer"`.  
**Verify:** `npm run typecheck` and browser screenshots at mobile and desktop.

### T6 — Projects page with filtering
**Files:** `src/components/ProjectsExplorer.tsx` (new, `"use client"`), `src/app/projects/page.tsx`.  
**Actions:** move the grid into the explorer; filter chips: All, Featured, Team, Capstone, Frontend, Backend, Mobile, AI; `useState` + `useMemo`; `aria-pressed` on chips; result count in `aria-live="polite"`; composed empty state; 1/2/3-column grid; `:active` scale and transform-only filter transition; apply the low-opacity section plate. On chip change to a filter with results, show a ~180ms card-shaped skeleton that reserves the real card row height in the same grid via a pending/committed filter split with a cleared-on-unmount timer; commit zero-match filters immediately; set `aria-busy` on the grid and an `sr-only` `"Loading projects"` status, keep count and empty state on the committed filter, and drop the shimmer under reduced motion. URL query sync only if it stays simple.
**Acceptance:** filtering works by mouse and keyboard, count updates, no page reload, featured order preserved in "All".  
**Verify:** keyboard pass + `npm run check`.

### T7 — Home featured section and signature motion
**Files:** `src/app/page.tsx`, hero component (new if needed).  
**Actions:** show the three `featured` projects from T5 (not a hard-coded slice of 2) in a 2-column asymmetric grid with the first spanning both columns; build the hero with exactly four text elements, the generated grade pair and `"B2 grade-shift"` (cursor spotlight on desktop, scroll-linked grade on mobile); headline build fires on mount over 900ms with a 180ms second-line delay; show the profile portrait and small decorative monogram in the profile card; `prefers-reduced-motion` shows the static live grade; CTA buttons wrap at 320px with one label per intent; keep the "How I work" section as a vertical rhythm list, not three equal cards; keep the single eyebrow. On desktop, widen the right profile track to fit the role line naturally on one line and vertically centre the card against the primary copy.
**Acceptance:** three featured cards first, one signature effect, no opacity-to-zero reveals, no overflow, `"View projects"` reaches `/projects`.  
**Verify:** screenshots at 320/375/414/768/1024/1440px with and without reduced motion; confirm the role line stays on one line at 1024 and 1440px.

### T8 — About, Contact, 404 and metadata
**Files:** `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/not-found.tsx` (new), `src/app/layout.tsx` metadata, `public/assets/site.webmanifest`.  
**Actions:** responsive stacking for the About portrait, focus rows/toolkit/links; keep current 9-chip toolkit (expansion deferred); add on-brand 404 with generated artwork and link home; unify CTA labels to `"View projects"`, `"Get in touch"`, `"Open GitHub"`, `"Open LinkedIn"`; wire OG card, cover, favicon set, `theme-color` and full social block; confirm one `<h1>` and correct metadata per route.
**Acceptance:** every route clean at all six widths; 404 styled and reachable; no em/en-dashes in visible copy; one radius scale plus nav pill exception; real absolute image URLs.
**Verify:** visit all routes in browser and inspect `<head>`.

### T9 — Functional, craft and build verification
**Files:** none (plus small fixes from T2–T8).  
**Actions:** `npm run check`; `npm run dev` then browser-test every route at all six widths; test nav, filter (including rapid chip changes, `aria-busy`, status announcement and reduced motion), keyboard focus, hero motion and all links; `npm run build && npm run start` smoke test; deploy and confirm production URL HTTP 200. Record LCP/CLS observations if browser tooling exposes them. Run the craft gate checklist from the Stitch prompts: dash ban, CTA labels, eyebrow ration, no equal-card row, radius, one accent, Satoshi/JetBrains Mono, assets, motion, declared mobile collapse. Screenshots here are **verification artefacts**, not final portfolio image assets.
**Acceptance:** every PRD §10 criterion passes, including recorded LCP/CLS observations where browser tooling supports them; craft checklist green; no console errors.  
**Result (2026-11-25):** all functional, craft, accessibility, build and deployment checks passed. CLS measured 0.0000. LCP exceeded 2.5s in this headless environment and remains unverified against the target; see the PRD §10 verification record before treating that criterion as complete.  
**Result (2026-11-28, LCP lab evidence):** the LCP element is the preloaded hero image and no LCP-element defect was found; see the PRD LCP lab verification record. The verification host has 2 cores at load ~12, so throttled values are host-bound. Field LCP is a Speed Insights Plus metric and needs a Pro plan, so the target stays unconfirmed on the free tier.  
**Verify:** screenshots + `curl -I` on live URL.

### T10 — Shipped post-launch slice: shadcn/ui + lucide-react
**Files:** `components.json`, `src/components/ui/*`, `src/app/globals.css`, `package.json`.
**Decision:** React needs no addition, it is already present. shadcn/ui stayed optional through T9 because the existing cards, buttons and badges were simple and already Tailwind-styled. After explicit approval, activation verified the v4 registry style in `components.json`, mapped shadcn CSS variables to existing `@theme` tokens and copied only `button` and `badge`. Decorative `lucide-react` icons use `aria-hidden="true"`, brand SVGs stay the default and the two icon sets never share a visual zone at T10. T11 later amended the badge zone for conceptual technology labels. Rerun `npm run check` on Node 26 and all breakpoints after activation.
**Acceptance:** no token conflict, no layout regression, CI still green, bundle impact reviewed.  
**Verify:** full T9 pass again after the slice.  
**Guard:** this slice was never required for launch. It is shipped and recorded in all three docs; expanding it requires a new scope decision.
**Result (2026-11-25):** shipped after explicit user approval. `components.json` uses the Tailwind v4 registry style with an empty config path. Only `badge` and `button` were copied into `src/components/ui/*`; shadcn variables map to the existing `@theme` tokens. The Toolkit uses nine local brand SVGs with visible labels and `aria-hidden`; at T10, `lucide-react` appeared only as the selected-filter `Check` in the functional project-filter zone and was never mixed into the Toolkit or external-link icons. T11 amended that scope for conceptual technology badges. Full verification was rerun after activation. Bundle review: `/projects` moved from 2.24 kB and 110 kB First Load JS to 14.6 kB and 123 kB because the filter uses the shadcn button and Lucide; `/about` stayed at 178 B and 112 kB; shared JS stayed at 103 kB.

### T11 — Post-launch slice: technology badge icons
**Files:** `package.json`, `package-lock.json`, `public/assets/icons/stacks/*`, `src/lib/stack-icons.ts`, `src/components/StackIcon.tsx`, `src/app/about/page.tsx`, `src/components/ProjectCard.tsx`, `docs/*`.
**Decision:** after explicit user approval, `simple-icons` was added as a dev-only source for missing brand SVGs and the existing `lucide-react` dependency supplies glyphs for seven conceptual labels. The nine existing Toolkit icons stay brand SVGs, the About visual zone stays library-free, and both icon kinds remain decorative with visible text labels.
**Acceptance:** every technology label has an icon or no icon safely falls back to text; no new accent colour, radius, runtime dependency or layout overflow; ARIA and keyboard behaviour unchanged.
**Verify:** `npm run check`, responsive pass at 320/375/414/768/1024/1440px, filter/skeleton regression pass, and two-axis review.
**Result (2026-11-28):** shipped as PR #23. `simple-icons` 15.0.0 is dev-only; 11 brand SVGs were generated into `public/assets/icons/stacks/` in the existing `#EEF1F6` palette. `src/lib/stack-icons.ts` is the shared registry and `src/components/StackIcon.tsx` renders either kind with `aria-hidden`. Project cards and the About toolkit consume the same registry. `npm run check` passed on Node 26.13.1: ESLint clean, `tsc --noEmit` clean and `next build` generated 7 static pages. First Load JS: `/projects` 125 kB, `/about` 113 kB, shared 103 kB.

### T12 — Home positioning slice
**Files:** `src/components/Hero.tsx`, `src/app/page.tsx`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** after explicit user confirmation, the Home hero leads with `"AI-augmented software engineer"` and one plain line about building AI-integrated software; the old Home framing is retired here, while About copy stays untouched until its own PR. The hero CTA row gains `"Open LinkedIn"` as its own external-link intent beside `"View projects"` and `"Get in touch"`. The three existing principle rows are rewritten in the same voice. Palette, Satoshi/JetBrains Mono, four routes, nav and the toolkit badge treatment are unchanged.
**Acceptance:** no new dependency, no new page or section, no em/en-dashes in visible copy, external link reuses the shipped external-link icon with `rel="noreferrer"` and a screen-reader-only new-tab cue, one label per CTA intent, and no horizontal overflow at 320px.
**Verify:** `npm run check`, six-width browser pass on `/`, keyboard focus on all three CTAs, and two-axis review.
**Result (2026-11-28):** shipped as PR #25. All three hero CTAs were keyboard focusable at six widths with no horizontal overflow, and CI `check` passed before squash merge.

### T13 — Projects evidence slice
**Files:** `src/content/projects.ts`, `src/components/ProjectsExplorer.tsx`, `src/app/projects/page.tsx`, `public/assets/screenshots/*`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** after explicit user confirmation, `/projects` gains one Evidence section for real, captioned screens. Screens are supplied for currently listed projects; per-project content corrections remain in the user-led backlog. The StokvelOS organiser home fills the existing card screenshot slot and the contributions ledger appears in the Evidence figure with a caption that states what it proves.
**Acceptance:** no new dependency or route, no invented screenshot or claim, no private or real user data in any published image, no em/en-dashes in visible copy, explorer count and empty copy rewritten in the agreed voice, and no horizontal overflow at 320px. Straina's role and highlights list only verifiable feature work and PR #66; the CI, deploy and release ownership claim is removed. The shared card preview is allowed to appear on Home's featured StokvelOS card; no Home source file changes.
**Verify:** `npm run check`, six-width browser pass on `/projects`, keyboard filter pass, screenshot text review with OCR, and two-axis review.

**Result (2026-11-28):** shipped as PR #26. CI `check` passed, OCR confirmed demo-only screen text, no horizontal overflow appeared at six widths, and the keyboard filter pass kept the singular and plural count forms correct.

### T14 — Contact email and LinkedIn links
**Files:** `src/app/contact/page.tsx`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** `/contact` gains an email card and a LinkedIn card ahead of the existing GitHub and current-work cards. Email becomes the stated quickest channel. The exact strings are `Thamironeo.sithole@gmail.com` and `https://www.linkedin.com/in/thami-sithole-71566b143/`. CTA labels stay `"View projects"`, `"Get in touch"`, `"Open GitHub"` and `"Open LinkedIn"`; the dual-GitHub identity cleanup and the Footer remain deferred.
**Acceptance:** no new dependency, route, nav change, palette or font change; no change to Home, About, Projects, Footer or 404; no em/en-dashes in visible copy; external cards announce the new tab to screen readers; no horizontal overflow at 320px.
**Verify:** `npm run check`, six-width browser pass on `/contact`, keyboard pass over all four link cards and external targets, plus two-axis review.

**Result (2026-11-28):** shipped as PR #27. CI `check` passed, all five in-page links were keyboard-focusable at six widths with no horizontal overflow, and the exact strings and CTA labels matched the S4 prompt.

### T15 — About intro and Straina claim correction
**Files:** `src/app/about/page.tsx`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** after explicit user approval of the exact wording, `/about` leads with `"I am an AI-augmented software engineer building products end to end."` and the approved three-paragraph first-person note. That heading and those paragraphs are exempt from the §7.1 headline and subtext word caps, as recorded in S3. The stale Straina CI, deployment and release ownership claim is removed from the intro and from S3. Toolkit chips stay icon and label; the aborted icon-only restyle is not revived.
**Acceptance:** the approved note is used verbatim; no unverifiable Straina ownership claim remains on `/about`; no new dependency, route, nav, palette or font change; no change to Home, Projects, Contact, Footer or 404; no em/en-dashes in visible copy; no horizontal overflow at 320px.
**Verify:** `npm run check`, six-width browser pass on `/about`, keyboard pass over the GitHub and projects links, plus two-axis review.

**Result (2026-11-29):** shipped as PR #28. CI `check` passed, the approved heading and three paragraphs matched exactly at six widths, all nine toolkit icon-and-label chips were intact, and no horizontal overflow appeared.

### T16 — Footer email and LinkedIn links
**Files:** `src/components/SiteFooter.tsx`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** the shared `SiteFooter` gains `"Get in touch"` with `mailto:Thamironeo.sithole@gmail.com` and `"Open LinkedIn"` with `https://www.linkedin.com/in/thami-sithole-71566b143/`, placed after `"Contact"` and before the existing `"Open GitHub"` link. No CTA label changes or second profile switcher.
**Acceptance:** the exact email and LinkedIn destinations match `/contact`; the four existing footer labels stay unchanged; the LinkedIn link announces the new tab to screen readers; no new dependency, route, palette or font change; no horizontal overflow at 320px on any route.
**Verify:** `npm run check`, six-width browser pass on `/`, 320px pass on `/about`, `/projects`, `/contact` and `/not-found`, keyboard pass over all six footer links, and two-axis review.

**Result (2026-11-29):** shipped as PR #29. CI `check` passed, the exact destinations and six labels were confirmed at six widths on `/` and at 320px on every route, and all footer links were keyboard-focusable.

### T17 — 404 copy

**Files:** `src/app/not-found.tsx`, `docs/PRD.md`, `docs/designs/stitch-prompts.md`, this plan.
**Decision:** `/not-found` replaces the playful heading and explanation with `"This page is not available."` and `"The address may have moved or never existed. Return home or look through the work instead."` The generated artwork, `"View projects"` and `"Home"` links, shared header and footer stay unchanged.
**Acceptance:** the exact copy is used; no new route, dependency, palette or font change; no change to Home, About, Projects, Contact or Footer; no em/en-dashes in visible copy; no horizontal overflow at 320px.
**Verify:** `npm run check`, six-width browser pass on `/not-found`, keyboard pass over both CTA links, and two-axis review.

**Result (2026-11-29):** shipped as PR #30. CI `check` passed, exact heading and explanation were confirmed at six widths with no overflow, both CTA links were keyboard-focusable, and the artwork loaded at every width.

---

## 8. Risks and mitigations

- **Broken/stale links** — accuracy is deferred; use verified URLs only, never invent them.
- **Repository history** — tracked on GitHub with a local `main`; PRs use reviewed branches, required CI and branch protection.
- **Higgsfield CLI trial restriction** — CLI is authenticated with a workspace selected, but trial jobs are MCP-only; use the connected MCP path, which already produced the full brand kit. Ask the human only if neither path is available. No CSS-only substitutes and no header spoofing.
- **Tailwind v4** — verify utilities against v4, not v3 habits.
- **Hydration/focus** — header, filter and hero grade-shift are the only client islands; test all with keyboard.
- **Paid browser resources** — ephemeral boxes only; no keep-alive/paid add-ons.
- **Scope creep** — no backend, CMS, auth, analytics, blog, per-project truth fixes, scroll-scrub journey, or shadcn/ui in T0–T9.

---

## 9. Definition of done

- `npm run lint`, `npm run typecheck`, `npm run build` green on Node 26.
- CI green on a PR; Vercel production deploy returns HTTP 200.
- No horizontal overflow at 320/375/414/768/1024/1440px on any route.
- Mobile nav and project filter work with mouse, touch and keyboard.
- All 11 strong projects render from one content file; the featured three appear first.
- Craft gates pass: one accent, generated assets and icons, one signature motion effect with reduced-motion fallback, no em/en-dashes, one CTA label per intent, one 12px radius scale with the fixed nav pill as sole exception, declared mobile collapse.
- T10 shadcn `badge`/`button`, mapped tokens, brand Toolkit SVGs and the Lucide filter check are shipped; T11 adds Lucide only for conceptual project technology badges; T12 adds the AI-augmented role line and the `"Open LinkedIn"` CTA on Home only; T13 adds captioned StokvelOS screen evidence and corrects the Straina role on Projects only; T14 adds email and LinkedIn cards on Contact only; T15 adds the approved first-person intro and closes the Straina claim on About only; T16 adds email and LinkedIn links to the shared footer; T17 tightens the 404 copy without adding a new action.
- No secrets/`.env` in the repo; all three docs are approved and tracked on `main`.

---

## 10. Cross-document coverage map (PRD ↔ plan ↔ prompts)

| PRD section / requirement | Covered by | Notes |
|---|---|---|
| §1 Vision — responsive, fast, single source, crafted visual language | T2, T4, T5, T7, T9 | Performance targets measured in T9; craft in Style Guide and T4/T7/T9 |
| §2 Problem — layout, cards, build, generic visual language | T2, T5, T9; T4 for asset refresh | Accuracy fixes stay deferred |
| §3 Audience — mobile/laptop scanning | T2, T6, T7, T9 | Breakpoint screenshots at both sizes |
| §4 Goals — responsive, navigation, filtering, check green, 11 projects, a11y, craft | T2, T3, T4, T6, T7, T9 | Every goal has a task and a verification |
| §5 Non-goals / deferred cleanup | T4/T8 (explicitly excluded) | Deferred items listed in PRD are not silently implemented |
| §5 Straina attribution correction | T13, T15 | Closed on `/projects` in T13 after git-history review; the same claim on `/about` and in S3 closes in T15 |
| §5 in-scope craft refresh | T2, T4, T5, T7, T8, T9, T12 | Palette, fonts, icons, assets, motion, CTA copy |
| §5 design-system decision | T10 | Shipped post-launch, mirrored in PRD §5, prompts Style Guide and Modals |
| §6 IA — four routes, header behaviour, home, projects, about, contact, footer, 404 | T3, T6, T7, T8 | Footer dual-GitHub links remain deferred |
| §6 Footer links — email and LinkedIn beside key links | T16 | Exact destinations match `/contact`; existing labels and header unchanged |
| §6 404 copy — plain heading and short explanation | T17 | Exact copy; artwork, header, footer and both CTA labels unchanged |
| §6 Home positioning — AI-augmented role line, LinkedIn CTA, personal principles | T12 | Home only; About framing was updated later in T15 |
| §6 About intro — approved first-person note and role line | T15 | Exact user-approved wording; toolkit chips stay icon and label |
| §6 Contact links — email, LinkedIn, GitHub and current work | T14 | Exact strings; CTA labels unchanged; dual-GitHub identities stay deferred |
| §7.1 Breakpoints, typography, radius, mobile collapse | T2, T3, T7, T9 | Six tested widths; Satoshi + JetBrains Mono; 12px radius, nav pill exception |
| §7.2 Cards, filter categories, featured order, asymmetric featured grid | T4, T5, T6, T7 | Categories arrays; `featured` boolean; no equal-card row |
| §7.2 Evidence section, caption rules and rewritten explorer copy | T13 | Real StokvelOS screens only; no empty placeholders for deferred projects |
| §7.3 Accessibility, alt text, reduced motion, mount-safe motion | T2, T3, T5, T6, T7, T8, T9 | Skip link preserved in T2; B2 fallback in T7 |
| §7.4 Content model | T5 | Exact PRD type; no extra required fields |
| §7.5 Project inventory | T5 | All 11 entries, verified URLs only |
| §8 Engineering/build/CI/secrets, fonts, generated assets | T0, T1, T2, T4, T9 | Tokens refreshed; Higgsfield MCP is an asset tool only; branch protection is a GitHub setting |
| §9 Rollout steps 1–9 | T2, T3, T5, T4, T6, T7, T9 | Step 4 asset generation is T4; step 9 is T10 |
| §10 Acceptance criteria | T9 | Checklist owned by T9 |
| §11 Open decisions — `/skills`, labels, PRD visibility, T10 | Section 9 + PRD §11 | CTA labels closed in v1.3 and amended in v1.6; others left open intentionally |
| §13 shipped record | §12 | PR history and verification anchors |

**Gap check:** every PRD requirement maps to at least one task with an acceptance criterion. Every task maps back to a PRD section. T10 to T17 are shipped with identical scope in all three documents; no slice is pending.

---

## 11. Maintenance rule

If any of the three documents changes, update the others in the same edit session:

1. New requirement → add to PRD section, then add/mark a task here and in the coverage map, and reflect it in the Stitch prompts.
2. Task scope removed → remove or mark it in PRD too, and remove the corresponding design detail from the prompts.
3. Shipped slice → keep it marked shipped in all three documents and in the definition of done; expansion needs a new scope decision.
4. Generated asset added, changed or removed → update the prompt slot table and T4.


## 11.x T18 — Riverside Community Hub screenshots and Evidence (2026-12-08)

**Goal:** add real, safe Riverside Community Hub screenshots for the project preview and Projects Evidence.

**Files**
- `src/content/projects.ts`
- `src/app/projects/page.tsx`
- `public/assets/screenshots/riverside-community-hub-home.webp`
- `public/assets/screenshots/riverside-community-hub-staff.webp`
- `docs/PRD.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/designs/stitch-prompts.md`

**What was done**
- Captured the local Riverside frontend (`/` and `/staff`) with Playwright against a disposable mocked API/session. No production data, no real users, no credentials, no secrets, no private repo content.
- Exported 1200x887 WebP screenshots (stripped metadata) for project preview and Evidence.
- Wired `riverside-community-hub-home.webp` as Riverside `screenshots[0]`/`screenshotAlt` in `src/content/projects.ts`.
- Added a Riverside `Evidence` figure in `src/app/projects/page.tsx` with caption limited to visible proof (pending booking queue with approve/reject actions).

**Verify**
- `npm run check` (lint, typecheck, build) — pass.
- `git diff --check` — pass.
- Browser QA: `/` and `/projects` checked at 320/375/414/768/1024/1440 for image load, no overflow, and correct alt/caption.

**Notes**
- Source was the real Riverside Community Hub app UI rendered locally; mock data used only to avoid production/real-user exposure and to make the capture deterministic.
- Straina screenshots shipped in PR #33; opengradeloop current-state screenshots are recorded under T20 below. Remaining per-project content corrections stay in the user-led backlog.

## 11.y T20 — opengradeloop current-state update and evidence (2026-12-15)

**Goal:** replace the stale project entry with the current opengradeloop product state, links, and clear PNG evidence.

**Files**
- `src/content/projects.ts`, `src/app/projects/page.tsx`, `src/app/about/page.tsx`, `src/lib/stack-icons.ts`
- `public/assets/screenshots/opengradeloop-dashboard.png`, `public/assets/screenshots/opengradeloop-mastery.png`, `public/assets/screenshots/opengradeloop-tutor.png`
- `docs/PRD.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/designs/stitch-prompts.md`

**What was done**
- Renamed the project to the current brand casing `opengradeloop` and updated summary, problem, role, stack, highlights, status, and links from the OpenGradeLoop repo and deployment configuration. Live frontend is `https://frontend-rose-seven-61.vercel.app/`; repo is `https://github.com/ThamiRoneo/opengradeloop`.
- Captured real OpenGradeLoop frontend UI from `origin/main` (`97ef8df`; tree identical to `711eb26`) in local demo mode with Playwright route interception and deterministic synthetic demo data. No production account, real user data, credentials, or secrets are shown.
- Exported direct PNG screenshots: dashboard/mastery at 2880x2128 (1440x1064 viewport, DSF 2) and tutor at 2400x1774 (1200x887 viewport, DSF 2). Wired the dashboard as the card preview and mastery/tutor as Evidence figures with captions limited to visible proof.
- Replaced the single About-page proper noun with `opengradeloop`; approach, route structure, and shared card layout unchanged.

**Verify**
- `npm run lint`, `npm run typecheck`, and `npm run build` passed (first build attempt hit a transient Google Fonts fetch timeout; retry passed).
- Browser QA on `/projects` and `/about`.
- PNG dimension/file checks and OCR spot checks for current brand and screen labels.

**Notes**
- Demo-mode banner and sample scores are visible in the captures; captions do not claim production learner data.
- Stack wording uses Gemini from the repo README and Render blueprint, which configure Gemini models behind an OpenAI-compatible endpoint.

## 11.z T21a — Slice 1: tutor retake and Riverside PNG refresh (2026-12-15)

**Goal:** retake the opengradeloop tutor Evidence with the same example on the latest source, and replace Riverside WebP screenshots with fully rendered high-resolution PNGs.

**Files**
- `src/content/projects.ts`, `src/app/projects/page.tsx`
- `public/assets/screenshots/opengradeloop-tutor.png`, `public/assets/screenshots/riverside-community-hub-home.png`, `public/assets/screenshots/riverside-community-hub-staff.png`
- `docs/PRD.md`, `docs/IMPLEMENTATION_PLAN.md`

**What was done**
- Recaptured opengradeloop dashboard, mastery, and tutor from local `origin/main` (`e92ba88`) in demo mode with the same synthetic API data and the same tutor example. Dashboard/mastery bytes are unchanged; the tutor PNG is new at 2880x2128 with KaTeX-typeset visual labels. Updated the tutor Evidence dimensions to match.
- Recaptured Riverside home and staff from local `origin/main` (`6c8f745`) at 2880x2128 PNG. Capture waited for the full page to render: all images complete, sections scrolled through, fonts ready, then screenshot. Home is the signed-out public view; staff uses a disposable mocked session/API with synthetic demo data only.
- Updated Riverside status to Live app and highlights to verified programme, booking, campaign, staff queue, and inventory features. Removed the two Riverside WebP files.

**Verify**
- `npm run check` passed.
- Rendered `/projects` HTML contains the new PNG paths and no Riverside WebP paths; direct PNG URLs return HTTP 200.
- Source PNGs visually inspected at full size.

## 12. Shipped record

The canonical PR table is in [`docs/PRD.md` §13](./PRD.md#13-shipped-record). It is the single source for PR scope and merge results; do not duplicate it here.

Verification anchors: local `npm run check` on the final docs tree, CI `check` green on landed PRs, squash merges into `main`, and six-width browser checks recorded for hero, profile card, pill nav and T10 invariants. LCP remains unconfirmed and environment-bound as recorded in the PRD LCP lab verification record.

---
Related: [`docs/PRD.md`](./PRD.md) · [`docs/designs/stitch-prompts.md`](./designs/stitch-prompts.md) · [[Home]]
