# Stitch Prompts — Thami Sithole Portfolio

**Version:** v1.10 · **Date:** 2026-11-29
**Source:** [`../PRD.md`](../PRD.md) v1.13 and [`../IMPLEMENTATION_PLAN.md`](../IMPLEMENTATION_PLAN.md) v1.12
**Method:** higgsfield-websites craft rules applied as a refinement lens. The build stack stays Next.js 15 + Vercel as locked in the PRD and plan.

> Every version through PR #30 was approved, tracked and shipped on `main`. No slice is in review. Per-project content corrections stay in the user-led backlog.

## Prompt conventions

- This is a **responsive web portfolio**, not an Android app. For every screen, design two frames: **1440 × 900 desktop** and **375 × 812 mobile**.
- Reuse the Style Guide and shared components exactly. Keep `SiteHeader` and `SiteFooter` identical on every screen.
- Use the exact labels in quotation marks. Do not invent features, buttons, screens or copy.
- List all six states on every prompt: Normal, Empty, Loading, Error, Offline, Success. Mark `N/A` explicitly when the static site has no such state.
- Sample content comes from PRD §7.5 (project names, South Africa, Rustenburg, stokvels, dates). No lorem ipsum, no invented rand amounts.
- T10 is shipped: shadcn `badge` and `button` use the mapped brand tokens; one local brand SVG marks each Toolkit stack. At T10, `lucide-react` was limited to the selected-filter check in functional controls, never in the Toolkit or external-link icon zone. T11 adds decorative Lucide glyphs only for conceptual project technology badges.

### Craft gates (from higgsfield-websites design recipe)

- **No em-dash or en-dash as a separator** in any visible string. Use colon, comma, period or hyphen. The middle dot `·` is allowed.
- **One label per CTA intent page-wide:** `"View projects"` for every browse-projects action, `"Get in touch"` for contact, `"Open GitHub"` for the profile, `"Open LinkedIn"` for the LinkedIn profile. No synonyms.
- **Eyebrow ration:** at most one eyebrow per three sections. Prefer none. Section headings carry the hierarchy.
- **No three equal feature cards in a row.** Home featured work uses a 2-column asymmetric grid; `"How I work"` uses a vertical rhythm list.
- **One corner-radius scale site-wide:** 12px soft on cards, badges and controls. No mixed radii; the fixed SiteHeader nav pill is the only 999px exception.
- **One accent color only.** Neutrals carry everything else. No gradient text, no cyan or violet glow, no second accent.
- **Mobile collapse is declared explicitly** for every multi-column section. Do not leave it to the framework.
- **Screenshot-safe motion:** text builds fire on mount, not on viewport entry. Scroll effects animate transform, scale or clip only, never opacity-to-zero. Every animated element has a `prefers-reduced-motion` static fallback.
- **Real generated visuals** occupy every asset slot. Never substitute CSS gradient blobs or div-built fake UI.
- **One signature motion effect** only, with a written purpose. See the `"B2 grade-shift"` hero treatment in S1.

---

## 1. Style Guide

Design a responsive web style guide for the Thami Sithole portfolio. Apply these values exactly; do not add colours, fonts, spacing tokens or icons that are not listed.

### Colour palette (replaces the previous cyan/violet scheme)

| Token | Hex | Usage |
|---|---|---|
| `--color-ink` | `#11131a` | Page background, off-black slate |
| `--color-surface` | `#1a1e28` | Card base layer |
| `--color-surface-2` | `#242a37` | Raised layer, hover nav background |
| `--color-line` | `#2e3545` | Borders, dividers, tag borders |
| `--color-text` | `#eef1f6` | Primary text, warm off-white |
| `--color-muted` | `#a6adbd` | Secondary text |
| `--color-accent` | `#e2655c` | Single accent: links, focus ring, selected filter, active status dot |
| `--color-accent-hover` | `#f07b72` | Accent hover and pressed states only |

One accent, saturation under 80 percent. No second accent, no gradient text, no neon glow, no pure black. Dark theme on every section. Status is conveyed by text plus the single accent dot, not by extra colours.

Background treatment: slate base with a very subtle warm paper grain plate from `public/assets/section-plate-projects.png` on the projects section only. No radial glows.

