# Siflon Pharma — Phase 1 Implementation Report (Design Foundation)

Date: 2026-12-09 · Status: **Phase 1 complete — stopped for owner approval before Phase 2.**

Scope honoured: design foundation + reusable primitives only. No complete homepage or
other pages were built. No product specifications, certification claims, manufacturing
claims, statistics, testimonials, or contact details were invented; unresolved items
are listed as pending owner decisions (§7).

---

## 1. Design direction established

Premium modern pharmaceutical identity for Siflon Drugs & Pharmaceuticals Pvt Ltd,
communicating manufacturing expertise, scientific precision & quality, industrial
capability & credibility, corporate maturity & trust, and modern technology with
professional presentation.

- Palette grounded in the verified Siflon logo (navy #253C80 family + sky molecular
  dots), not a template; no competitor (incl. Sun Pharma) branding/layout/text/assets
  copied.
- Legacy siflonpharma.com theme (jQuery/Bootstrap 3, Revolution slider, Owl carousel,
  heavy animations) retired — only verified content facts and logo assets carry
  forward.
- No excessive gradients, unnecessary animations, or cluttered layouts: one 150ms
  button colour transition, zero decorative animation, global
  `prefers-reduced-motion` kill, flat surfaces, restrained radii.

Full rationale: `docs/DESIGN-SYSTEM.md` §1 & §6.

## 2. Files created / modified

**Created (new Next.js App Router + TS + Tailwind v4 project inside the existing
folder, via `create-next-app` scaffold-into-temp-then-merge; scaffold temp dir fully
removed):**

| Area | Files |
|---|---|
| Toolchain | `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `next-env.d.ts`, `node_modules/` |
| Global tokens | `src/app/globals.css` — rewritten: `@theme` navy/sky/ink/semantic + type-scale tokens, `--breakpoint-3xl` (1440px), radii; `@theme inline` font mappings; base-layer body/heading/focus/reduced-motion rules; `.section` + `.sr-only-focusable` helpers |
| Layout | `src/app/layout.tsx` — rewritten: next/font (Inter, Sora 400/600/700, IBM Plex Mono 400/500) self-hosted; metadata (title template, verified-facts description, `metadataBase: https://siflonpharma.com`, OG en_IN) |
| Primitives | `src/components/ui/container.tsx`, `button.tsx`, `section.tsx`, `section-heading.tsx`, `logo.tsx`, `index.ts` (barrel) |
| Verification page | `src/app/page.tsx` — explicitly-marked Phase 1 placeholder (NOT the homepage; replaced in Phase 2) |
| Brand assets | `public/images/logo/logo.png` (71,580 B), `public/images/logo/logo-compact.png` (10,894 B) — byte-identical copies of the source logo files; **source folder untouched** |
| Documentation | `docs/DESIGN-SYSTEM.md` (this phase), `docs/PHASE-1-IMPLEMENTATION-REPORT.md` (this file) |

**Removed:** scaffold demo SVGs `public/{file,globe,next,vercel,window}.svg`.

**Pre-existing and untouched:** `docs/PHASE-0-SOURCE-AUDIT.md`, `exisitng website
data/` (entire source folder — read-only reference; now explicitly excluded from
linting, not modified). The scaffold's default `README.md` remains (to be replaced
with a project README in a later phase) and `package.json` still carries the
scaffold name `siflon-pharma-scaffold` (cosmetic, to be renamed with the README).

**Config fix applied this phase:** `eslint.config.mjs` — added `exisitng website
data/**` to the ignore list so the standalone `pnpm lint` does not scan the
read-only legacy crawl (thousands of minified third-party scripts, incl. a
third-party Maps API file). The crawl folder is not modified; the tooling simply
skips it.

## 3. Colour & typography decisions

**Colour** (full HEX tables in `docs/DESIGN-SYSTEM.md` §2):
- `navy` 50–950, anchors verified from the logo: **500 #3B63AD**, **700 #253C80**
  (dominant, primary buttons), 600 #2F4F9A (links on white, default focus ring).
- `sky` 50–600 overriding Tailwind defaults, anchors **300 #76C6FF**, **400 #4FB7E8**
  (focus ring on dark surfaces), 600 #1F7FAD (eyebrows on light).
- `ink` 50–950 cool slate-tinted neutrals; 500 #5C6B84 = 5.4:1 on white (secondary
  text); 700/800 body; 900 headings. Plus `surface` #F5F8FC, `surface-raised` #FFF,
  `line` #D9E1EE.
