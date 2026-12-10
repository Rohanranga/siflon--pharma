# Siflon Pharma — Design System (Phase 1)

Status: **Foundation approved for use in Phases 2+** — the token layer, typography,
layout/spacing rules and reusable primitives documented here are the single source of
truth for all page work. No complete pages have been built yet.

Project root: `silflon-pharma-website new/` · Authoritative content source:
`exisitng website data/` (never modified) · Phase 0 audit: `docs/PHASE-0-SOURCE-AUDIT.md`

---

## 1. Design direction

**Premise.** A premium, modern pharmaceutical manufacturing identity for Siflon Drugs &
Pharmaceuticals Pvt Ltd. The site must communicate manufacturing expertise, scientific
precision and quality, industrial capability and credibility, corporate maturity and
trust, and modern technology with professional presentation.

**Principles applied:**

| Principle | How it shows up |
|---|---|
| Distinctive, not templated | Palette sampled directly from the verified Siflon logo (navy #253C80 family + sky-blue molecular dots). No competitor layouts or assets; no Sun Pharma or generic pharma template. |
| Scientific precision | Cool slate-tinted "ink" neutrals (not pure grey), a mono accent face (IBM Plex Mono) for figures/specs, tight type tracking on display heads. |
| Industrial credibility | Restrained radii (6px), solid surfaces instead of glassmorphism, solid colour transitions instead of decorative motion. |
| Corporate maturity | Calm navy 900/950 depth scale for dark sections; consistent 64/96px section rhythm; uniform container. |
| No excessive gradients/animation | One 150ms colour transition on buttons; zero decorative animation; global `prefers-reduced-motion` kill-switch in base CSS. |

**What was deliberately NOT copied** (per the directive): no competitor branding,
layout, text or assets. The legacy siflonpharma.com theme (jQuery/Bootstrap 3 "on3step",
Revolution slider, Owl carousel, heavy fade-in animations) is retired; only its
verified *content facts* and *logo assets* carry forward.

---

## 2. Colour palette (HEX)

Grounded in colours sampled from `public/images/logo/logo.png` and `logo2.png`
(PIL pixel counts: navy #253C80 = 33,883 px dominant; secondary #3B63AD; sky
accents #4FB7E8 / #76C6FF).

### Brand — navy (primary)

| Token | HEX | Use |
|---|---|---|
| `navy-50` | #EEF2FB | Tints, selected rows |
| `navy-100` | #DCE5F7 | Hover states, chip fills |
| `navy-200` | #B9C9EC | Subtle borders on white |
| `navy-300` | #8FA7DC | Secondary ring borders |
| `navy-400` | #5F7FC4 | Focus ring on primary buttons |
| **`navy-500`** | **#3B63AD** | **Logo secondary blue** — hover/large accents |
| `navy-600` | #2F4F9A | Primary text-on-white links, default focus ring |
| **`navy-700`** | **#253C80** | **Logo dominant blue — primary buttons, key accents** |
| `navy-800` | #1B2E63 | Button hover |
| `navy-900` | #131F47 | Dark section surfaces |
| `navy-950` | #0B122B | Deepest dark surfaces, footer |

### Accent — sky (logo molecular dots)

| Token | HEX | Use |
|---|---|---|
| `sky-50`…`sky-200` | #F0FAFF / #DCF1FE / #B9E5FD | Light accent tints |
| **`sky-300`** | **#76C6FF** | **Logo light accent — focus ring on dark surfaces** |
| **`sky-400`** | **#4FB7E8** | **Logo accent — interactive highlights on dark** |
| `sky-500` | #2E9FCE | Hover on dark links |
| `sky-600` | #1F7FAD | Eyebrow labels on light surfaces (4.5:1+ on white) |

### Neutrals — ink (cool slate-tinted)

| Token | HEX | Note |
|---|---|---|
| `ink-50` | #F6F8FB | Page alt-surface (`surface` alias #F5F8FC) |
| `ink-100` | #EEF2F8 | Dark-section body text |
| `ink-200` | #DDE4EE | |
| `ink-300` | #B9C4D4 | Dark-section secondary text |
| `ink-400` | #8A97AC | Muted / disabled hints |
| `ink-500` | #5C6B84 | Secondary body text — **5.4:1 on white** |
| `ink-600` | #414F68 | |
| `ink-700` | #2D3A55 | Body text default (16px) |
| `ink-800` | #1E2A44 | Body text (base `color` on body) |
| `ink-900` | #131C30 | Headings on light |
| `ink-950` | #0C1220 | |
| `surface` | #F5F8FC | Alt section background |
| `surface-raised` | #FFFFFF | Card background |
| `line` | #D9E1EE | Borders / dividers |

### Semantic (all clear 4.5:1 on white; used for status only — never for large fills)

| Token | HEX |
|---|---|
| `success-500` / `success-600` | #1E7A46 / #175E37 |
| `warning-600` | #84530A |
| `danger-600` | #B42318 |

**Rules.**
- Light surfaces: text `ink-700`/`ink-800`, secondary `ink-500`, headings `ink-900`.
- Dark surfaces (`navy-900`): text `white`/`ink-100`, secondary `ink-300`; add class
  `on-surface-dark` so the focus ring switches to `sky-300`/`sky-400`.
- No gradients as decoration; flat tints only.

---

## 3. Typography

Loaded via `next/font/google` (self-hosted at build → no runtime Google Fonts
requests, no layout shift). Families on `<body>` as CSS vars, mapped to Tailwind
utilities in `@theme inline` (globals.css):

| Role | Family | Weights | Tailwind var / utility |
|---|---|---|---|
| Body & UI | **Inter** | 400–700 (variable) | `--font-inter` → `font-sans` |
| Display headings | **Sora** | 400 / 600 / 700 | `--font-sora` → `font-display` |
| Data / mono accents | **IBM Plex Mono** | 400 / 500 | `--font-plex-mono` → `font-mono` |

Rationale: Inter is neutral and highly legible (appropriate for regulated-industry
copy); Sora is geometric and modern without being decorative (headings carry the
"scientific precision" tone); Plex Mono is reserved for figures, batch/quantity
notations and spec captions.

Type scale (Tailwind text utilities, defined in `@theme`):

| Utility | Size / Line | Weight | Use |
|---|---|---|---|
| `text-display` | 56/64, −0.025em | 700 | Hero h1 |
| `text-h1` | 48/56, −0.02em | 700 | Page h1 |
| `text-h2` | 32/40, −0.015em | 700 | Section h2 |
| `text-h3` | 24/32, −0.01em | 600 | Sub-section |
| `text-h4` | 20/28 | 600 | Card / list heads |
| body | 16/26 (1.625) | 400 | Default paragraph |
| `text-sm` | 14/20 | 400/500 | Captions, meta |

Eyebrows: `text-xs` uppercase `tracking-[0.15em]` font-semibold, colour `sky-600`
(light) / `sky-300` (dark).

---

## 4. Layout & spacing

- **Container** (primitive `Container`): `max-w-[75rem]` (1200px), gutters 16px →
  24px (≥sm 640px) → 40px (≥xl 1280px). Every section uses it.
- **NarrowContainer**: `max-w-[42rem]` (~65ch) for long-form text.
- **Section rhythm** (primitive `Section`, `.section` CSS): 64px top/bottom mobile,
  96px desktop. Alternate `tone`: `light` (white) / `raised` (#F5F8FC) / `dark`
  (navy-900) to build page structure without borders.
- **Spacing scale:** Tailwind 4px base (`1` = 4px … `10` = 40px, `16` = 64px, `24` = 96px).
  Card padding: 24px (sm) / 32px (md). Card gap: 24px.
- **Breakpoints:** Tailwind defaults (`sm 640 / md 768 / lg 1024 / xl 1280 /
  2xl 1536`) + custom `3xl` = 1440px (`--breakpoint-3xl`) for wide-desktop
  refinement. Mobile-first: every component stacks by default.
- **Radii:** `rounded-brand` 6px (controls), `rounded-card` 8px (cards). No pill
  shapes, no 0 except structural dividers.

---

## 5. Component conventions (reusable primitives)

All in `src/components/ui/` (barrel: `@/components/ui`):

| Component | File | Contract |
|---|---|---|
| `Container` / `NarrowContainer` | `container.tsx` | Horizontal rhythm; `Container` = max-w 1200px + responsive gutters |
| `Button` | `button.tsx` | Variants `primary` `secondary` `ghost` `inverse` × sizes `sm 36px` `md 44px` `lg 52px`; renders `<button>` or `<a>` via `href`; `onDark` swaps focus ring; 150ms colour transition only; `disabled:opacity-50` |
| `Section` | `section.tsx` | Tones `light`/`raised`/`dark`; `bare` skips inner Container; standard rhythm |
| `SectionHeading` / `PageTitle` | `section-heading.tsx` | Eyebrow + title + description; `as="h1\|h2\|h3"`; `PageTitle` is the interior-page h1 pattern |
| `Logo` | `logo.tsx` | `variant="full\|compact"`, `onDark` (white CSS-filter treatment, single asset source of truth), `decorative` |

Conventions:
- One semantic heading level per page (`PageTitle` or `SectionHeading as="h1"`).
- Buttons: never icon-only without `aria-label`; min touch target 44px (`md`).
- Images: always via `next/image` with explicit `width`/`height` or aspect ratio.
- Links in body prose: `text-navy-600` + underline (underline kept, not just colour).
- Focus: global `:focus-visible` = 3px `navy-600` ring, 2px offset (5.9:1 on white);
  `.on-surface-dark` context switches it to `sky-400` (4.5:1 on navy-700).
- Dark surfaces carry the helper class `on-surface-dark`.

### Accessibility standards (target)
- WCAG 2.1 AA. Body ≥ 4.5:1; large text ≥ 3:1 (all scale pairs above verified).
- 1.4.13 focus visible (global rule). 2.1.1: full keyboard operability — all
  primitives are native elements (`<button>`, `<a>`). 1.4.13/2.3.3: global
  `prefers-reduced-motion` disables transitions and smooth scroll. 1.4.3: no
  colour-only signalling — semantic colour pairs carry text labels.
- `sr-only-focusable` helper for skip links.

---

## 6. Design rationale (summary)

1. **Logo-grounded palette** → the navy/sky brand is Siflon's own verified identity,
   not a template; every HEX traces to the logo asset.
2. **Cool neutrals** → slate-tinted inks keep long pharmaceutical copy calm and
   "lab-grade" rather than warm/corporate-generic.
3. **Restrained radii & flat surfaces** → industrial credibility; no glassmorphism,
   no gradient hero banners (explicitly avoided per directive).
4. **Self-hosted fonts via next/font** → performance (no external requests),
   CSP-friendly (no font domains needed — a lesson carried from the sibling
   Siflon Drugs project where removing Google Fonts domains was a Phase-12 fix).
5. **Token-first CSS (Tailwind v4 `@theme`)** → colours/typography are CSS
   variables, so a later owner decision (e.g. palette adjustment) is a one-file
   change with no component edits.
6. **Phase 0 constraints honoured** → no invented product specs, certification
   claims, statistics, testimonials or contact details anywhere in the foundation;
   the placeholder page uses only structural placeholder copy.

## 7. Pending owner decisions (carried from Phase 0 §8, not invented)

- Brand wordmark naming on the new site ("Siflon Pharma" vs "Siflon Drugs &
  Pharmaceuticals").
- Certification identifiers (ISO/GMP/FDA numbers) — still unverified in source.
- Outlet currency (AP/TG/KA lists, duplicates flagged in Phase 0 §6).
- Production domain + `NEXT_PUBLIC_SITE_URL` (currently `siflonpharma.com`
  placeholder in metadata).
- Google Maps embed policy — a NEW restricted key is required; the leaked key
  recorded in Phase 0 is redacted and must never be propagated.
- Site-presentation page intent (PDF-style deck vs web page).
- Brochure filename typo ("Broucher.pdf") — owner to confirm corrected PDF.