### Typography

- Display and body family: **Satoshi**, loaded locally with `next/font/local`. Weights 400, 500, 700.
- Label, eyebrow, category-tag, technology-badge and numeric-count family: **JetBrains Mono**, loaded from `next/font/google`. Used only for uppercase eyebrows, tags, badges and the result count.
- Inter is not used anywhere in the page. It remains only in the cover-composition tool, which is not page UI.
- Fluid headings using `clamp()` per PRD §7.1. Hero `text-4xl sm:text-6xl`, page title `text-4xl sm:text-5xl`, section title `text-3xl`, card title `text-xl` or `text-2xl` when featured.
- Body: 16px minimum with 1.5 to 1.7 line height, max 65 characters per line. Secondary copy: 14px.
- Headline at most 8 words and 2 lines on desktop. Subtext at most 25 words. The user-approved About heading and three intro paragraphs in S3 are exempt in T15.
- No em-dashes or en-dashes in any visible string.

### Spacing and shape

- 8pt scale: 8, 16, 24, 32, 48, 64, 80, 96px.
- Container: `max-w-6xl` (~1152px) with `px-4 sm:px-6 lg:px-8`.
- Cards: 24px padding, 32px on featured cards. Grid gap: 24px.
- Section spacing: 80 to 96px on desktop, reduced proportionally on mobile.
- One corner radius: 12px on cards, badges, inputs and controls. The fixed SiteHeader nav pill is the only 999px exception; nav controls stay 12px. No mixed radii elsewhere.

### Iconography

- Icons come from one generated custom set in `public/assets/icons/`: external-link arrow, three-span menu bars, solid dot bullet, check, branch/commit, live/app mark. One stroke weight, brand palette, shared grid.
- No hand-rolled SVG illustrations, no icon font, and no library icons outside the shipped T10 selected-filter check and the T11 conceptual technology badge glyphs.
- Decorative icons must be `aria-hidden="true"`. Icons inherit nearby text colour (`accent` for links, `muted` for menu); generated stack SVGs are pinned to the same `#EEF1F6` text token.

### Motion

- Non-animated mode. No scroll-scrub camera journey, no passive autoplay loop.
- One signature effect: `"B2 grade-shift"` on the hero visual, specified in S1. All other motion is motivated micro-interaction only.
- Spring physics over linear easing. Animate transform and opacity only. `prefers-reduced-motion` static fallback on every animated element.
- Use `min-h-dvh`, never `h-screen`.

### Shared components — show each variant side by side with its label

