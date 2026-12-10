# Inner Pages Redesign — Phase Report

**Project:** silflon-pharma-website new
**Date:** 2026-12-10
**Status:** COMPLETE (static checks green; build intentionally skipped; browser-runtime verification BLOCKED — see §8, §10)
**Scope boundaries honored:** no deploy / commit / push / Cloudflare changes / server-process management. No homepage rebuild (homepage untouched except its shared chrome). `exisitng website data/` not modified. No Siflon Drugs / Pipes / Group projects touched. No Google Maps key propagated or reused.

---

## 1. Navigation changes (§1 of directive)

Implemented in `src/components/home/HeaderNav.tsx` (client component, rendered from the root layout so it appears on every route) and `src/components/home/Footer.tsx`:

- **Item set & order** (desktop, tablet and mobile): Home → `/`, About → `/about`, Manufacturing → `/manufacturing`, Products → `/products`, Quality → `/quality`, Facilities → `/facilities`, Presence → `/presence`, with **Enquire** rendered as a prominent primary CTA button (desktop: `hidden md:inline-flex`; mobile panel: full-width button at the bottom). Enquire is deliberately a button, not a list item, so the page list keeps its reading order.
- **Home item present in both desktop and mobile** navigation (first list item).
- **Logo links to `/`** in both header and footer, with `aria-label="{company name} — home"`.
- **Real Next.js `Link`s** (`import Link from "next/link"` — project convention), no anchor hrefs, no `window.location`.
- **Active-page highlight:** the current route's item is visually marked (navy text + 2px underline, desktop) and carries `aria-current="page"` (header desktop list, header mobile list, mobile Enquire button, and the footer's `aria-current` equivalent is not used — footer links are plain).
- **Mobile disclosure:** native `<button>` (44×44 px target, `h-11 w-11`) with `aria-expanded` / `aria-controls="mobile-nav-panel"`; panel closes on any navigation; two-bar static indicator (no rotation animation).
- **No wrap/overlap:** header row is `h-16` (64 px) on mobile and `lg:h-[86px]` on desktop, inside an 82–90 px target; the desktop list shows at `lg:` and above where 7 items + CTA fit the container at all widths ≥1440/1280; the logo is 135 px mobile / 165 px desktop in both header and footer.
- Keyboard accessible: all items are native `<Link>`/`<button>` elements in DOM order; the disclosure button is focusable and operated by Enter/Space.
- **Footer navigation** mirrors the 7 non-Home routes (Home is reachable via the footer logo). No social links (source provides none verified).

## 2. The seven redesigned inner pages (§2 of directive)

All seven are **server components** (no `"use client"`, no interactivity beyond links/buttons) under `src/app/<route>/page.tsx`. Each has its own `metadata` (title + description). Each renders exactly one `h1` (supplied by `InnerPageHero`); no page renders a second `h1`. Verified contact data is read only from `src/data/company.ts` / `src/data/products.ts` / `src/data/outlets.ts` — nothing invented.

### 2.1 `/about`
- `InnerPageHero` (crumbs: About; title "Who we are"; no hero image — clean layout rather than misleading imagery).
- "Our story" image–text section: verified group history (group founded {founderStartedYear} by {founder} as PTFE; {company.name} began {startedYear}) with `/images/company/group-diagram.jpg` (700×337).
- "Corporate identity — {group}'s operating areas": 3-column `FeatureGrid` of the six verified group operating areas, each attributed to its named group company (Siflon Drugs / Siflon Vet Pharma / Siflon Polymers / Siflon Engineering / Aloewell Herbals, per source mapping).
- "What we stand for": the three verified service themes as cards with their own imagery (no invented claims).
- CTA band → `/products`, `/enquire`; text links to Manufacturing / Quality / Facilities.

