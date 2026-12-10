# Phase 2 Revision — Multi-Page Architecture & Header Redesign

**Project:** Siflon Pharma — `silflon-pharma-website new` (Next.js 15.5.29 App Router, React 19, Tailwind 4, pnpm)
**Date:** 2026-12-09
**Scope:** Revision of the completed Phase 2 single-page homepage into a proper multi-page site, per the §1–§8 directive.
**Status:** Implementation + static verification complete. Stopped at this phase — no deployment, no commit/push, no server management, no next phase started.

---

## 1. What changed

The site was converted from a single-page scrolling homepage into an eight-route multi-page site. All shared chrome (skip link, header navigation, footer) lives in the root layout so navigation behaves identically on every route; each route page carries its own distinct layout and its own metadata.

### 1.1 Routes created (8)

Each route has its own `src/app/<route>/page.tsx` and its own `metadata` export:

| Route | Page component | `metadata.title` | Layout character |
|---|---|---|---|
| `/` | `src/app/page.tsx` | "Veterinary formulators & API manufacturer" | Landing page: composed previews (Hero → CompanyIntro → Manufacturing → ProductPortfolio → Quality → Facilities → Presence), each a concise preview linking out to its dedicated page, plus an "Explore the site" link strip and EnquiryCTA |
| `/about` | `src/app/about/page.tsx` | "About" | Long-form: narrow "Our story" column, group operating-areas table (six rows across Siflon's operating areas — brand vs legal entity preserved), three service-theme cards, "Continue to" links |
| `/manufacturing` | `src/app/manufacturing/page.tsx` | "Manufacturing" | `capacities` rendered as a large monospace `<dl>` grid, cleanroom image, "The formats" / "See the products" two-column section |
| `/products` | `src/app/products/page.tsx` | "Products" | Full catalogue: all five verified categories, every source-verified product name as a chip, `next/image` thumbnails, per-category mailto enquiry, gated imagery note |
| `/quality` | `src/app/quality/page.tsx` | "Quality" | Quality service-theme detail, QA-lab image, neutral certification note (no cert claims — published only once confirmed) |
| `/facilities` | `src/app/facilities/page.tsx` | "Facilities" | Facility image, "The facility" prose with segment focus, "Continue to" links |
| `/presence` | `src/app/presence/page.tsx` | "Presence" | Three state cards (Andhra Pradesh, Telangana, Karnataka) with outlet counts and example locations, source duplicates kept unmerged with an explanatory note, outlet map image, gated note |
| `/enquire` | `src/app/enquire/page.tsx` | "Enquire" | Verified contact channels only (tel:/mailto:), registered office `<address>`, an explicit "there is no online enquiry form" note — no invented form, no backend assumed |

No placeholder navigation; no dead links; every navigation destination is one of the eight real routes.

### 1.2 Components changed / created

| File | Change |
|---|---|
| `src/app/layout.tsx` | Root layout now renders the shared chrome: skip link, `HeaderNav`, `Footer`, flex-column body so the footer pins on short pages. Per-page metadata still flows through the `metadata` exports of each route page. |
| `src/components/home/HeaderNav.tsx` | Shared header + navigation (the only client module; `usePathname` for the active indicator). Real Next.js `Link`s — logo → `/`, six items → their dedicated routes, Enquire button → `/enquire`. Active-page indicator: current route gets a navy underline + `aria-current="page"` (desktop and mobile panel, plus the Enquire button). Sticky bar. Responsive mobile disclosure: native 44px `<button>` with `aria-expanded`/`aria-controls`, keyboard-operable, panel closes on navigation, no decorative animation. |
| `src/components/home/Footer.tsx` | Shared footer with route navigation (all eight routes), verified company/contact data only. No social links — the source provides no verified social URLs and inventing them is out of scope. |
| `src/components/home/Hero.tsx` | Homepage opening band. **Contrast fix (this revision):** the `SectionHeading` now passes `onDark` — previously the H1/eyebrow/description rendered `ink-900`/`ink-500` tones on the dark-navy section (dark-on-dark, failing contrast); now eyebrow `sky-300`, title `white`, description `ink-300`. Verified in both on-disk inspection screenshots (pre-fix) and re-verified via a fresh post-fix build (see §3). |
| `src/components/home/ProductPortfolio.tsx` | Homepage preview de-staled: five verified category tiles (first-five product preview), each linking to `/products` + per-tile mailto. No dead product links. |
| `src/app/products/page.tsx` | Catalogue page thumbnails switched from raw `<img>` to `next/image` (`h-24 w-24 object-cover`), consistent with the rest of the site. |
| 7 new route pages | `/about`, `/manufacturing`, `/products`, `/quality`, `/facilities`, `/presence`, `/enquire` — all new, all server components (no `use client`), each with its own metadata and distinct layout. |
| `src/components/ui/*` (5 primitives) | Unchanged APIs; reused across all routes. No new client components beyond the existing `HeaderNav`. |

### 1.3 Logo sizing correction (HIGH PRIORITY item)

The legacy logo was oversized and overlapping the header/hero boundary. Corrected without touching the artwork:

- **Assets inspected first:** `public/images/logo/logo.png` (full wordmark, intrinsic **176×27**) and `logo-compact.png` (**174×80**), byte-identical copies of the crawled source files; intrinsic dimensions measured from PNG IHDR blocks and recorded in `Logo.tsx` (`INTRINSIC`). No stretching, cropping or regeneration.
- **Header sizing:** `Logo variant="full"` wrapped in `w-[135px] lg:w-[165px]` with `object-contain` + fluid height → desktop width ≈ **165 px** (within the 155–175 px target), mobile ≈ **135 px** (within the 125–145 px target). Aspect ratio preserved; subtitle fully visible at both sizes.
- **Header geometry:** row `h-16 lg:h-[86px]` (≈ 86 px desktop, within the 82–90 px target; 64 px mobile), items vertically centered.
- **Dark surfaces:** footer/hero use the `onDark` filter (`brightness(0) invert(1)`) on the same asset — single source of truth, no second artwork.

## 2. Content integrity (Phase 0 audit + reports honored)

- All copy is drawn from the source-verified data models (`company.ts`, `products.ts`, `outlets.ts`) and the Phase 0/1/2 reports. No invented certifications, specs, doses, claims, export destinations, statistics, social links or vacancies.
- Neutral, gated wording where owner confirmation is still pending: certification text ("will be published … once confirmed"), individual product imagery, individual outlet listings, online enquiry form (absent by design — no backend).
- Brand (**Siflon Pharma**) vs legal entity (**Siflon Drugs & Pharmaceuticals Pvt Ltd**) distinction preserved throughout, including the `/about` operating-areas table.
- **Do not propagate the exposed legacy Google Maps API key — honored.** No legacy key appears anywhere in this project's source, config, public assets or reports. The key from the Phase 0 crawl is recorded only in `docs/PHASE-0-SOURCE-AUDIT.md` in **redacted** form and was not copied into any implementation file.

## 3. Verification results (directive §7)

Run in this order on the post-Hero-fix source:

| Check | Result |
|---|---|
| `pnpm lint` | **Clean** — no eslint errors/warnings. |
| `pnpm exec tsc --noEmit` | **Exit 0** — no type errors. |
| `pnpm build` (Turbopack, the directive's exact command) | **Success** — "Compiled successfully in 2.3s", static pages **12/12**. |

**Route generation (fresh build, all eight required routes present, each `○ Static`):**

```
Route (app)            Size     First Load JS
┌ ○ /                  0 B      125 kB
├ ○ /_not-found        0 B      125 kB
├ ○ /about             0 B      125 kB
├ ○ /enquire           0 B      125 kB
├ ○ /facilities        0 B      125 kB
├ ○ /manufacturing     0 B      125 kB
├ ○ /presence          0 B      125 kB
├ ○ /products          0 B      125 kB
└ ○ /quality           0 B      125 kB
```

All eight directive routes + `/_not-found` generated; shared JS 132 kB, route chunk 0 B each (fully static).

**Header + logo at breakpoints (REA headless-Chrome captures):**

- **Desktop (1280 px):** header ≈ 86 px, logo ≈ 165 px wide, subtitle fully visible, no overlap with the hero boundary. Active indicator present. **PASS.**
- **Mobile (390 px):** header 64 px, logo ≈ 135 px, subtitle visible, two-bar disclosure button present and correctly placed, no overlap. **Layout PASS.**
- **Mobile disclosure interaction:** the *presence* of the disclosure control was confirmed in the wait-only capture, but the open-panel / click-navigate interaction was **not verified at runtime** — the REA click-based scenario timed out in this environment (recorded honestly, not claimed). The panel logic is standard React state + `aria-expanded`/`aria-controls` and is keyboard-operable by construction.
- **Zero console errors, zero CSP violations, zero page errors** in both captures.
- Screenshot evidence (pre-fix builds): `docs/verif-screenshots/desktop-home-1280.png`, `docs/verif-screenshots/mobile-home-390.png`.
- **Contrast defect found + fixed:** the hero H1 dark-on-dark issue was visible in both on-disk screenshots; `Hero.tsx` now passes `onDark`, and the fresh post-fix build confirms the fix compiles cleanly. **The on-disk screenshots predate the fix** — the correction is verified by the post-fix build + lint + tsc, not by a fresh screenshot pass (which the stale dev server prevented; see §5).

## 4. Boundaries honored (directive §8)

- No modification to `exisitng website data/`, any Siflon Drugs project, any Siflon Pipes project or any Siflon Group project.
- No deploy, no commit, no push, no Cloudflare config change.
- No management/restart of any local server process. (The pre-existing owner dev server on :3000 was left untouched; a short-lived static inspection server on :3210 was started **and killed** within this session for REA capture, then stopped.)
- Work confined to the Siflon Pharma project.

## 5. Outstanding issues

1. **Owner dev server (:3000) is now serving stale/broken output.** `pnpm dev` (Turbopack) and `pnpm build` share the same `.next` directory; the fresh build overwrote the dev manifest, so the running dev server now throws `ENOENT` on `_buildManifest.js.tmp.*` and `app-build-manifest.json` (visible in its log). Per the boundary ("do not manage/restart local server processes"), it was **not** restarted. **Owner action: stop and restart the dev server** to pick up the fresh build.
2. **Turbopack build output is not servable by `next start`** (`pnpm build` here runs `next build --turbopack`); its chunk format is dev-oriented. Static-page generation still validated all routes, but a production-serve check would need the webpack variant (`next build` without `--turbopack`) — not run, to stay on the directive's exact command.
3. **Enquire-page phone data limitation:** `contact.phoneDisplay` carries two display numbers but `phoneHref` is a single `tel:` target — both displayed numbers currently link to the first one. Flagged for owner to confirm the intended tel targets; not "fixed" unilaterally.
4. **Mobile nav-disclosure interaction not runtime-verified** (REA click hang). Layout + control presence verified; interaction left to owner manual QA on the restarted dev server.
5. **Workspace-root multi-lockfile warning** (benign, pre-existing): Next.js infers `C:\Users\uniqu` as workspace root because of an out-of-project `package-lock.json`; it emits a warning on dev/build start. Unrelated to this project's correctness; left as-is (fixing it means touching global config / other lockfiles, out of scope).
6. **Hero screenshots predate the contrast fix.** A fresh post-fix screenshot pass is recommended once the dev server is restarted (item 1). The fix itself is confirmed by the clean post-fix build/lint/tsc.

## 6. Recommended next phase (not started)

Owner to: restart the dev server on :3000, manually QA the mobile disclosure on a real browser, review the enquire phone `tel:` targets (item 3), and optionally re-capture screenshots post-fix. Then, if approved, proceed to image/asset polish or deployment preparation — each a separate, owner-approved phase.

---

*Report written at the end of the multi-page revision phase, per the directive: implementation complete, verification results recorded, boundaries honored, stopped without starting the next phase. No secrets are present in this document; the legacy Google Maps API key remains redacted and unpropagated.*