1. **SiteHeader** — variants: `desktop`, `mobile-closed`, `mobile-open`, `active-link`. Fixed at `top-3` with full-width gutters and a horizontally centred glass pill: `ink/70`, blur, one 1px `line/70` outline, rounded-full pill, no filled bar. Nav links and toggle keep the 12px control radius. Generated monogram mark `"TS"`, name `"Thami Sithole"`, subtitle `"Software engineer"`, nav labels `"Home"`, `"About"`, `"Projects"`, `"Contact"`. Active link uses `accent/15` background and `accent` text. Nav is one line at desktop, height at most 80px. Mobile collapse declared explicitly: below 640px the links hide and the toggle shows; `mobile-open` puts a 12px-radius glass dropdown below the pill with the same labels, preserving `aria-expanded`/`aria-controls`, Escape close, route-change close and focus return.
2. **SiteFooter** — variants: `desktop-row`, `mobile-stacked`. Name `"Thami Sithole"`, tagline `"Building software that is useful, testable and clear to use."`, links `"About"`, `"Projects"`, `"Contact"`, `"Get in touch"`, `"Open LinkedIn"`, `"Open GitHub"`. `"Get in touch"` uses `mailto:Thamironeo.sithole@gmail.com`; `"Open LinkedIn"` uses `https://www.linkedin.com/in/thami-sithole-71566b143/` and carries a screen-reader-only new-tab cue. T16 adds the last two links without changing existing labels. Mobile collapse: below 640px links wrap under the name with no horizontal scroll.
3. **ProjectCard** — variants: `featured`, `compact`, `with-proof-links`, `with-screenshot-slot`. Fields in order: eyebrow, status badge, category labels, name, summary, optional screenshot slot, `Problem`, `Role`, highlights (dot bullets), shadcn icon-and-label technology badges, link row. The screenshot slot is optional; StokvelOS fills it with the real organiser home screen from `public/assets/screenshots/stokvelos-home.webp` and supplies a project-specific `screenshotAlt`. Published screenshots use 1200x887 crops. opengradeloop fills its slot with the real dashboard screen from `public/assets/screenshots/opengradeloop-dashboard.png` and supplies a project-specific `screenshotAlt`; per-project content corrections stay in the user-led backlog. Each card is its own component instance, not a shared card utility class.
4. **StatusBadge** — variants: `"Live · team capstone"`, `"Phase 2 complete · preparing for Vercel deployment"`, `"Product specification approved · build in progress"`. Muted text, hairline border, no filled background, one accent dot for the active status.
5. **Technology badge / Toolkit badge (shadcn `Badge`) and category tag (plain span)** — technology variants: `default`, `stack`; 12px radius, 1px `line` border, 12px semibold JetBrains Mono text, faint accent tint for `stack`. Each technology and toolkit badge pairs the visible label with a decorative icon: a local brand SVG for brand-backed labels, or a same-palette lucide glyph for conceptual labels without a brand mark. Both icon kinds are hidden from screen readers. Category tags use the same 12px tag treatment (border, radius, tint and font) but are plain spans, not shadcn `Badge`; the component 4 status badge stays unchanged.
6. **FilterChip** — variants: `unselected`, `selected` (`aria-pressed`), `focus-visible`. Labels: `"All"`, `"Featured"`, `"Team"`, `"Capstone"`, `"Frontend"`, `"Backend"`, `"Mobile"`, `"AI"`. Selected uses `accent/15` and `accent`. Each chip has an `:active` scale of 0.98.
7. **SkipLink** — variants: `hidden`, `focused`. On focus it slides into view at top-left with `accent` background and `ink` text.
8. **LinkRow** — variants: `live`, `github`, `proof`. Labels `"Live app"`, `"Open GitHub"`, plus proof labels from `proofLinks`. Generated arrow icon, not a text glyph. Each link is its own garment, not one shared button class.

### Generated asset slots

| Slot | File | Used by |
|---|---|---|
| Hero, dormant grade | `public/assets/hero-dormant.png` | S1 hero, B2 crossfade source |
| Hero, live grade | `public/assets/hero-live.png` | S1 hero, B2 crossfade target and reduced-motion fallback |
| Section plate | `public/assets/section-plate-projects.png` | S2 background texture |
| Profile portrait | `public/assets/anime-thami.png` | S1 profile card, S3 About intro |
| Profile-card monogram | `public/assets/monogram-mark.png` | S1 decorative mark |
| Icon set | `public/assets/icons/` | All screens |
| Monogram and favicon set | `public/assets/logo-ts.*`, `public/assets/icon-*.png`, `public/assets/site.webmanifest` | Header, browser kit |
| OG card and cover | `public/assets/og-thami-sithole.png`, `public/assets/cover-thami-sithole.png` | Metadata, feed card |
| 404 artwork | `public/assets/404-art.png` | S5 |

Generated brand asset slots are generated and slotted in from Higgsfield MCP. The hero pair is 2688 x 1520; the remaining grades and derived favicon/OG/cover files use the sizes listed above. No slot uses a CSS approximation. `profile-mark.png` remains in the kit but is not referenced by the shipped UI. Stack SVGs in `public/assets/icons/stacks/` are a separate dev-generated set from `simple-icons` in the existing `#EEF1F6` palette; conceptual badge labels without a brand mark use decorative lucide glyphs from the shared icon registry.

---

## 2. S1 — Home (`/`)

Design screen "S1" for my responsive web portfolio at **1440 × 900 desktop** and **375 × 812 mobile**. Reuse the style guide and shared components exactly. Keep the header and footer identical to my other screens. Include every element in the order listed. Use the exact labels in quotation marks. Fill with the sample content given. Design the Normal state first, then one extra frame for each other state in the spec. Do not invent features, buttons, screens or text.

