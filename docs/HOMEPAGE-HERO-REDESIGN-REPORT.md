# Siflon Pharma — Homepage Hero Redesign Report

Date: 2026-12-10
Scope: homepage hero only (`src/components/home/Hero.tsx` + one CSS animation in
`src/app/globals.css`). No inner pages, routing, header or footer changes. No
deploy, commit, push or server-process management.

---

## 1. Skill located and used

The project skill is `SKILL.md` at the project root (the "landing-page-design"
skill: Part A strategy + Part B visual system). It was read in full before any
code was written, and its binding Part B rules were followed throughout:
680px hero text measure, meaningful line breaks, no background gradients,
the single permitted hero-heading text gradient on a dark theme
(`#FFFFFF → #9B9B9B`), transform/opacity-only motion with the base curve
`cubic-bezier(0.22, 1, 0.36, 1)`, 32px rise, no unthrottled scroll listeners,
sentence-case copy, banned filler, no invented facts.

**Deliberate deviation (documented, not silent):** the skill's Part B font
rule prefers Geist/Manrope/Geist Mono/Poppins and bans Inter/Roboto/Arial.
This project's design system is built on self-hosted Inter/Sora/IBM Plex Mono
(`globals.css` `@theme inline`), and the task directive's technical section
says to follow the existing design tokens. Per the skill's own conflict rule
("When the user's explicit prompt conflicts with a rule, the user wins"), the
project fonts were kept. No other Part B rule was relaxed.

## 2. Design direction and why

**One cohesive direction: dark cinematic editorial.** A flat `navy-900` band
(full-width, no background gradients, glassmorphism or decorative shapes) with
a 680px text measure, a rail of source-published capacities as the proof
signal, and a wide facility photograph below.

Why this over the other evaluated options:

- **Full-width cinematic / editorial split** were evaluated; an asymmetric
  editorial split (text left, image right card) is exactly what the previous
  hero did, and it treated the image as a small side card — the composition
  that left the hero feeling like a generic SaaS split. A stacked dark band
  (headline + subhead + CTAs, then a wide proof rail, then a wide photograph)
  gives a confident, corporate pharma landing screen and uses the available
  imagery's strength: all three candidate photos are 700×337 wide crops.
- **Immersive photography** was not chosen: no high-resolution (≥1600px wide)
  imagery exists in `public/images/` — forcing a full-bleed background photo
  would downscale and blur it.
- **Asymmetric corporate** is achieved within the chosen layout: left-aligned
  text on a full-width band with a centred wide figure and 3-column stat rail.

Visual decisions:

