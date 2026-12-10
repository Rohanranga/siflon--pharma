# Siflon Pharma — Post-Implementation Audit & Final Corrections

**Date:** 2026-12-09
**Scope:** `silflon-pharma-website new` (Next.js 15 App Router, 8 routes)
**Directive status:** Post-implementation audit & final corrections. This audit **closed out** — no new development phase started, no deploy, no commit/push. Findings below; awaiting owner approval.

---

## 1. Issues discovered

### §2 — Telephone / email links (FIXED this audit)
- The previous data model exposed a single `phoneDisplay` string alongside a single `phoneHref`. The authoritative source publishes **two** landlines (`+91-40-23042233` and `+91-40-23042159`, the latter also listed as fax). Only the first had a `tel:` target; the second was either unlinked or linked to the wrong (primary) target. Each displayed number therefore did **not** reliably open its own correct dialler.

### §3 — Route audit (minor, no defect)
- No dead route links. All 8 routes render their own page with distinct metadata.
- Minor consistency note (not a defect, no visual/design change made): a few in-page cross-links are raw `<a>` (enquire → /products; products → /enquire; products → mailto) so they trigger a full page load instead of client-side navigation. All interior navigation in the shared HeaderNav/Footer uses `next/link`.

### §4 — Responsive (no defect at source level)
- No overflow or logo-overlap risk found by static analysis (details in §5 below). Runtime 5-viewport capture could not be performed (see §8).

### §5 — Visual quality (no defect)
- All imagery is source-verified with honest captions; no generic stock, no invented certifications, statistics, manufacturing claims, or product specifications. Contrast and focus-ring tokens meet the AA values in `DESIGN-SYSTEM.md`.

### §6 — Build
- One transient failure observed (details §7): the **first** `pnpm build` run produced 6 Turbopack `next/font/google` Sora module-resolution errors. A **retry succeeded** (12/12 static). The failure is environmental (remote Sora font-kit fetch), not caused by this audit's source changes.

---

## 2. Issues fixed

- **§2 telephone links** — `src/data/company.ts` restructured from a single `phoneDisplay`/`phoneHref` pair to a `phoneLinks` array, pairing **each** source-published landline with its **own** `tel:` target:
  - `+91-40-23042233` → `tel:+914023042233`
  - `+91-40-23042159` → `tel:+914023042159`
  - `phoneHref` is retained **only** as the single-target call button pointing to the **first** published landline (documented in the data-model comment). No numbers were invented, combined, reordered, or guessed — they are shown and linked exactly as published in the source contact page.
  - All 5 consumer components updated to map `phoneLinks`; Grep confirms **zero** `phoneDisplay` references remain in `src/`.
  - Mobile (`+91-9618828282`), email (`info@siflonpharma.com`), and careers (`career@siflonpharma.com`) links verified against source and correct.

---

## 3. Files modified

| File | Change |
|---|---|
| `src/data/company.ts` | Replaced `phoneDisplay` with `phoneLinks[]` (per-number `tel:` targets); kept `phoneHref` for single-target call buttons; updated comment. |
| `src/components/home/EnquiryCTA.tsx` | Maps `phoneLinks` for display; call button uses `phoneHref`; email button uses `emailHref`. |
| `src/components/home/Footer.tsx` | Phone link uses `phoneHref` displaying `phoneLinks[0]`; email link uses `emailHref`. |
| `src/app/enquire/page.tsx` | `phoneLinks` dl mapping (Phone / Phone 2 labels), each its own `tel:` link; Mobile/Email/Careers blocks; `Call us`/`Email us` buttons. |
| `src/components/home/ProductPortfolio.tsx` | **Read-only verification** — already uses `emailHref`; no change. |
| `src/app/products/page.tsx` | **Read-only verification** — already uses `emailHref`; no change. |

No changes were made to the logo artwork, header/footer structure, design tokens, or any content beyond the telephone-link data model and its consumers.

---

## 4. Eight-route verification results

All 8 routes confirmed to have their own `page.tsx` with distinct `metadata.title`, shared `HeaderNav`/`Footer` from the root layout, logo → `/`, and Enquire → `/enquire`.