**Spec (PRD §6):** Intro, featured projects (first three), working principles, clear browse-projects link. Primary action: `"View projects"`. Secondary actions: `"Get in touch"` and `"Open LinkedIn"`.

**Layout (Normal):**

- `SiteHeader` with active `"Home"`.
- One eyebrow only, `"Portfolio · Selected work"`.
- Hero: headline `"I build software that removes friction."` on two desktop lines, and a subtext of at most 25 words leading with the role line `"I'm an AI-augmented software engineer building software that integrates AI into real workflows, from accessible interfaces to systems a team can ship and trust."` A generated hero visual occupies `public/assets/hero-live.png` across the full card with a left-aligned focal point. No fake dashboard or terminal. The primary column contains exactly four text elements: eyebrow, headline, subtext, CTA row. The profile card sits in the right column of the same card on desktop, wide enough for the role line on one line and vertically centered against the primary copy, and stacks inside the hero below the CTA row on smaller screens.
- CTA row: `"View projects"` as the primary garment, `"Get in touch"` and `"Open LinkedIn"` as secondary garments. `"Open LinkedIn"` opens the LinkedIn profile in a new tab with the shipped external-link icon, decorative and hidden from screen readers, and a screen-reader-only new-tab cue. Each is its own component with its own interaction identity. No shared button class.
- Signature motion: `"B2 grade-shift"` hero pair. A cursor spotlight crossfades `hero-dormant.png` to `hero-live.png` on desktop; on mobile a gentle scroll-linked grade change replaces the cursor. Purpose: the work lights up when the visitor engages. Initial paint shows `hero-live.png` in full. Reduced motion shows the same static image with no crossfade. Headline build fires on mount over 900ms with a 180ms second-line delay, not on viewport entry.
- Profile card, placed at the right edge inside the hero: `anime-thami.png` portrait, small decorative `monogram-mark.png` hidden from screen readers, `"Thami Sithole"`, `"AI-augmented software engineer"`, short StokvelOS note, two-column facts `"Base"` / `"South Africa"` and `"Focus"` / `"Web & mobile-first UX"`.
- Section `"Selected work"` with heading `"Projects with a point."` and link `"View projects"`. Show the three featured cards in order `"Straina"`, `"StokvelOS"`, `"Riverside Community Hub"` in a 2-column asymmetric grid with the first card spanning both columns on desktop. Same `ProjectCard` component as the projects page, never a copied variant.
- Section `"How I work"` with heading `"Small, clear slices."` and three principle rows in a vertical rhythm, separated by hairline rules, not a three-card row: `"Start with the real constraint"` with note `"Taxi fares and stokvel trust are not edge cases. I design for the person who has to use the result."`, `"Make the decision visible"` with note `"Tests, database rules and CI carry the reasoning, so a reviewer can see why a choice holds."`, `"Keep the work legible"` with note `"Small branches, reviewed pull requests and squash merges leave a history I can explain."` Each row is a bold label on the left and a one-line note on the right.
- `SiteFooter`.

**Mobile collapse:** the hero card keeps its full width, the primary copy stays above the profile card, and the profile facts remain in a two-column row. The three hero CTAs wrap onto a second line without clipping. Featured grid becomes one column; principle rows stack label above note. No horizontal scroll at 320px.

**States (PRD §7 / §10):**

- Normal: desktop full-width hero card with primary copy left and profile card right; mobile stacks primary copy, profile card, featured cards and principle rows inside the one-column page.
- Empty: N/A — content is authored in `src/content/projects.ts`; no dynamic data source in this pass.
- Loading: N/A — server-rendered static content, no client fetch.
- Error: N/A — no runtime data request on this route.
- Offline: N/A — no offline mode in this pass.
- Success: N/A — view-only page; no submit state.

**Sample content:** `"Thami Sithole"`, `"South Africa"`, `"2026-11-24"`, `"Straina"`, `"StokvelOS"`, `"Riverside Community Hub"`.

**TODOs:** none.

---

## 3. S2 — Projects (`/projects`)

Design screen "S2" for my responsive web portfolio at **1440 × 900 desktop** and **375 × 812 mobile**. Reuse the style guide and shared components exactly. Keep the header and footer identical to my other screens. Include every element in the order listed. Use the exact labels in quotation marks. Fill with the sample content given. Design the Normal state first, then one extra frame for each other state. Do not invent features, buttons, screens or text.

