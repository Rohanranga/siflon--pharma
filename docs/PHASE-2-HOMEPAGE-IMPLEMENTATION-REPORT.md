# Siflon Pharma — Phase 2 Implementation Report (Homepage)

Date: 2026-12-09 · Status: **Phase 2 complete — stopped for owner approval before Phase 3.**

Scope honoured: complete production-quality homepage built on the approved Phase 1 design
system. No product specifications, certification claims, manufacturing claims, statistics,
customer claims, or social URLs were invented; unresolved items are listed as pending owner
decisions (§4). No deployment, no commit, no push, no Cloudflare change, no start/stop/restart
of any running server process. The original source folder is read-only and was not modified.

---

## 1. Homepage sections completed

All ten directive sections (nine content sections plus the header & navigation) are complete:

| # | Section | Component | Key content |
|---|---|---|---|
| 1 | Header & navigation | `HeaderNav` (the only client component) | Logo, anchor nav, prominent "Enquire" action, accessible mobile toggle with `aria-expanded`/`aria-controls`; keyboard-operable native elements |
| 2 | Hero | `Hero` | Dark-navy composition, brand intro built from `company` facts, two CTAs (enquiry + product categories), authentic facility/quality image (no fabricated claims, no generic stock) |
| 3 | Company introduction | `CompanyIntro` | Verified Siflon Group relationship, 1996 PTFE origin, 2006 veterinary subsidiary, founder, group operating areas; three source-verified service-theme cards |
| 4 | Manufacturing capabilities | `Manufacturing` | Only source-published facility location + three published annual capacity figures (3000 KL / 300 Tonnes / 200 Tonnes per annum); clear visual `<dl>` presentation, no invented statistics |
| 5 | Product portfolio | `ProductPortfolio` | Five verified categories, brand names only (no compositions/doses/claims); honest temporary interaction — per-category `mailto:` enquiry + "full catalogue coming soon" notice (no dead `/products` links, no route does not exist) |
| 6 | Quality & certifications | `Quality` | Neutral quality-focused introduction using the company motto; **zero** ISO/GMP/WHO-GMP/FDA claims, no certificate numbers/scopes/dates — Grep-verified across all home components |
| 7 | Facilities & presence | `Facilities` + `Presence` | Verified facility location (ALEAP Industrial Estate, Hyderabad); three-state franchisee outlet coverage with ≈-prefixed approximate counts and verified example towns; **duplicate outlet records (Dornala/Hosadurga) NOT merged** — flagged to owner |
| 8 | Enquiry CTA | `EnquiryCTA` | Verified `tel:` and `mailto:` routes only; no fake form (no backend implemented; the directive forbids pretending a form submits) |
| 9 | Footer | `Footer` | Identity, verified contact details, on-page navigation; **no social links** (none verified in source — inventing them is out of scope) |

Page composition: `src/app/page.tsx` — skip link → `HeaderNav` → `<main>` (8 sections) →
`Footer`, with page-level `metadata` (title/description/OG). Every section is a static server
component; `HeaderNav` is the only `"use client"` module.

## 2. Files created / modified

**Created (Phase 2 homepage components):**

| Area | Files |
|---|---|
| Home section components | `src/components/home/HeaderNav.tsx`, `Hero.tsx`, `CompanyIntro.tsx`, `Manufacturing.tsx`, `ProductPortfolio.tsx`, `Quality.tsx`, `Facilities.tsx`, `Presence.tsx`, `EnquiryCTA.tsx`, `Footer.tsx` |
| Barrel export | `src/components/home/index.ts` |
| Homepage | `src/app/page.tsx` — replaced the Phase 1 placeholder with the full homepage composition + page-level metadata |

**Unchanged from Phase 1 (reused, not re-authored):** `src/data/company.ts`, `src/data/products.ts`,
`src/data/outlets.ts` (data models), all UI primitives under `src/components/ui/`,
`src/app/globals.css`, `src/app/layout.tsx`, `docs/DESIGN-SYSTEM.md`,
`docs/PHASE-1-IMPLEMENTATION-REPORT.md`, `docs/PHASE-0-SOURCE-AUDIT.md`, and the read-only
source folder `exisitng website data/`.

No data model, primitive, layout, or configuration file was modified this phase.

## 3. Images and source assets used

All imagery is byte-identical copied from the read-only source crawl into `public/images/`
(dedicated subfolders to avoid name collisions). No Siflon Drugs project assets, no stock
imagery. Every `<Image>` usage carries explicit measured `width`/`height` (Grep-verified: 11
direct usages + the per-category product thumbnails + 3 service-theme images, all with
dimensions).