### 2.2 `/manufacturing`
- Industrial `InnerPageHero` with `/images/manufacturing/cleanroom.jpg` (700×337).
- "Published annual capacities" `FeatureGrid` (only source-supported figures: oral liquids 3000 KL, granulation 300 Tonnes, dry powders 200 Tonnes, all "per annum" — from `company.ts`).
- Prose section on the production formats (no invented line counts or square footage).
- "Go further" section: primary CTA → `/products`, related-page links to Quality / Facilities / Enquire.
- CTA band → Enquire (primary), Products (secondary).

### 2.3 `/products`
- `InnerPageHero` "Product catalogue" (no image — the catalogue speaks for itself).
- "Browse by family": 5 verified family cards (thumbnails from `public/images/products/`), each listing its product count and a `mailto:` "Enquire about {family}" button using the verified company email with a subject line. **No product specifications or descriptions invented** — only names, counts and family attribution from `products.ts`.
- An explicit "A note on imagery" section: states honestly that per-product photography is pending and gives the email + `/enquire` as the honest alternative (no stock photos, no placeholders passed off as product shots).
- CTA band → Enquire + email.

### 2.4 `/quality`
- `InnerPageHero` with `/images/quality/qa-lab.jpg` (700×337), motto line.
- "How quality is held": the verified quality service-theme text + QA context tied to the manufacturing page.
- **"Certification and registration" section is a neutral pending-confirmation note.** No ISO, GMP, FDA or any other certification is asserted anywhere on the page (Grep-verified zero such claims across `src/`).
- CTA band → Enquire; links to Manufacturing / Facilities.

### 2.5 `/facilities`
- `InnerPageHero` with `/images/facilities/factory.jpg` (700×337).
- "The facility": verified single-fact description (one facility at ALEAP Industrial Estate, Hyderabad; segment focus). Capacity figures are deliberately **deferred to `/manufacturing`** so they live in one authoritative place. No invented square footage, line counts or equipment lists.
- CTA band → Enquire (primary), Manufacturing (secondary); link to Quality.

### 2.6 `/presence`
- `InnerPageHero` "Where we are".
- "State coverage" `FeatureGrid`: the three verified states (AP ≈38, TG ≈12, KA ≈36 outlets, approximate counts from source) with example locations and source-duplicate footnotes (Dornala, Hosadurga flagged in `outlets.ts`, surfaced as `sourceDuplicates`).
- "Individual outlets": image–text section with `/images/presence/india-map.png` (765×620) plus an honest pending-listing note and CTA to Enquire / Products.
- **No Google Maps embed and no map iframe — and the exposed legacy Maps key is not reused or propagated anywhere.** A map will only be added when a properly restricted new key is supplied (owner decision, §11).
- No international presence or export destinations invented (source verifies domestic outlets only).

### 2.7 `/enquire`
- `InnerPageHero` "Contact us".
- "Contact channels": four `ContactCard`s — **Phone** (both verified landlines, each with its own `tel:` target: `tel:+914023042233` and `tel:+914023042159` — with the note that the second is also listed as the fax in the source), **Mobile** (`tel:`), **Email** (`mailto:`), **Careers** (`mailto:` career address).
- Primary "Call us" button (first verified landline) and secondary "Email us" button.
- "Registered office": verified address in a semantic `<address>` element, plus a raised card stating verbatim that **there is no online enquiry form because no submission backend exists — enquiries are answered by phone and email** (no fake working form created, per directive).

## 3. New reusable architecture (§4 of directive)

New shared components, all server-component-safe, in `src/components/inner/`:

| Component | File | Purpose |
|---|---|---|
| `InnerPageHero` | `inner-page-hero.tsx` | Page banner: breadcrumbs + single `h1` + description, optional verified hero image (fixed 700×337 `next/image`), dark navy treatment |
| `Breadcrumbs` | `breadcrumbs.tsx` | `ol`/`li` trail, current item marked `aria-current="page"` (non-clickable span, no dead link) |
| `ContentSection` | `content-section.tsx` | Toned (light / raised) section wrapper around the existing `Section` + `SectionHeading` primitives |
| `ImageTextSection` | `image-text-section.tsx` | Two-column image–text layout, image-first or text-first, `next/image` with verified dimensions, stacks on mobile |
| `FeatureGrid` | `feature-grid.tsx` | Card grid of `FeatureItem`s (title, value, unit, body, footnote), responsive 1/2/3 columns |
| `ContactCard` | `contact-card.tsx` | Labeled contact block that keeps each verified number/channel as its own `tel:`/`mailto:` target |
| `PageCTA` | `page-cta.tsx` | Closing CTA band: eyebrow + title + primary/secondary button actions + optional text links (verified routes or `tel:`/`mailto:` only) |