**Spec (PRD §6, §7.2, §9 step 4):** Full project grid with category filter and status badges. Primary action: choose a filter chip.

**Layout (Normal):**

- `SiteHeader` with active `"Projects"`.
- One eyebrow only, `"Projects"`.
- Page heading `"Work that solves a named problem."`.
- Intro paragraph of at most 25 words explaining problem, role, tools and delivery, with the capstone first.
- Filter row with chips `"All"`, `"Featured"`, `"Team"`, `"Capstone"`, `"Frontend"`, `"Backend"`, `"Mobile"`, `"AI"`. `"All"` selected on load.
- Result count in a live region, e.g. `"11 projects in this view"` or `"1 project in this view"`, in JetBrains Mono.
- Background uses the subtle paper-grain plate `public/assets/section-plate-projects.png` at low opacity.
- Grid of `ProjectCard`s: 1 column mobile, 2 columns tablet, 3 columns desktop, 24px gap. Featured order `"Straina"`, `"StokvelOS"`, `"Riverside Community Hub"`. The 3-column grid is a project grid, not an equal feature-card row, and is required by the PRD.
- Each chip and card has an `:active` scale of 0.98. Filter change is a transform-only transition, never opacity-to-zero.
- Below the grid, an `"Evidence"` section with a short intro and captioned figures. Heading is `"Evidence"`, intro reads `"Screens from work I can show publicly. Each caption says what the screen proves."` Include the real StokvelOS contributions ledger, the real Riverside Community Hub staff dashboard, and the real opengradeloop mastery and tutor screens (`opengradeloop-mastery.png`, `opengradeloop-tutor.png`). Each caption names the project and only what the screen proves. No empty placeholder cards for projects without a supplied screen.
- `SiteFooter`.

**States (PRD §7 / §10):**

- Normal: 11 cards, `"All"` selected, count `"11 projects in this view"`, Evidence section below the grid with StokvelOS and Riverside figures.
- Empty: `"No work under this filter."` and `"The full set is still one click away."` with a `"Show all projects"` action, the filter row still visible and composed spacing, not a bare line of text.
- Loading: selecting a chip with results shows a brief ~180ms skeleton in the same 1/2/3-column grid, shaped like a project card, reserving the real card row height, with a token-based shimmer, never a generic spinner. A filter with no matches goes straight to the empty state. The grid is `aria-busy` and an `sr-only` status says `"Loading projects"`. Reduced motion keeps the static skeleton shape without the shimmer. The result count stays tied to the committed filter.
- Error: N/A — no runtime data request.
- Offline: N/A — static content.
- Success: selecting a chip updates the grid without reload; count changes, selected chip uses `accent/15` and `accent`, focus ring stays visible.

**Sample content:** `"Straina"`, `"StokvelOS"`, `"Riverside Community Hub"`, `"Indlela MVP"`, `"opengradeloop"`, `"Toro Coffee Redesign"`, `"Portfolio site"`, `"South Africa"`, `"Rustenburg"`, `"stokvels"`, `"2026-11-24"`. Straina card/Evidence may show manage-users/manage-sources admin screens tied to PR #66. opengradeloop card/Evidence may show dashboard, mastery, and tutor PNG screens in demo mode with sample progress.

**TODOs:** none.

---

## 4. S3 — About (`/about`)

Design screen "S3" for my responsive web portfolio at **1440 × 900 desktop** and **375 × 812 mobile**. Reuse the style guide and shared components exactly. Keep the header and footer identical to my other screens. Include every element in the order listed. Use the exact labels in quotation marks. Fill with the sample content given. Design the Normal state first, then one extra frame for each other state. Do not invent features, buttons, screens or text.

**Spec (PRD §6):** Background, focus areas, toolkit, GitHub links. Primary action: `"Open GitHub"`. Profile links open `ThamiRoneo`; repository links stay on their existing accounts and are not redesigned here.

**Layout (Normal):**