| Destination | Source (legacy crawl) | Used in |
|---|---|---|
| `/images/hero/quality2.jpg` | `img/quality2.jpg` | Hero (700×337) |
| `/images/company/group-diagram.jpg` | `img/quality3.jpg` | CompanyIntro group-structure figure (700×337) |
| `/images/manufacturing/cleanroom.jpg` | `img/img-service-3.jpg` | Manufacturing figure (700×337) + service-theme "Modern infrastructure" |
| `/images/quality/qa-lab.jpg` | `img/img-service-2.jpg` | Quality figure (700×337) + service-theme "Quality and commitment" |
| `/images/facilities/factory.jpg` | `img/img-service-1.jpg` | Facilities figure (700×337) + service-theme "Backward & forward integration" |
| `/images/presence/india-map.png` | `img/location-map.png` | Presence map (765×620) |
| `/images/products/*` (5 published) | source catalogue product images | ProductPortfolio per-category thumbnails (sifoxy, SIFTRIM, CALSIF-D, IVERSIF-Bolus, ENROSIF-100) |
| `/images/logo/logo.png`, `logo-compact.png` | source logo files | Header/Footer `Logo` primitive (byte-identical) |

**Held back (pending owner confirmation — see §4):** three additional product thumbnails in
`public/images/products/` (`SIFALBEN-TAB.jpg`, `FENSIF-Bolus.jpg`, `NICLON-Bolus.jpg`) are
asset-derived filenames that map to confirmed catalogue names (SIFALBEN-600 Tablets,
FENSIF-1500 Bolus, NICLON-1000 Bolus) but are not yet published in the data model.

## 4. Content requiring owner verification

Carried from Phase 0 §8 — **none of these were invented**; each is an open decision the owner
must resolve before the affected content can be published. The homepage ships with a neutral,
source-supported stance on every one of them.

1. **Brand wordmark naming** — "Siflon Pharma" vs "Siflon Drugs & Pharmaceuticals" (the new
   site currently uses both: "Siflon Pharma" as the wordmark, the full legal name in the data
   model and footer).
2. **Certification identifiers (ISO/GMP/FDA/WHO-GMP)** — still unverified in source; the
   Quality section intentionally carries no cert claims and says certification details will be
   published once confirmed.
3. **Outlet currency + duplicate records** — AP/TG/KA lists are unconfirmed; the duplicated city
   entries (DORNALA in AP, HOSADURGA in KA) are NOT merged and remain open.
4. **Source "5 major areas" vs. six-entity conflict** — the legacy about-us copy says "5 major
   areas" but then lists **six** group operating entities; the homepage lists all six without
   asserting a count. Owner to confirm the authoritative number/naming.
5. **Production domain + `NEXT_PUBLIC_SITE_URL`** — `siflonpharma.com` in `metadataBase` is a
   placeholder only; not yet the live production domain.
6. **Google Maps embed policy** — a NEW, properly-restricted key is required for any Maps
   embed. **Security note (record-only, redacted):** Phase 0 recorded the location of a leaked
   Google Maps key in the legacy crawl; the value is deliberately redacted here and must never
   be propagated into the new site.
7. **Held-back product thumbnail name mapping** — see §3; the three asset-derived filenames
   need owner confirmation of the intended catalogue-product pairing before they are published.
8. **"Full catalogue coming soon" temporary interaction** — confirm the intended end state
   (a dedicated products page vs. keeping the per-category mailto) so the temporary
   interaction can be replaced when that route ships.
9. **Site-presentation page intent** (PDF-style deck vs. web page) — open from Phase 0.
10. **Brochure filename typo** ("Broucher.pdf") — owner to confirm the corrected PDF.
11. **Cosmetic:** rename `package.json` (`siflon-pharma-scaffold` → project name) and replace
    the scaffold `README.md` — carried from Phase 1, may ride along with Phase 2 follow-up.

## 5. Responsive and accessibility checks