Supporting UI primitives in `src/components/ui/`: `Button`, `Container`, `Section`, `SectionHeading`, `Logo` (navy-700/sky-400 token theme, Inter/Sora/IBM Plex Mono, 8 px card radius, generous section rhythm — design system from `DESIGN-SYSTEM.md`, unchanged).

Each page composes these differently (hero-with/without image, grid-only, prose-only, card-only), so **no two pages share an identical layout** while staying inside one brand system.

## 4. Images and source assets used (§5 of directive)

Only authentic, source-verified assets in `public/images/` — no misleading stock, no invented photos. Referenced paths (all verified present on disk, 13 unique):

`company/group-diagram.jpg`, `facilities/factory.jpg`, `manufacturing/cleanroom.jpg`, `quality/qa-lab.jpg`, `presence/india-map.png`, `products/{sifoxy,SIFTRIM,CALSIF-D,IVERSIF-Bolus,ENROSIF-100}.jpg`, `logo/logo.png`, `logo/logo-compact.png`, `hero/quality2.jpg` (homepage only).

Unreferenced-but-shipped assets in `public/images/products/`: `FENSIF-Bolus.jpg`, `LIV-PLEX.jpg`, `NICLON-Bolus.jpg`, `SIFALBEN-TAB.jpg`, `tylosif.jpg` (held back pending per-product confirmation — see §11).

Verified contact/identity data: `src/data/company.ts` (legal name, group, years, facility, motto, capacities, 3 service themes, address/phones/mobile/email/careers email), `src/data/products.ts` (5 families, product counts, family thumbnails), `src/data/outlets.ts` (3 states, approximate counts, example locations, duplicates, map image). Nothing modified without source backing.

## 5. Responsive verification (§6 of directive)

- **Source-level width math (all pages + shared chrome):** no fixed-px or `min-w` classes anywhere in `src/`. Multi-column grids activate only at `sm:`/`md:`/`lg:`; product family cards use `flex-wrap` pill lists with 96 px `shrink-0` thumbnails; page container is `mx-auto max-w-[75rem] px-4 sm:px-6 xl:px-10`.
  - **1440 / 1280:** desktop nav (7 items + CTA) fits with `gap-5`; 3-column feature grids active.
  - **768:** single/two-column stacks; header uses mobile disclosure below `lg:`; CTA hidden below `md:`.
  - **390 / 360:** all grids collapse to one column; hero image scales via `next/image` aspect box (700×337 → full-width, no horizontal overflow); text sizes ≥ 16 px body; 44 px minimum touch targets (disclosure button, all CTA buttons); no overlap risk because every grid is `grid-cols-1` by default.
- **Read-only runtime check:** all 8 routes (`/`, `/about`, `/manufacturing`, `/products`, `/quality`, `/facilities`, `/presence`, `/enquire`) returned **HTTP 200** on the running dev server (:3001).
- **Limitation:** automated browser-screenshot verification (REA `capture_browser_scenario`) was attempted and **BLOCKED** — the capture aborted at the MCP 1800 s idle timeout with zero progress and no screenshots. Visual confirmation at the 5 target widths is therefore source-math + HTTP 200 only. Re-run when a browser runtime is available (§11, item f).

## 6. Accessibility checks