- `SiteHeader` with active `"About"`.
- `anime-thami.png` profile portrait: 96px square below 640px, 128px beside the heading on larger screens, using the 12px card radius.
- No eyebrow. Page heading `"I am an AI-augmented software engineer building products end to end."` (T15 exception to the 8-word headline cap).
- Three intro paragraphs, approved verbatim by the user in T15 and exempt from the 25-word subtext cap:
  1. `"I am an AI-augmented software engineer working across frontend, backend and data. I like starting with the real constraint behind a request, then making the decision visible in tests, permissions and a clear interface."`
  2. `"My recent work spans StokvelOS group savings, opengradeloop and team builds like Straina. The thread through them is the same: make the system understandable to a user and provable to a reviewer."`
  3. `"I am most useful where product thinking and engineering meet, and I stay curious about the person who has to use what we ship."`
- No Straina CI, deployment or release ownership claim. The stale T13 wording is closed here; `/about` now mentions Straina only as a team build.
- Section `"Where I focus"` with three staggered rows, not three equal cards: `"Frontend"`, `"Backend & data"`, `"Release engineering"`. Alternate the alignment of the note column.
- Section `"Toolkit"` with nine icon-and-label items, one local brand SVG per stack, decorative and hidden from screen readers: `"TypeScript"`, `"React"`, `"Next.js"`, `"Tailwind CSS"`, `"PostgreSQL"`, `"Supabase"`, `"Vitest"`, `"GitHub Actions"`, `"Vercel"`.
- CTA card `"Want to see the code?"` with a single framed block CTA `"Open GitHub"`, its own garment. No text arrow glyph.
- Closing line `"Looking for project detail instead?"` with inline underlined link `"View projects"`.
- `SiteFooter`.

**Mobile collapse:** profile portrait stacks above the heading; focus rows stack note under label; toolkit icon-and-label items wrap; CTA card spans full width. No horizontal scroll at 320px.

**States (PRD §7 / §10):**

- Normal: desktop focus rows alternate alignment; mobile stacks description above wrapped chips.
- Empty: N/A — static content.
- Loading: N/A — static content.
- Error: N/A — no runtime data request.
- Offline: N/A — no offline mode in this pass.
- Success: N/A — view-only page.

**Sample content:** `"Thami Sithole"`, `"Straina"`, `"StokvelOS"`, `"opengradeloop"`, `"South Africa"`, `"2026-11-24"`.

**TODOs:** none.

---

## 5. S4 — Contact (`/contact`)

Design screen "S4" for my responsive web portfolio at **1440 × 900 desktop** and **375 × 812 mobile**. Reuse the style guide and shared components exactly. Keep the header and footer identical to my other screens. Include every element in the order listed. Use the exact labels in quotation marks. Fill with the sample content given. Design the Normal state first, then one extra frame for each other state. Do not invent features, buttons, screens or text.

**Spec (PRD §6):** email, LinkedIn, GitHub and current work links. Primary action: open an email draft.

**Layout (Normal):**

- `SiteHeader` with active `"Contact"`.
- No eyebrow. Heading `"Let's build something useful."`.
- Intro paragraph of at most 25 words about collaboration, code review and roles, naming email as the quickest channel.
- Link card `"Get in touch"` with `"Thamironeo.sithole@gmail.com"` using `mailto:Thamironeo.sithole@gmail.com` and the generated external-link icon.
- Link card `"Open LinkedIn"` with `"linkedin.com/in/thami-sithole-71566b143/"` using `https://www.linkedin.com/in/thami-sithole-71566b143/` and the generated external-link icon.
- Link card `"Open GitHub"` with `"github.com/ThamiRoneo"` and the generated external-link icon.
- Link card `"Current focus"` with `"StokvelOS capstone: auth, groups and permissions"` and the generated external-link icon.
- Every external link card adds a screen-reader-only `"(opens in a new tab)"` cue. Long strings wrap without horizontal overflow at 375px.
- Aside card `"What I bring to a team"` with three dot bullets: small reviewable changes; frontend and backend respecting the same product rules; release discipline with CI and repeatable deployments.
- Closing note that project pages contain problem, contribution and verification links.
- `SiteFooter`.

**Mobile collapse:** desktop uses a 60/40 asymmetric two-column layout; below 640px the aside stacks under the link cards at full width.