- Semantic status colours: success #1E7A46/#175E37, warning #84530A, danger #B42318
  (all ≥ 4.5:1 on white).

**Typography** (§3 of the design system): Inter (variable, body/UI), Sora
(400/600/700, display headings), IBM Plex Mono (400/500, data accents) — all via
`next/font/google`, self-hosted at build (no runtime Google Fonts domain, CSP-friendly,
no layout shift). Type scale `text-display` 56/64 → `text-h4` 20/28; body 16/26 (1.625).

## 4. Components implemented

All in `src/components/ui/`, exported from the barrel `@/components/ui`:

| Primitive | Contract |
|---|---|
| `Container` / `NarrowContainer` | 1200px / 672px; gutters 16/24/40px responsive |
| `Button` | 4 variants (primary/secondary/ghost/inverse) × 3 sizes (36/44/52px); `<button>` or `<a>`; `onDark` focus-ring swap; disabled state |
| `Section` | tones light/raised/dark; standard 64/96px rhythm; `bare` option |
| `SectionHeading` / `PageTitle` | eyebrow + title + description; `as` heading level; dark variant |
| `Logo` | full/compact; `onDark` white-filter treatment; `decorative` |

## 5. Accessibility considerations

- Target WCAG 2.1 AA. Body text ≥ 4.5:1 (ink-500 5.4:1, ink-700 ~11:1, ink-800 ~13:1);
  large text ≥ 3:1 (all heading pairs verified).
- 1.4.13 focus visible: global `:focus-visible` 3px navy-600 ring (5.9:1 on white),
  offset 2px; `.on-surface-dark` context switches to sky-400 (4.5:1 on navy-700).
- 2.1.1: every primitive is a native keyboard-operable element (`<button>`, `<a>`);
  minimum 44px touch target on `md` buttons.
- 2.3.3: global `prefers-reduced-motion` disables transitions and smooth scroll.
- 1.4.3: no colour-only signalling; semantic colours carry text labels; body links
  keep underline in addition to colour.
- `sr-only-focusable` helper included for skip links.

## 6. Static-check results (no server processes started/stopped)

| Check | Result |
|---|---|
| `pnpm exec tsc --noEmit` | **exit 0** |
| `pnpm build` (Turbopack) | **exit 0** — "Compiled successfully", 5/5 static pages generated, routes: `/` 5.47 kB (First Load 119 kB) and `/_not-found`, shared 120 kB; integrated "Linting and checking validity of types" step: **zero warnings** |
| `pnpm lint` standalone | **exit 0** — after adding `exisitng website data/**` to the ESLint ignore list (the bare `eslint` script scans the whole working dir; the read-only crawl folder must be skipped). Zero findings in project source. |

No deployment, no commit, no push, no Cloudflare change, no running-server management.

## 7. Pending owner decisions (carried from Phase 0 §8 — none invented)

1. Brand wordmark naming on the new site ("Siflon Pharma" vs "Siflon Drugs &
   Pharmaceuticals").
2. Certification identifiers (ISO/GMP/FDA numbers) — still unverified in source.
3. Outlet currency (AP/TG/KA lists; duplicates flagged in Phase 0 §6).
4. Production domain + `NEXT_PUBLIC_SITE_URL` (`siflonpharma.com` is a metadata
   placeholder only).
5. Google Maps embed policy — a NEW restricted key is required. **Security note
   (record-only, redacted):** Phase 0 recorded the location of a leaked Google Maps
   key in the legacy crawl; the value is deliberately redacted here and must never
   be propagated into the new site.
6. Site-presentation page intent (PDF-style deck vs web page).
7. Brochure filename typo ("Broucher.pdf") — owner to confirm corrected PDF.
8. Cosmetic: rename `package.json` (`siflon-pharma-scaffold` → project name) and
   replace the scaffold `README.md` — can ride along with Phase 2.

## 8. Isolation confirmation

- Work performed **only** inside `silflon-pharma-website new/`. No access to or
  modification of the Siflon Drugs, Siflon Pipes, or Siflon Group projects.
- Original source folder `exisitng website data/` **unmodified** (logo files were
  read-only-copied, byte-identical).
- Phase 0 documentation intact (`docs/PHASE-0-SOURCE-AUDIT.md` untouched; new docs
  are additive).
- **No** deployment, commit, push, Cloudflare configuration change, or
  start/stop/restart/replace of any running server process.
