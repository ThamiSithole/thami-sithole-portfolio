# PRD — Thami Sithole Portfolio (v1.13)

**Status:** v1.14 in review · **Owner:** Thami Sithole · **Date:** 2026-12-08 · **Supersedes:** v1.13
**Companion:** [`docs/IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) v1.12

> **Scope reset:** this pass is about a fully responsive, functional, reliably building portfolio. All strong projects are in scope as content. Per-project accuracy fixes are a later backlog item, not a blocker.  
> **Craft refresh (v1.3):** the higgsfield-websites design recipe now applies to the Stitch prompts. This changes the palette, type pairing, icon set, motion and CTA copy, and adds generated visual assets. These are in scope and mirrored in the plan.  
> Every version through PR #30 was approved, tracked and shipped on `main`. No slice is in review. Per-project content corrections stay in the user-led backlog.
> **Doc parity rule:** any scope change here must be mirrored in the implementation plan, and vice versa.

## 1. Vision

A responsive, fast, static portfolio that works cleanly on any device and builds reliably from a single content source. It presents the full body of strong work while staying easy to maintain. Its visual language is a single-accent, asset-led design that reads as crafted rather than templated.

## 2. Problem (scoped to this pass)

Recorded as the pre-build problem statement; shipped scope is in §10 and §13.

- Layout and navigation were not yet verified across small phones, tablets and wide desktop widths.
- Project cards needed consistent responsive behaviour, accessible interaction and working links.
- Build, CI and deployment had to be green and repeatable on the same Node version Vercel uses.
- The content file was a starting point; it needed to represent the full set of strong projects. Accuracy corrections to individual projects remain a user-led backlog item.
- The existing cyan and violet palette, Inter display type and CSS-only marks read as generic and conflicted with the craft standard adopted in v1.3.

## 3. Audience

- **Primary:** junior-dev recruiters/hiring managers scanning on phones and laptops.
- **Secondary:** capstone assessors, peers and collaborators.
- **Job to be done:** "Show me what they built, let me browse it comfortably on my device, and let me verify it with one click."

## 4. Goals & success metrics

- Fully responsive from **320px to 1440px+** with no horizontal overflow at any tested width.
- Working route navigation, mobile menu, project links and category filtering.
- `npm run check` (lint → typecheck → build) green on **Node 26**; CI and Vercel deploy repeatable.
- All strong projects representable in `src/content/projects.ts`, with the top three surfaced first.
- Performance targets: LCP < 2.5s, CLS < 0.1, optimised images, minimal client-side JS.
- Accessibility: semantic landmarks, visible focus, ≥44px touch targets, reduced-motion support.
- Craft: one accent, generated icon and visual assets, one signature motion effect, no em-dashes in visible copy, one label per CTA intent.

## 5. Non-goals and deferred work

**Not in this pass:** backend, CMS, auth, analytics, blog, comments, secrets in the repo.

**Deferred to user-led cleanup later (does not block responsive/build work):**
- Fix broken Indlela repo link (`indlela-app` → `indlela-mvp`).
- Update stale StokvelOS status and merge [PR #43](https://github.com/ThamiSithole/stokvelos/pull/43).
- Expand the `/about` toolkit beyond 9 chips. Currently listed project screenshots are in scope; per-project content corrections remain in the user-led backlog. StokvelOS screens shipped in T13 as PR #26. The generated brand assets in v1.3 are not per-project screenshots.
- Link both GitHub accounts (`ThamiSithole` and `ThamiRoneo`) and the Straina PR.
- Add a dedicated `/skills` route if needed later; skills stay in `/about` for this pass.

**Closed across the site in T15 (2026-11-29):** T13 closed the `/projects` wording with verifiable feature work and PR #66 after git-history review showed the CI, deploy and release files were authored by another team member. T15 removes the stale ownership claim from the `/about` intro and its S3 prompt; About now mentions Straina only as a team build.

**Riverside evidence (T18, 2026-12-08):** Riverside Community Hub now shows a real home-page preview on its project card and a real staff-dashboard screen in `Evidence`. Screens were captured from the local Riverside frontend against a disposable mocked API/session (no production data, no real user data, no secrets, no credentials in frame). Straina screenshots shipped in PR #33 and opengradeloop current-state screenshots ship in the T20 update; remaining per-project content corrections stay in the user-led backlog.

**In scope from v1.3 (higgsfield-websites craft lens, applied to Stitch prompts and implementation):**
- Replace the near-black plus cyan/violet two-accent scheme with one slate base and one coral accent.
- Replace Inter display with Satoshi for display/body and JetBrains Mono for labels, loaded locally where possible.
- Replace CSS arrow/menu marks with one generated icon set in the brand palette.
- Generate a hero grade pair, section plate, profile portrait, profile-card monogram, monogram/favicon kit, OG card, cover and 404 artwork via an allowed Higgsfield path (MCP on this account). These are brand assets, not per-project screenshots.
- Add one signature `"B2 grade-shift"` hero interaction in non-animated mode, with a `prefers-reduced-motion` static fallback. No scroll-scrub journey.
- Rewrite visible copy to remove em/en-dashes and unify CTA labels: `"View projects"`, `"Get in touch"`, `"Open GitHub"`, `"Open LinkedIn"`.
- Apply eyebrow ration, a 12px radius scale with the fixed nav pill as the sole exception, declared mobile collapse and bespoke CTA garments.

**Shipped design-system slice (plan T10, 2026-11-25):** shadcn/ui is enabled with two copy-in primitives, `badge` and `button`, in `src/components/ui/*`. `components.json` uses the Tailwind v4 style with an empty config path, and the shadcn CSS variables in `globals.css` map back to the existing `@theme` tokens so the one accent, slate base, fonts and 12px radius stay authoritative outside the nav pill exception. Toolkit items use one local brand SVG icon per stack, decorative with `aria-hidden`, beside a visible text label. At T10, `lucide-react` was limited to a decorative `Check` in the functional project-filter buttons, also hidden from screen readers, and never mixed into the Toolkit or external-link icon zone. T11 later added the conceptual badge exception recorded below. React was already present through Next.js 15 + React 19 and was not added again.

**Technology badge icons (2026-11-28):** project technology badges and the About toolkit share one label-to-icon registry. Brand-backed labels use local SVGs generated from `simple-icons` (dev dependency only, CC0-1.0) in the existing brand palette. Conceptual labels without a brand mark use decorative `lucide-react` glyphs hidden from screen readers. The visible text label remains authoritative, both icon kinds stay `aria-hidden`, and the external-link icon zone is unchanged.

The content model must be able to hold all deferred corrections when they arrive, without a redesign.

## 6. Information architecture & navigation

Keep the four existing routes: `/`, `/about`, `/projects`, `/contact`.

- **Header:** fixed, horizontally centred glass pill with a 1px outline; name/logo, desktop nav links and mobile toggle sit inside it. The mobile dropdown opens in a glass panel below the pill; toggle keeps `aria-expanded`/`aria-controls`, closes on route change and Escape, and returns focus to the toggle.
- **Home:** intro, featured projects (first three), working principles, clear "View projects" link. Hero uses the generated grade pair and one signature motion effect, with the profile card docked to its right edge on desktop, wide enough for the role line on one line and vertically centered against the primary copy, and stacked inside the card below the primary copy on smaller screens. The card shows the profile portrait and a small decorative monogram. The hero leads with an "AI-augmented software engineer" role line and a plain sentence about building AI-integrated software, and its CTA row adds "Open LinkedIn" alongside "View projects" and "Get in touch".
- **Projects:** full project grid with category filter, status badges and shadcn technology badges with local brand or decorative lucide icons on each card. Featured projects can show a real screenshot preview. The `Evidence` section shows real captioned screens from work that can be shown publicly, including StokvelOS and Riverside Community Hub.
- **About:** background, focus areas, toolkit, GitHub links, and the same profile portrait in the intro. The intro leads with the approved first-person note and an AI-augmented software engineer role line; the toolkit stays icon and label.
- **Contact:** email, LinkedIn, GitHub and current work links. Email is the primary contact channel. The link cards use the agreed CTA labels, with the exact strings `Thamironeo.sithole@gmail.com` and `https://www.linkedin.com/in/thami-sithole-71566b143/`. External cards carry a screen-reader new-tab cue; the dual-GitHub identity cleanup stays deferred.
- **Footer:** repeat key links, the ThamiRoneo profile CTA and repository links where relevant. T16 adds `"Get in touch"` and `"Open LinkedIn"` beside the existing `"About"`, `"Projects"`, `"Contact"` and `"Open GitHub"` links, using the same exact email and LinkedIn URLs as `/contact`. No second profile switcher was added and no CTA label changes.
- **404:** simple, on-brand not-found page with generated artwork, a plain heading and short explanation, and the existing `"View projects"` and `"Home"` links. T17 tightens the copy without adding a new action or changing the artwork.

## 7. Responsive & functional requirements

### 7.1 Breakpoints and layout

| Range | Layout |
|---|---|
| 320–639px (mobile) | Single column, stacked cards, full-width touch-friendly controls |
| 640–1023px (tablet) | Two-column project grid, wider container gutters |
| 1024–1439px (desktop) | Three-column grid, max container ~1200px |
| 1440px+ (wide) | Centered container, no stretched text or cards |

- Fluid type with `clamp()` for headings; body text ≥16px with 1.5–1.7 line height and max 65 characters per line.
- Satoshi for display and body; JetBrains Mono for uppercase eyebrows, category labels, technology badges and numeric counts. Inter is not used in page UI.
- One corner radius: 12px on cards, badges, inputs and controls. The fixed header nav pill is the only 999px exception; no other mixed radii.
- 8pt spacing scale; consistent card padding and gaps at every breakpoint.
- Every multi-column section declares its below-640px collapse behaviour explicitly.
- Headline at most 8 words and two desktop lines; subtext at most 25 words. The user-approved About intro in T15 is an explicit exception: its heading and three paragraphs ship verbatim despite exceeding those caps.
- No horizontal scroll at 320, 375, 414, 768, 1024 or 1440px.

### 7.2 Project cards and filtering

- One `Project` record renders identically on home and `/projects` using the same `ProjectCard` component.
- Card contents: eyebrow, status badge, category labels, name, summary, problem, role, highlights, shadcn technology badges, live/repo/PR links.
- Desktop project grid is 1/2/3 columns at mobile/tablet/desktop. Home arranges the three featured cards in a 2-column asymmetric grid with the first spanning both columns. No three equal feature cards in a row.
- Filter categories: **All, Featured, Team, Capstone, Frontend, Backend, Mobile, AI**. Filtering is client-side, keyboard accessible and updates results without a page reload. Chip selection is a transform-only transition with an `:active` scale of 0.98. A chip change to a filter with results shows a ~180ms card-shaped skeleton that reserves the real card row height in the same grid, with a token-based shimmer; the grid is `aria-busy`, an `sr-only` status announces `"Loading projects"`, and the count and empty state stay tied to the committed filter. Reduced motion keeps the static skeleton shape without the shimmer.
- Featured order: **Straina → StokvelOS → Riverside Community Hub**, expressed with `featured: true` on those three records and their array order — not a hard-coded slice.
- Result count reads `"N projects in this view"` in a live region, with the singular form `"1 project in this view"` when one result remains. The empty state reads `"No work under this filter."` and `"The full set is still one click away."` with a `"Show all projects"` action.
- `/projects` ends with an **Evidence** section: one captioned figure per publicly shareable screen. Each caption names the project and states what the screen proves. Only real screens with no private or user data are published; projects without a supplied screen are omitted, never shown as empty placeholders.

### 7.3 Accessibility

- Semantic `<header>`, `<nav>`, `<main>`, `<footer>` and one `<h1>` per page.
- Visible focus rings; no keyboard traps; skip-to-content link preserved from the existing layout.
- Alt text for screenshots and generated art; decorative generated icons hidden from screen readers with `aria-hidden="true"`.
- Respect `prefers-reduced-motion`; no layout shift from images or font loading.
- One signature motion effect only. Text builds fire on mount over 900ms with a 180ms second-line delay, not on viewport entry; scroll effects animate transform/scale/clip only, never opacity-to-zero. Reduced motion shows the composed static state.

### 7.4 Content model

Extend the existing `Project` type with optional fields so current data keeps compiling. A project can belong to more than one category, so categories are an array:

```ts
type ProjectCategory =
  | "featured" | "team" | "capstone" | "frontend"
  | "backend" | "mobile" | "ai";

type Project = {
  name: string;
  eyebrow: string;
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  highlights: string[];
  status: string;
  liveHref?: string;
  githubHref?: string;
  featured?: boolean;
  categories?: ProjectCategory[];
  proofLinks?: { label: string; href: string }[];
  screenshots?: string[];
  screenshotAlt?: string;
};
```

### 7.5 Project inventory (all strong projects in scope)

| Tier | Project | Category | Planned stack / proof | Links to verify in cleanup |
|---|---|---|---|---|
| 1 | **Straina** | featured, team | React 19, TS, Vite, Tailwind, Supabase; PR #66, live app; role limited to verifiable feature work | [Live](https://straina-eight.vercel.app/) · [Repo](https://github.com/analystmodikwe/Straina) · [PR #66](https://github.com/analystmodikwe/Straina/pull/66) |
| 1 | **StokvelOS** | featured, capstone | Next.js 15, TS, Supabase, RLS; 59 unit + 72 DB tests; real screen evidence shipped in PR #26 | [Live](https://stokvelos-mu.vercel.app) · [Repo](https://github.com/ThamiSithole/stokvelos) |
| 1 | **Riverside Community Hub** | featured, frontend, backend | React, TS, Node/Express, Supabase Auth/RLS; programmes, bookings, staff queue, donations | [Live](https://riverside-community-hub-platform.vercel.app/) · [Repo](https://github.com/ThamiRoneo/riverside-community-hub-platform) |
| 1 | **Indlela MVP** | mobile | Expo, TS, Supabase migrations/RLS/Storage, Maestro | [Repo](https://github.com/ThamiRoneo/indlela-mvp) |
| 2 | **opengradeloop** | ai, backend | Next.js, FastAPI, pgvector, Celery/Redis, Gemini; rubric grading, mastery/prerequisites, adaptive practice, visual tutor | [Live](https://frontend-rose-seven-61.vercel.app/) · [Repo](https://github.com/ThamiRoneo/opengradeloop) |
| 2 | **Toro Coffee Redesign** | frontend | React, Tailwind, heuristic audit | [Live](https://torocoffee.vercel.app/) · [Repo](https://github.com/ThamiRoneo/company-project1-toro) |
| 2 | **Portfolio site** | frontend | Next.js App Router, TS, Tailwind | [Live](https://thami-sithole-portfolio.vercel.app) · [Repo](https://github.com/ThamiSithole/thami-sithole-portfolio) |

Accuracy of copy, status and attribution for these entries will be corrected in the later cleanup backlog. Use only verified URLs during implementation; omit unavailable links rather than inventing them.

## 8. Engineering & build requirements

- Next.js App Router, TypeScript (strict), Tailwind CSS. The v1.3 palette **refreshes** the existing token values; earlier token names/values are not preserved. Utilities are extended, not replaced.
- Installed stack: Next.js 15.5.29, React 19.3.0, Tailwind 4.3.3, ESLint 8 + `eslint-config-next` 15.5.29. T10 ships shadcn `badge`/`button` and `lucide-react` with tokens mapped to these values. React is **not** a new dependency.
- Fonts: Satoshi loaded via `next/font/local`, JetBrains Mono via `next/font/google`. No Inter in page UI.
- Generated brand assets live in `public/assets/` and are referenced same-origin with `next/image` and explicit `sizes`. Higgsfield is an asset-generation tool only, not an app dependency or runtime service.
- Content stays in `src/content/projects.ts`; no backend or CMS.
- Client components only where interactivity is required (mobile menu, filter, hero grade-shift if needed).
- `npm ci` → `npm run lint` → `npm run typecheck` → `npm run build` on Node 26.
- GitHub Actions CI on pull requests and pushes to `main`; Vercel deploy workflow with secrets in GitHub only.
- Protected `main`, named branches, PR review, squash merge. Branch protection is a GitHub repository setting, not a code change; verify the required CI status in repository settings.
- No `.env`, credentials or tokens in the repo.

## 9. Rollout plan

1. Audit responsive layout at 320/375/414/768/1024/1440px and fix overflow, spacing and typography.
2. Refresh design tokens, fonts and radius; harden header/nav (mobile toggle, Escape, route-change close, focus states) and footer links.
3. Extend `Project` type with optional fields and add the full inventory above; mark the first three `featured: true`.
4. Generate the brand asset kit (hero grades, section plate, profile portrait, profile-card monogram, icons, monogram/favicon, OG/cover, 404 art) and slot into the designs.
5. Add category filtering with keyboard support, composed empty state and tactile feedback.
6. Restructure home hero and featured grid to the craft rules; polish About, Contact and 404.
7. Run `npm run check`, verify CI green, deploy to Vercel and confirm production URL returns 200.
8. Stop. Project content corrections remain in the backlog for the user to action later.
9. **Shipped after launch:** shadcn/ui + `lucide-react` slice (plan T10) after explicit user approval. It stayed out of T0 to T9 and is mirrored across this PRD, the plan and the Stitch prompts.

## 10. Acceptance criteria

- [x] No horizontal overflow at 320, 375, 414, 768, 1024 and 1440px.
- [x] Mobile nav opens/closes via click, Escape and route change; focus remains visible.
- [x] All project cards render from `src/content/projects.ts`; links open correct targets.
- [x] Category filter works by mouse and keyboard, with a composed empty state and tactile feedback.
- [x] Featured three appear first on home and in the full grid; home uses the asymmetric featured layout.
- [x] `npm run lint`, `npm run typecheck` and `npm run build` pass on Node 26.
- [x] CI green on PR; Vercel production deployment returns HTTP 200.
- [x] Contrast ≥4.5:1 for text, touch targets ≥44px, reduced-motion respected.
- [x] T10 shadcn `badge`/`button`, nine brand Toolkit SVGs and the Lucide filter check are shipped; T11 adds decorative Lucide glyphs only for conceptual project technology badges.
- [ ] CLS < 0.1 verified; LCP < 2.5s remains unconfirmed. The hero image is the correct, preloaded LCP element and no LCP-element defect was found, but the verification host (2 cores at load ~12) cannot produce a representative throttled measurement. Field LCP is a Speed Insights Plus metric that needs a Pro plan; the free Hobby tier reports only the Real Experience Score. See the LCP lab verification record.
- [x] One accent, generated icons and visuals, one signature motion effect, no em/en-dashes in visible copy, one label per CTA intent, one radius scale with the nav pill exception, declared mobile collapse.
- [x] No secrets or credentials committed.
- [x] `docs/PRD.md`, `docs/IMPLEMENTATION_PLAN.md` and `docs/designs/stitch-prompts.md` cross-reference each other with no conflicting scope.

### T9 verification record (2026-11-25)

- Browser checks passed on five routes at six widths: nav, keyboard filtering, links, CTA labels, craft tokens and zero horizontal overflow.
- Contrast measured 4.96:1 at the lowest text/background pair; visible tap targets measured at least 44px. Reduced motion keeps the hero static.
- Production CLS measured 0.0000 on repeated 320px and 1440px loads.
- LCP remains **unverified against the 2.5s target** in this headless environment: local loads were 3.1s to 4.2s and production loads were 5.0s to 17.7s, while HTML took about 4.7s and a 380K static asset about 25s to fetch. The hero source assets were compressed from 4.1M/4.9M to 380K/340K at 1920px wide; no application-level LCP regression was observed. Confirm the target with field data or a network-independent lab run before checking this item.

### T10 activation verification (2026-11-25)

- Two shadcn primitives (`badge`, `button`) were added with tokens mapped to the existing `@theme` palette; the Toolkit shows nine local brand SVG icons with visible labels and `aria-hidden`.
- Lucide remains in the functional filter zone as the decorative selected-filter `Check`. T11 adds decorative Lucide glyphs for conceptual project technology badges, still hidden from screen readers and never mixed into the Toolkit or external-link zone.
- `npm run check`, brand-icon checks at six widths, profile-link checks and the full T9 browser suite pass after activation. CLS measured 0.0000; LCP remains environment-dependent as recorded above.

### T11 verification record (2026-11-28)

- `npm run check` passed on Node 26.13.1: ESLint clean, `tsc --noEmit` clean and `next build` generated 7 static pages.
- Browser metrics at 320/375/414/768/1024/1440px on `/projects`: 52 technology badges, all 52 with a decorative icon, zero elements extending past the viewport. Home showed 17 badges, all iconed, at 375px and 1440px.
- About toolkit kept nine items with 18px icons at 375px and 1440px; project badges use 14px icons to match their smaller `text-xs` badge scale. Both consume the same registry.
- Filter, skeleton and reduced-motion behaviour are untouched; no new accent colour or radius was introduced.
- Bundle review: `/projects` moved from 2.24 kB and 110 kB First Load JS to 14.6 kB and 123 kB; `/about` and shared JS were unchanged.

### T13 verification record (2026-11-28)

- Straina role now names hotspot alerts and time exploration, users and sources APIs, admin screens and the offline hook. The CI, deploy and release ownership claim is removed from both the role and highlights; PR #66 remains the linked proof.
- Two real StokvelOS design screens were cropped from the local design set into `public/assets/screenshots/`: the organiser home for the card preview and the contributions ledger for the captioned Evidence figure. Names and amounts in those screens are demonstration data from the design set, not real member data.
- `ProjectCard` is shared, so the same card preview also appears on Home's featured StokvelOS card. No Home source file changes in T13.
- Explorer copy now reads `"N projects in this view"` with `"1 project in this view"` for a single result, and the composed empty state reads `"No work under this filter."` with `"The full set is still one click away."`
- `npm run check`, six-width browser pass on `/projects`, keyboard filter pass and two-axis review passed; T13 shipped as PR #26.

### T19 implementation record (2026-12-08)

- Removed TaskForge API, TaskFlow Dashboard, NearbyTool and E-commerce Order Processor from `src/content/projects.ts` and the PRD inventory.
- Added Straina preview/evidence screenshots from real Straina repo assets (`docs/screenshots/s8-manage-users.png`, `s9-manage-sources.png`, shipped in Straina PR #66/#76), copied verbatim as PNG: `straina-manage-users.png` (1439x899) and `straina-manage-sources.png` (1424x937).
- Straina card now carries the manage-users preview and keeps PR #66 proof link; Evidence shows manage-users and manage-sources figures captioned to the PR #66 users/sources API and admin-screen contribution. No Straina attribution claim broadened.
- `npm run lint` and `npm run typecheck` passed in the worktree; full `npm run check` build was running in background before this record was written (confirm in PR CI).

### T14 verification record (2026-11-28)

- `/contact` now leads with an email card labelled `"Get in touch"` using `mailto:Thamironeo.sithole@gmail.com`, followed by `"Open LinkedIn"` using `https://www.linkedin.com/in/thami-sithole-71566b143/`.
- The existing `"Open GitHub"`, `"Current focus"` and `"View projects"` labels are unchanged. The intro now names email as the quickest channel, and external link cards carry a screen-reader new-tab cue.
- The plan, PRD and S4 prompt record the same four cards in the same order. No footer, nav, route, dependency or CTA label outside `/contact` changes.
- `npm run check`, a six-width browser pass on `/contact`, keyboard link pass and two-axis review passed; T14 shipped as PR #27.

### T15 verification record (2026-11-29)

- The user approved the exact About intro before implementation. The heading now reads `"I am an AI-augmented software engineer building products end to end."`
- The three intro paragraphs use the approved first-person note verbatim, with no em/en-dashes and no claim that Thami owned Straina CI, deployment or release work.
- The profile portrait, focus rows, nine icon-and-label toolkit items, `"Open GitHub"` card and `"View projects"` closing link are unchanged. Screenshot slots stay deferred; no toolkit icon-only restyle is attempted.
- `npm run check`, a six-width browser pass on `/about`, keyboard pass and two-axis review passed; T15 shipped as PR #28.

### T16 verification record (2026-11-29)

- `SiteFooter` now includes `"Get in touch"` with `mailto:Thamironeo.sithole@gmail.com` and `"Open LinkedIn"` with `https://www.linkedin.com/in/thami-sithole-71566b143/`.
- The existing `"About"`, `"Projects"`, `"Contact"` and `"Open GitHub"` labels are unchanged. The LinkedIn link carries a screen-reader new-tab cue; the mailto link does not.
- The same six links render on every route because the footer is shared. No header, page body, dependency, route, palette or font change.
- `npm run check`, a six-width browser pass on `/`, a 320px pass on `/about`, `/projects`, `/contact` and `/not-found`, keyboard pass over the footer links and two-axis review passed; T16 shipped as PR #29.

### T17 verification record (2026-11-29)

- The 404 heading now reads `"This page is not available."` and the explanation reads `"The address may have moved or never existed. Return home or look through the work instead."`
- The generated artwork, `"View projects"` and `"Home"` links, shared header and footer are unchanged. No new route, dependency, palette or font change and no em/en-dashes in visible copy.
- `npm run check`, a six-width browser pass on `/not-found`, keyboard pass over both CTA links and two-axis review passed; T17 shipped as PR #30.

### LCP lab verification (2026-11-28)

- LCP element confirmed as the hero image, `/assets/hero-live.png` through `next/image`, which carries `priority` and is preloaded with `fetchpriority="high"`. The dormant overlay starts at `opacity: 0`, so it is not an LCP candidate.
- Optimised transfer measured at about 8 KB for the 1200 px WebP variant, with response end between 0.4 s and 1.5 s on localhost. The 380 KB figure recorded earlier was the source PNG, not the served image.
- Lab runs against the local production build at 390 x 844 with cache disabled: 1.26 s and 2.21 s unthrottled, 3.19 s and 4.26 s on Slow 4G, and 6.34 s, 6.46 s and 7.21 s on Slow 4G plus 4x CPU.
- The host has 2 cores at a load average near 12 during the runs, so CPU-throttled values are host-bound. Document complete times reached 29 s at 4x CPU, which a static page does not produce on an idle machine. The numbers therefore bound the environment, not the application.
- The earlier 3.1 s to 4.2 s local figure came from a run that still fetched over the real network. This record replaces it with a localhost run that removes network variance, so the two are not directly comparable.
- No LCP-element defect was found. The dormant overlay is a second full-viewport above-fold image that still downloads and competes for bandwidth on Slow 4G; it is not an LCP candidate, but deferring it until first interaction is the clearest remaining optimisation if field data ever shows a problem.
- The `< 2.5 s` target stays unconfirmed: field LCP is a Speed Insights Plus metric that requires a Pro plan, so the free Hobby tier reports only the Real Experience Score.

## 11. Open decisions

- Whether to add a dedicated `/skills` route or keep skills in `/about` (default: keep in `/about`).
- Final filter category labels (currently fixed as All, Featured, Team, Capstone, Frontend, Backend, Mobile, AI).
- Whether this PRD is public or internal.
- **Closed 2026-11-25, amended 2026-11-28:** T10 is shipped with `badge` and `button`; brand stack SVGs stay in the Toolkit, Lucide stays in the filter controls, and T11 adds Lucide only for conceptual project technology badges.
- **Closed in v1.3, amended in v1.6:** CTA label unification. Use `"View projects"`, `"Get in touch"`, `"Open GitHub"` and `"Open LinkedIn"` site-wide.

## 12. Cross-document coverage

The implementation plan’s section 10 contains the full PRD → task coverage map and the reverse task → PRD check. T10 to T17 are recorded as shipped in all three documents; no slice is pending. This PRD defines requirements and scope; the plan defines tasks, files, verification and risks. The Stitch prompts define screen-level design detail. None may add scope without updating the others.

## 13. Shipped record

| PR | Scope | Result |
|---|---|---|
| [#12](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/12) | Stretch the hero card across the section | merged 25 Nov 2026 |
| [#13](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/13) | Point profile links at ThamiRoneo | merged 25 Nov 2026 |
| [#14](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/14) | Dock the profile card in the hero | merged 25 Nov 2026 |
| [#15](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/15) | Activate T10 toolkit icons and shadcn primitives | merged 25 Nov 2026 |
| [#16](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/16) | Use shadcn badges for project technologies | merged 25 Nov 2026 |
| [#17](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/17) | Widen and centre the hero profile card | merged 26 Nov 2026 |
| [#18](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/18) | Make the header a fixed glass pill | merged 26 Nov 2026 |
| [#19](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/19) | Final docs close-out: v1.4/v1.3/v1.2 parity, shipped status, T10 and radius record | merged 26 Nov 2026 |
| [#23](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/23) | Add icons to project technology badges | merged 28 Nov 2026 |
| [#24](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/24) | Record LCP lab verification and the Speed Insights Plus gate | merged 28 Nov 2026 |
| [#25](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/25) | Personalise Home: AI-augmented role line, LinkedIn CTA and principles | merged 28 Nov 2026 |
| [#26](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/26) | Personalise Projects: captioned screen evidence and accurate Straina role | merged 28 Nov 2026 |
| [#27](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/27) | Personalise Contact: email and LinkedIn links | merged 28 Nov 2026 |
| [#28](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/28) | Personalise About: approved intro and accurate Straina attribution | merged 29 Nov 2026 |
| [#29](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/29) | Personalise Footer: email and LinkedIn links | merged 29 Nov 2026 |
| [#30](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/30) | Personalise 404: plain not-found copy | merged 29 Nov 2026 |
| [#31](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/31) | Final docs close-out: personalisation pass complete | merged 29 Nov 2026 |
| [#32](https://github.com/ThamiSithole/thami-sithole-portfolio/pull/32) | Add Riverside Community Hub project screenshots and Evidence figure | in review |

Each PR passed the required `check` status and was squash-merged into `main`. The Straina attribution item in §5 is closed on `/projects` by shipped T13 and on `/about` by shipped T15. T18 is in progress for Riverside evidence; remaining per-project copy corrections stay in the user-led backlog.

---
Related: [`docs/IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) · [`docs/designs/stitch-prompts.md`](./designs/stitch-prompts.md) · [[Home]]