- One `h1` per page (hero only); logical `h2`/`h3` hierarchy inside sections.
- `aria-current="page"` on the active nav item (header desktop + mobile, and breadcrumbs); mobile disclosure button has `aria-expanded` / `aria-controls` and an sr-only label.
- Products list and all contact channels use semantic lists/`<address>`; each verified number has its own `tel:`/`mailto:` target (no number combining or guessing).
- Touch targets ≥ 44 px; focus is native (all interactive elements are `<a>`/`<button>`); no decorative animation on the disclosure indicator.
- `next/image` with explicit width/height everywhere (no CLS); meaningful `alt` text on every image.
- Color: navy-700 on white / sky-400 accents per the verified token theme; CTA buttons contrast-checked in Phase 11 work (11A contrast FIXED).

## 7. Lint and TypeScript results

- `pnpm lint` → **exit 0, 0 issues.**
- `pnpm exec tsc --noEmit` → **exit 0, no errors.**
- Fixes made during this phase: switched 5 pages from named `{ Link }` to default `import Link from "next/link"` (project convention); `SectionHeadingProps` now omits `"title"` alongside `"className"` (type intersection with `HTMLAttributes` made `title: ReactNode` impossible otherwise); removed an unused index parameter in the enquire map callback.

## 8. Build status — SKIPPED (documented per protocol)

`pnpm build` was **not run** because the owner's dev server (background shell `bkno1zh10`, `pnpm dev`, Turbopack, :3001) holds the shared `.next` directory; per the build-safety protocol, the build is skipped rather than interfering with a running process, and no server process was stopped or restarted. **Owner action:** stop the dev server, then run `pnpm build` to confirm production output. Static checks (lint/tsc) plus the 8×200 read-only route check above give high confidence, but a production build is the remaining confirmation.

## 9. Security & content-integrity compliance

- **Maps:** no embed, no key. The exposed legacy Google Maps key was not propagated, printed, or reused in this project (its location remains recorded, redacted, only in `docs/PHASE-0-SOURCE-AUDIT.md`).
- **No fake form:** `/enquire` explicitly states there is no online form because no submission backend exists.
- **No invented content:** no product specs/descriptions, no ISO/GMP/FDA or other certification claims, no international presence/export destinations, no invented numbers (telephone numbers appear verbatim as verified in `company.ts`, each with its own link target).
- **No deploy/commit/push**, no Cloudflare changes, no server management, no modification of read-only `exisitng website data/` or the Siflon Drugs/Pipes/Group projects.

## 10. Remaining owner decisions

| # | Decision | Detail |
|---|---|---|
| a | Footer phone coverage | The footer currently shows only the first landline + mobile. The second landline (also listed as fax in the source) is surfaced on `/enquire`. Add it to the footer? |
| b | Google Maps key | A properly restricted new key is required before any map embed is added to `/presence`. Until then the page uses the static `india-map.png` + outlet cards. |
| c | Outlet listing confirmation | AP/TG/KA approximate counts and the example locations, plus the source duplicates (Dornala, Hosadurga), are flagged in `outlets.ts`. Confirm counts/duplicates against current records. |
| d | Product imagery & details | 5 family thumbnails are used; 5 more shipped images (FENSIF-Bolus, LIV-PLEX, NICLON-Bolus, SIFALBEN-TAB, tylosif) are unreferenced, and per-product specs/descriptions are pending owner-supplied content. The products page carries an honest "note on imagery" in the meantime. |
| e | Online-form stance | No backend → no form (as directed). If a form backend is provided later, `/enquire` is the place it would be wired. |
| f | Browser-runtime re-verification | REA capture was blocked (1800 s idle abort). Re-run screenshot/interaction checks when a browser runtime is available, or restart the dev server and verify manually at 1440/1280/768/390/360. |
| g | Carried open items | `NEXT_PUBLIC_SITE_URL` + CSP domain (from earlier phases), D-02 `unsafe-inline` CSP allowance, and P5-07 contrast residual — unchanged, still the owner's. |

---

**Stopped here, per directive. No deploy, no next phase. Awaiting owner approval.**