**States (PRD §7 / §10):**

- Normal: desktop two-column asymmetric; mobile stacked.
- Empty: N/A — static content.
- Loading: N/A — static content.
- Error: N/A — no runtime data request.
- Offline: N/A — no offline mode in this pass.
- Success: N/A — view-only page; the email card opens a draft and the other link cards open external targets.

**Sample content:** `"Thami Sithole"`, `"South Africa"`, `"2026-11-24"`, `"Thamironeo.sithole@gmail.com"`, `"linkedin.com/in/thami-sithole-71566b143/"`.

**TODOs:** none.

---

## 6. S5 — Not found (`/not-found`)

Design screen "S5" for my responsive web portfolio at **1440 × 900 desktop** and **375 × 812 mobile**. Reuse the style guide and shared components exactly. Keep the header and footer identical to my other screens. Include every element in the order listed. Use the exact labels in quotation marks. Design the Normal state first, then one extra frame for each other state. Do not invent features, buttons, screens or text.

**Spec (PRD §6):** Simple, on-brand not-found page with a plain heading, a short explanation, generated artwork and two existing links. Primary action: return to the work through `"View projects"`, with `"Home"` as the secondary route back. Keep the shared header and footer identical to other screens.

**Layout (Normal):**

- `SiteHeader` unchanged, with no active nav item.
- Generated state artwork `public/assets/404-art.png`, a single quiet composition in the brand palette.
- Heading `"This page is not available."`.
- Explanation `"The address may have moved or never existed. Return home or look through the work instead."`.
- CTA row with `"View projects"` to `/projects` and `"Home"` to `/`. No new label or third action.
- `SiteFooter`.

**States (PRD §7 / §10):**

- Normal: content in the shared container and card styling, stacking artwork below the copy below 1024px.
- Empty: N/A — no content collection.
- Loading: N/A — static route.
- Error: N/A — this is the not-found route itself.
- Offline: N/A — static content.
- Success: N/A — view-only page.

**Sample content:** `"Thami Sithole"`, `"This page is not available."`, `"View projects"`, `"Home"`, `"South Africa"`.

**TODOs:** none.

---

## 7. Modals

No modals are specified in PRD §6 or §7. None are designed in this pass. Do not add a dialog, menu or overlay. Shipped T10 added only `badge` and `button`; no Radix dialog, menu or overlay was introduced.

---

## 8. Craft gate checklist

| Gate | Pass condition |
|---|---|
| Dash ban | No em-dash or en-dash in any quoted visible string. Middle dot allowed. |
| CTA labels | One label per intent: `"View projects"`, `"Get in touch"`, `"Open GitHub"`, `"Open LinkedIn"`. |
| Eyebrow ration | At most one eyebrow per three sections. |
| Equal-card ban | No three equal feature cards. Home uses a 2-column asymmetric grid and a vertical rhythm list. |
| Radius | 12px on cards, badges and controls; the fixed SiteHeader nav pill is the only 999px exception. |
| Accent | One accent `#e2655c`. No cyan, violet, gradient text or glow. |
| Type | Satoshi display and body, JetBrains Mono labels. No Inter in page UI. |
| Assets | Every slot uses a generated file or an explicit TODO. No CSS-only placeholder. |
| Motion | One signature effect, mount-safe text builds, reduced-motion fallback on every animated element. |
| Mobile collapse | Every multi-column section declares its below-640px behaviour. |

---

## 9. Review and consistency check