| Route | Page + metadata | Own content | Notes |
|---|---|---|---|
| `/` | ✓ | ✓ (hero, service themes, portfolio, CTA) | Active nav via `pathname === href`. |
| `/about` | ✓ | ✓ | — |
| `/manufacturing` | ✓ | ✓ | — |
| `/products` | ✓ | ✓ | mailto per-tile uses `emailHref`. |
| `/quality` | ✓ | ✓ | Neutral certification-pending note (no invented certs). |
| `/facilities` | ✓ | ✓ | — |
| `/presence` | ✓ | ✓ | Approximate outlet counts only; `sourceDuplicates` retained, no invented data. |
| `/enquire` | ✓ | ✓ | No form; `tel:`/`mailto:` channels only. |

Active nav state and `aria-current="page"` verified in `HeaderNav`. No dead route links.

---

## 5. Responsive audit results

**Performed (static / source-level):**
- Logo geometry: intrinsic 176×27 (full) rendered at `w-[135px]` (mobile) / `w-[165px]` (≥lg) `object-contain` → ≈25px tall; fits inside the `h-16` / `lg:h-[86px]` header row at **all** widths with no overlap of header chrome or page content. Artwork untouched.
- Touch targets: mobile disclosure `h-11 w-11` (44px); panel links `px-2 py-3` (≈48px); md button `h-11` (44px) — all meet the 44px minimum.
- Grid collapse: `sm:grid-cols-3`, `md:grid-cols-2 xl:grid-cols-3`, `md:grid-cols-[1.2fr_0.8fr_1fr]`, hero/CTA `lg:` splits all collapse to a single column below their breakpoints; button rows use `flex flex-wrap` — **no horizontal overflow** risk at 390/360px (content width 358/328px after `px-4` gutters).
- Header height/alignment and footer column stacking verified at source.

**Could not be performed (runtime):**
- Live 5-viewport captures (1440/1280/768/390/360), click-through of the mobile disclosure, and runtime console/CSP observation. No server may be started (§7 boundary) and the owner's dev server on :3000 is broken (see §8). REA click-based scenarios are also known to hang (prior phase). These remain **blocked**, not failed.

---

## 6. Telephone and email link verification

Cross-checked against the authoritative read-only source (`exisitng website data/siflonpharma.com/…/contact.html` and `careers.html`):

| Displayed value | Target | Source match | Status |
|---|---|---|---|
| `+91-40-23042233` | `tel:+914023042233` | Phone (first) | ✓ correct |
| `+91-40-23042159` | `tel:+914023042159` | Phone (second) / Fax | ✓ correct |
| `+91-9618828282` | `tel:+919618828282` | Mobile | ✓ correct |
| `info@siflonpharma.com` | `mailto:info@siflonpharma.com` | Email | ✓ correct |
| `career@siflonpharma.com` | `mailto:career@siflonpharma.com` | Careers | ✓ correct |

No number was invented, combined, reordered, or guessed. Each displayed number opens its own correct dialler target.

---

## 7. Lint / TS / build results

| Check | Command | Result |
|---|---|---|
| Lint | `pnpm lint` | **PASS** — exit 0, no findings. |
| Type check | `pnpm exec tsc --noEmit` | **PASS** — exit 0. |
| Build (1st) | `pnpm build` (`next build --turbopack`) | **FAIL** — exit 1; 6 errors: `Can't resolve '@vercel/turbopack-next/internal/font/google/font'` for the Sora `next/font/google` module. |
| Build (retry) | `pnpm build` | **PASS** — exit 0; 12/12 static routes (`○ /`, `/about`, `/enquire`, `/facilities`, `/manufacturing`, `/presence`, `/products`, `/quality`, `/_not-found` + shared chunks). |

**Diagnosis of the 1st-run failure:** a transient remote-fetch error in the Turbopack `next/font/google` pipeline for Sora (self-hosted via `fonts.gstatic.com` kit URLs) — the Sora font cache was absent from `.next` at that moment. It is **not** caused by this audit's source changes (lint and tsc were already clean; only `company.ts` + 5 consumer components were touched). The retry reproduced a clean build. `.next` was inspected **read-only** only; it was not deleted or manually modified.