Static checks only (no server processes started/stopped, per the directive's "if safe without
managing running servers" acceptance clause):

- **Responsive:** breakpoints `md` / `lg` / `xl` / `3xl` used per component (e.g. hero &
  two-column sections collapse to single column below `lg`; product grid `md:grid-cols-2
  xl:grid-cols-3`; footer nav `sm:grid-cols-2 md:grid-cols-1`). Mobile navigation toggle
  appears below `lg`; desktop anchor nav is hidden on mobile.
- **Keyboard / focus:** every interactive element is a native keyboard-operable control
  (`<button>`, `<a>`). Global `:where(:focus-visible)` 3px navy-600 ring (offset 2px) on light
  surfaces; `.on-surface-dark :focus-visible` switches to sky-400 on the dark Hero/Enquiry/Footer
  sections. `sr-only-focusable` skip link present at the top of the page.
- **Touch targets:** 44px minimum on `md`/`lg` buttons (`h-11`/`h-13`); the mobile nav toggle
  is `h-11 w-11`.
- **ARIA:** `aria-expanded`/`aria-controls` on the mobile nav toggle; `aria-label` on both
  nav landmarks; decorative hamburger bars `aria-hidden`; `address` element used for the footer
  contact block.
- **Contrast (≥ 4.5:1 body / ≥ 3:1 large, per WCAG 2.1 AA):** ink-500 #5C6B84 = 5.4:1 on
  white (secondary/caption text); ink-700/800 body & headings on white/surface; navy-700
  #253C80 accents on light; ink-100/ink-300 + sky-300 on navy-900/navy-950 dark sections.
  No colour-only signalling — semantic labels accompany all colour cues; body links keep an
  underline in addition to colour.
- **Motion:** global `prefers-reduced-motion` kill (transitions + smooth scroll). Only a 150ms
  button colour transition exists; zero decorative animation.
- **Certification guardrail (Grep-verified):** a search across `src/components/home` for
  `ISO|GMP|FDA|WHO` returned **only** the doc comment in `Quality.tsx` — zero certification
  claims are rendered anywhere on the homepage.
- **Imagery:** every `next/image` has explicit `width`/`height` (no layout shift); every image
  carries descriptive `alt` text; no `fill=` usages.

## 6. TypeScript, lint and build results

| Check | Result |
|---|---|
| `pnpm exec tsc --noEmit` | **exit 0** — clean |
| `pnpm lint` | **exit 0** — zero findings in project source (the read-only crawl folder remains excluded via the Phase 1 ESLint ignore list) |
| `pnpm build` (Turbopack) | **exit 0** — "Compiled successfully"; 5/5 static pages generated; integrated "Linting and checking validity of types" step with **zero warnings**; route `/` = **7.02 kB** (First Load JS **121 kB**), `/_not-found` = 0 B |

**Pre-existing environment warning (not a project defect):** Turbopack logs "Next.js inferred
your workspace root … detected multiple lockfiles" and points at `C:\Users\uniqu\package-lock.json`
(a lockfile **outside** the project folder). The project's own `pnpm-lock.yaml` is present and
correct; the build succeeds regardless. Silence with `turbopack.root` in `next.config.ts` if
desired — out of scope this phase.

## 7. Known limitations

- **No browser-runtime verification performed this phase.** All responsive/accessibility
  checks are static (code + token + contrast review), consistent with the acceptance criterion
  "production build if safe without managing running servers" — no server was started, stopped
  or restarted. A browser pass (screenshots, mobile menu, no-overflow, console/CSP check) is
  recommended as a separate step before go-live.
- **Portfolio tiles are temporary `mailto:` interactions** until a dedicated products page
  exists; the "full catalogue coming soon" notice is intentional and honest, not a dead link.
- **Outlet counts are approximate** (≈-prefixed) and unverified in currency; the Dornala/Hosadurga
  duplicate records are deliberately **not** merged.
- **No social links** are rendered — the source provides no verified social URLs, so none are
  invented.
- **Quality section is intentionally bare of certification claims** (ISO/GMP/FDA/WHO-GMP)
  pending owner-verified evidence.
- **No browser verification, no deployment, no commit, no push** — all deferred to owner
  approval / a later phase.

## 8. Project isolation confirmation

- Work performed **only** inside `silflon-pharma-website new/`. No access to or modification of
  the Siflon Drugs, Siflon Pipes, or Siflon Group projects.
- Original source folder `exisitng website data/` **unmodified** (logo and imagery files were
  read-only-copied, byte-identical, into `public/images/`).
- Phase 0 and Phase 1 documentation intact and **not overwritten**
  (`docs/PHASE-0-SOURCE-AUDIT.md`, `docs/PHASE-1-IMPLEMENTATION-REPORT.md`,
  `docs/DESIGN-SYSTEM.md` untouched; this report is additive).
- **No** deployment, no commit, no push, no Cloudflare configuration change, and no
  start/stop/restart/replace of any running server process.
- The leaked Google Maps key value from the legacy crawl remains **recorded-only and redacted**
  (see §4 item 6); it was not propagated into the new site.

---

**Status: Phase 2 complete. Stopped for owner approval before Phase 3, per the directive.**