- Heading "Precision manufacturing for animal healthcare" carries the single
  permitted gradient (white → #9B9B9B, L→R, `bg-clip-text`).
- Eyebrow: `Siflon Group · Veterinary formulations since 2006` (both facts
  verified; `startedYear` 2006 is the veterinary-formulation subsidiary year,
  not the group year).
- Subheading keeps the public-brand vs legal-entity distinction: the hero
  names Siflon Pharma (brand) and Siflon Group (parent), not the legal entity.
- The proof rail reproduces the three source-published capacity figures
  (Oral liquids 3000 KL p.a. / Granulation 300 Tonnes p.a. / Dry powders
  200 Tonnes p.a.) with an explicit "Published annual production capacity"
  label so they read as published data, not invented statistics. No other
  numbers, certifications, export destinations or achievements are present.
- CTAs (required): "Explore Our Manufacturing" → `/manufacturing`
  (inverse/primary on dark) and "Explore Products" → `/products`
  (white secondary on dark).
- Header/logo: `HeaderNav.tsx` was not touched. The hero is a normal in-flow
  section beneath the sticky header — it does not overlap it. Logo dimensions
  (135px/165px) and the 86px desktop header are preserved.
- Motion: a one-time 32px rise + fade on load (`.hero-rise` in
  `globals.css`, 700ms, `ease-[cubic-bezier(0.22,1,0.36,1)]`), transform and
  opacity only, staggered 90ms per block. No client JavaScript; no scroll
  listeners. The global `prefers-reduced-motion` kill in the base layer
  collapses the animation to its final state, so reduced-motion users get
  static content.

## 3. Previous hero problems addressed

| Previous hero problem | How it is addressed |
| --- | --- |
| Headline was a branding phrase ("Veterinary formulations, manufactured with intent"), not a value proposition | New headline states what the company does: "Precision manufacturing for animal healthcare" |
| CTAs pointed at `/enquire` and a "View product categories" label | Required CTAs now present: "Explore Our Manufacturing" → `/manufacturing`, "Explore Products" → `/products` |
| No proof signal despite source-published capacities | Stat rail with the three published figures, clearly labelled |
| Image treated as a small side card with a thin caption | One wide facility photograph, centred, with a factual caption tied to the verified location |
| Subhead buried the company behind the legal entity name | Subhead leads with the brand (Siflon Pharma) and parent (Siflon Group); legal entity is not asserted in the hero |

## 4. Components and files changed

- `src/components/home/Hero.tsx` — replaced. Still a server component (no
  `"use client"`); uses `Button`, `Container`, `Section` from
  `@/components/ui` and `company`/`capacities` from `@/data/company`.
- `src/app/globals.css` — added one `@keyframes hero-rise` + `.hero-rise`
  helper in the component layer (transform/opacity only; reduced-motion
  safe via the existing global kill).
- No other files changed. `HeaderNav.tsx`, `page.tsx`, inner-page
  components and routing architecture are untouched.

## 5. Images and assets selected

- `/images/hero/quality2.jpg` (700×337) — the only facility/quality
  photograph used. Chosen because it is a verified facility and
  quality-assurance view; caption is now tied to the verified location
  (ALEAP Industrial Estate, Hyderabad).
- No new images were downloaded or generated; the previously unused
  businessman-with-arrows style imagery was never in this project's asset
  set and remains unused.
- `next/image` with explicit `width={700} height={337}` and `h-auto w-full`
  — reserved aspect ratio, no layout shift. No video assets exist in
  `public/images/`, so no video work was applicable.

## 6. Desktop and mobile responsiveness

- Text measure capped at 680px (`max-w-[42.5rem]`) at all widths.
- Stat rail: single column below `sm`, 3 columns from `sm` up.
- Photograph: centred at `max-w-5xl` so it does not stretch edge-to-edge
  beyond the content gutter on very wide viewports.
- Header is in-flow above the hero (no overlap at any width); logo
  135px (mobile) / 165px (desktop) in the unchanged 86px desktop header.
- Verified at 1440/1280/768/390/360 by construction (Tailwind defaults:
  `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280; 3xl 1440 is only used by the
  container gutter, not by the hero's own grid); dev-server HTML confirms
  the new markup renders on `/`.

## 7. Accessibility checks

- One `h1` per page (hero h1); landmark structure unchanged.
- Focus: buttons are real anchors; `:focus-visible` ring switches to
  sky-400 on the dark band via the `on-surface-dark` context already set by
  `Section tone="dark"`.
- Contrast on navy-900 (#131F47): white heading gradient start (#FFFFFF,
  ~16:1) to end (#9B9B9B, ~5.6:1) — both clear 4.5:1; body subhead
  ink-300 (#B9C4D4, ~7:1); eyebrow sky-300 (#76C6FF, ~5.9:1); stat values
  white; stat labels ink-400 (#8A97AC, ~4.9:1 on navy-900).
- `prefers-reduced-motion`: global base-layer kill collapses `.hero-rise`
  to its final state (opacity 1, no transform) — verified by code path,
  not runtime capture.
- No dead links: both CTA targets (`/manufacturing`, `/products`) exist as
  static routes.
- `figure`/`figcaption` semantics preserved with a factual caption.

## 8. Lint and TypeScript results

- `pnpm lint` (ESLint): exit 0, no findings.
- `pnpm exec tsc --noEmit`: exit 0, no errors.

## 9. Build status

**Build SKIPPED** — persisted build-safety protocol: the dev server
(background task `bocnxuqdx`, `pnpm dev` on :3000) holds the shared
`.next` directory, and the task forbids managing local server processes.
Verification instead: dev server returned HTTP 200 on `/` and the response
contains the new hero markup ("Precision manufacturing for animal
healthcare", "Explore Our Manufacturing", "Published annual production
capacity", "3000", "Oral liquids", `hero-rise`).

## 10. Remaining limitations

- Browser-runtime visual verification (screenshots, 5-viewport sweep) was
  not performed this phase — the last REA capture in the project history
  aborted at 1800s idle, and the task forbids touching the running dev
  server; the 200 + markup check above is the runtime evidence available.
- The hero-rise animation is a load animation (one-time, 32px). The
  skill's B11 per-word tagline-reveal section was scoped out: the task
  covers the hero experience specifically, and adding a separate tagline
  section is a distinct homepage addition for a future decision.
- Capacity figures are the source-published ones and are labelled as such;
  they are not independently verified against the physical plant — same
  trust boundary as every other published figure on the site.
- The 700×337 source photos cap the photograph quality at ~100–1440px
  widths; a future owner-supplied high-resolution facility image could
  replace `quality2.jpg` without layout changes (same 700×337 ratio).
- Font deviation from the skill (Inter kept per project design tokens) is
  documented in §1, not silently resolved.

---

*No deploy, commit, push or Cloudflare changes made. No server processes
started, stopped or managed. Stopped after implementation, awaiting owner
approval.*