| PRD area | Prompt coverage |
|---|---|
| §5 deferred cleanup / dual GitHub identities | Excluded from S3 and S4 by explicit note |
| §5 shipped T10 shadcn/lucide and T11 badge icons | Style Guide notes brand-token mapping; badge and button only, Lucide in filter controls plus conceptual technology badges |
| §5 Straina attribution correction | S2 role and highlights closed in T13; S3 intro closes the same claim in T15 |
| §6 IA — four routes + 404 | S1–S5 |
| §6 About intro — approved first-person note and role line | S3 heading and three approved paragraphs; toolkit stays icon and label |
| §6 Contact links — email, LinkedIn, GitHub and current work | S4 link cards with exact strings and new-tab cues |
| §6 Footer links — email and LinkedIn beside key links | Style Guide `SiteFooter` with exact destinations and new-tab cue |
| §6 404 copy — plain heading and short explanation | S5 exact heading, explanation and unchanged CTA labels |
| §6 header behaviour | Style Guide SiteHeader; repeated in every screen prompt |
| §7.1 breakpoints, typography, radius | Style Guide; desktop + mobile frames in every prompt |
| §7.2 cards, badges, filters, featured order | Style Guide components; S2, S1 |
| §7.2 Evidence section and rewritten explorer copy | S2 Evidence figure and empty-state strings |
| §7.3 accessibility, alt text, reduced motion | Style Guide SkipLink, focus ring, aria-hidden icons, motion fallback |
| §7.4 content model | S2 card fields and proof links; S1 featured flag order |
| §7.5 project inventory | S2 sample content and card count |
| §8 tokens refreshed, assets generated | Style Guide palette and generated asset slots |
| §10 acceptance criteria | Six states on every screen prompt |
| §13 shipped record | §10 and change log |

**TODO scan:** screenshot slots for currently listed projects are filled with real screens. Remaining per-project content corrections are in the user-led backlog; no unverified screenshots or claims are added.

**Change log:** v1.11 — 8 Dec 2026: T18 adds a real Riverside Community Hub preview and Evidence figure (disposable mocked capture, no real user data) and records v1.13 / v1.12 parity. v1.10 — 29 Nov 2026: final close-out marks every slice shipped through PR #30 and records v1.12 / v1.11 parity. v1.9 — 29 Nov 2026: 404 heading and explanation tightened to plain copy, artwork and both CTA labels unchanged, PRD v1.11 / plan v1.10 parity. v1.8 — 29 Nov 2026: shared `SiteFooter` gains email and LinkedIn links with exact destinations, existing labels unchanged, PRD v1.10 / plan v1.9 parity. v1.7 — 29 Nov 2026: About AI-augmented heading and approved first-person intro, Straina ownership claim removed from S3, toolkit chips unchanged, PRD v1.9 / plan v1.8 parity. v1.6 — 28 Nov 2026: Contact email and LinkedIn cards with exact strings, email as the primary channel, screen-reader new-tab cues, unchanged CTA labels, PRD v1.8 / plan v1.7 parity. v1.5 — 28 Nov 2026: Projects Evidence section with real captioned StokvelOS screens, rewritten explorer count and empty copy, corrected Straina role on `/projects`, PRD v1.7 / plan v1.6 parity. v1.4 — 28 Nov 2026: Home AI-augmented role line, `"Open LinkedIn"` hero CTA and rewritten principle notes, PRD v1.6 / plan v1.5 parity. v1.3 — 28 Nov 2026: icon-and-label technology badges, shared stack icon registry, PRD v1.5 / plan v1.4 parity. v1.2 — final close-out 26 Nov 2026: shipped status, PRD v1.4 / plan v1.3 parity, shadcn technology badges, sole nav-pill radius exception and PR record. v1.1 — higgsfield-websites craft lens applied: single-accent slate palette, Satoshi + JetBrains Mono, generated icon and asset kit, bespoke CTA garments, eyebrow ration, no em/en-dashes, mount-safe B2 hero motion, explicit mobile collapse, craft gate checklist, and mirrored PRD v1.3 / plan v1.2. Asset status amended 25 Nov 2026: full generated kit slotted in through Higgsfield MCP.

## 10. Shipped record

The canonical PR table is in [`docs/PRD.md` §13](../PRD.md#13-shipped-record). It is the single source for PR scope and merge results; do not duplicate it here.

Screens S1 to S5 are the shipped design source. Asset slots, T10 and T11 icon zones, the T12 Home CTA row and role line, the T13 Evidence figure, the T14 Contact link cards, the T15 About intro, the T16 Footer links, the T17 404 copy, the T18 Riverside preview and Evidence figure, the 12px radius contract and the single nav-pill exception match the implementation. T18 is in progress.

---
Related: [`../PRD.md`](../PRD.md) · [`../IMPLEMENTATION_PLAN.md`](../IMPLEMENTATION_PLAN.md) · [[Home]]