**Build-vs-running-server limitation (recorded per owner instruction):** the owner's dev server (`pnpm dev`, task `bzqyyoxi1`, :3000) was running and actively using the `.next` build directory when the build verification above was executed; that production build overwrote `.next` and invalidated the dev server's development manifest (its current state: repeated `ENOENT … .next\static\development\_buildManifest.js.tmp.*` errors). **No further build will be run while a dev server or other process is holding the build directory.** If the owner wants a fresh build re-verification, they should **manually stop the dev server first, then run `pnpm build`** themselves. No running process was interrupted or terminated by this audit.

---

## 8. Remaining limitations / owner decisions

1. **Owner dev server on :3000 is broken** (task `bzqyyoxi1`, `pnpm dev`) — ENOENT on `_buildManifest.js.tmp.*` / `app-build-manifest.json` caused by the shared `.next` directory being overwritten. §7 forbids me starting/stopping/restarting it. **Owner must restart it** (or use a fresh port).
2. **`next start` cannot serve this build** — the project builds with Turbopack (`next build --turbopack`); Turbopack output is not servable by `next start`. To production-serve, the owner would run the webpack build (`pnpm exec next build`, no `--turbopack`).
3. **Runtime verification blocked** — 5-viewport responsive captures, mobile-disclosure click-through, and live console/CSP checks could not be run (no server may be started; owner's :3000 is broken). These are **blocked, not failed**.
4. **Second landline unlinked in Footer/EnquiryCTA display** — the footer and homepage CTA show `phoneLinks[0]` (primary) as the single linked call target for visual consistency (per "preserve existing visual design"). The **enquire page** links both. If the owner wants the second landline linked in the footer/CTA as well, that is a one-line change — **owner decision**.
5. **Raw-`<a>` cross-links** (enquire→/products, products→/enquire, products→mailto) trigger full reload rather than client-side nav. Cosmetic; **owner decision** whether to convert to `next/link`.
6. **Security** — the leaked legacy Google Maps API key was **not propagated** into any file by this audit; it remains redacted in `docs/PHASE-0-SOURCE-AUDIT.md` only and is **not printed** in this report. Owner should still rotate/revoke it.

---

## 9. Manual instructions to start the local preview server

> The owner manages the development server (§7). Exact steps below.

**Option A — dev server (Turbopack, recommended for iteration):**
1. If the broken task `bzqyyoxi1` is still running, stop it first (e.g. `TaskStop` or Ctrl-C in its terminal).
2. From the project directory `…/silflon-pharma-website new/`, run:
   ```
   pnpm dev
   ```
   This starts `next dev --turbopack` on **http://localhost:3000**.
3. Open http://localhost:3000 and walk the 8 routes, the mobile disclosure, and the tel:/mailto: links.

**Option B — production preview (webpack build required):**
```
pnpm exec next build      # webpack build (NO --turbopack)
pnpm start                # serves http://localhost:3000
```
Note: `pnpm start` will **not** serve the Turbopack output; it requires the webpack build above.

**Clean-cache note (optional):** if a font/build anomaly recurs, the owner may delete `.next/` and rebuild — I did not do this (§7 forbids interfering with the running dev server's cache).

---

## Performed vs. not-performed (summary)

**Performed:** source-level audit of all 8 routes; §2 telephone/email link fixes + all consumer updates + Grep verification; §5 static responsive/visual analysis; §7 lint/tsc/build (build on retry); contact-link verification against source; this report.

**Not performed (blocked / out of boundary):** live 5-viewport responsive capture; runtime click-through and console/CSP checks (no server may be started; owner's :3000 broken); deploy; git commit/push; Cloudflare changes; Maps-key rotation; restarting/stopping any server process.

**Status: AUDIT COMPLETE. Stopped per directive — awaiting owner approval before any further phase, deployment, or commit.**
