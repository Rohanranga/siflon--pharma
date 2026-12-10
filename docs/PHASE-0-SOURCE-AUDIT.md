# SIFLON PHARMA — PHASE 0: SOURCE DISCOVERY AND AUDIT

**Date:** 2026-12-09
**Status:** COMPLETE — audit only. No implementation started. No source file was modified, renamed, moved, or deleted.
**Report location:** `C:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\silflon-pharma-website new\docs\PHASE-0-SOURCE-AUDIT.md` (separate project docs location, NOT inside the original source folder).
**Source folder (exact, spellings preserved):**
`C:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\silflon-pharma-website new\exisitng website data`

---

## 1. Source folder overview

- The source folder is a **Website Downloader Chrome Extension crawl** of `siflonpharma.com`. `README.txt` at the crawl root confirms: "This site was downloaded using the Website Downloader Chrome Extension", with `<meta name="download_date" content="2026-12-05T07:21:23.925Z"/>` stamped into every HTML page.
- Structure: `siflonpharma.com\siflonpharma.com\` (site root, **262 files** recursively) plus `siflonpharma.com\_external\` (mirrored third-party resources: Google Fonts CSS/woff2, Google Maps JS, Google Tag Manager gtag).
- The crawled site is a static jQuery/Bootstrap 3-era "on3step" theme: Owl Carousel, Revolution slider (`rs-plugin\`), Themify + Font Awesome 4.7 icons, Google Fonts (Roboto/Raleway/Montserrat), CBPFWTabs/cbp tabs, `gtag` (GA id `UA-130550609-1` — recorded only).
- All downloaded pages are static HTML; there is no server-side content, no API, no data beyond what is in the HTML/CSS/JS/PDF/image files.

**Security finding (record-only — value REDACTED, must not be propagated):**
A Google Maps API key (pattern `AIza…`, 39 chars) is embedded in `contact.html` (Maps iframe `src`) and mirrored under the filename `_external\maps.googleapis.com\maps\api\js.v_3_key_<REDACTED>.js`. This key is publicly exposed on the live site and should be treated as **compromised**. Do NOT reuse it in the new site. Owner should rotate/revoke it in Google Cloud Console and confirm.

---

## 2. File and asset inventory

All paths relative to the site root `exisitng website data\siflonpharma.com\siflonpharma.com\`.

### 2.1 HTML pages (9 total — confirmed by glob; no unnamed/hidden pages)

| Page | Size | Role |
|---|---|---|
| `index.html` | 17,119 B | Home: hero slider, product gallery (12 items), intro, 3 CTA cards |
| `our-products.html` | 49,610 B | **Largest page.** 5 category tabs, full product tables |
| `our-outlets.html` | 13,873 B | Outlets by state (AP/TG/KA tabs) with agent names |
| `about-us.html` | 11,279 B | Company history, diversification, infrastructure |
| `quality.html` | 9,248 B | Generic QMS policy, 3 tabs |
| `download-brochure.html` | 9,153 B | 5 PDF brochure links |
| `contact.html` | 8,376 B | Address/phone/email + dead contact form + Maps embed (leaked key) |
| `careers.html` | 8,317 B | Hiring blurb + career email; **no specific job listings** |
| `site-presentation.html` | 8,143 B | Duplicated about text + YouTube iframe (external, `KdDbU4X0AGk`) |

All pages share: empty `<title>` "Welcome to Siflon", empty meta description/author/keywords, favicon pointing to `https://siflonpharma.com/img/favicon.png` (**not** in crawl), footer "Siflon © Copyright 2018" (**stale**).

### 2.2 Product data + images

- `our-products.html` — 5 category tabs (ORAL LIQUIDS / DRY POWDERS / FEED SUPPLEMENTS / TABLETS-BOLUS / INJECTABLES), each a `maintablee` table (S.No / BRAND / COMPOSITION / PACK SIZE) using `rowspan` to group one brand+composition across multiple pack rows. ~70 distinct product image refs (`products/l/<name>.jpg`); **70 distinct** referenced names, of which one (`CIPROSIF-TZ-TABV`) is a broken ref (file does not exist in either set).
- `products\` — 70 small JPGs (~198 KB total, ~2–5 KB each) — low-res/thumbnail set.
- `products\l\` — 69 larger JPGs (~2,275 KB total, ~18–35 KB each) — the high-res set actually referenced by the page. **All 69 shared names have different byte hashes** between the two folders; `CIPROSIF-TZ-TAB.jpg` exists only in the top-level `products\` set.
- Conclusion: `products\` is a thumbnail/duplicate layer; `products\l\` is the authoritative product-photo set for reuse.

### 2.3 Brochures / PDFs

| File | Size | Label (from download-brochure.html) |
|---|---|---|
| `siflonpharma-broucher.pdf` (root) | ~15.2 MB | "Download Brochure" (subnav) |
| `pdf\Broucher.pdf` | 4.1 MB | Product List (filename typo "Broucher") |
| `pdf\Injection.pdf` | 3.3 MB | Injectable Product List |
| `pdf\Poultry.pdf` | 1.6 MB | Poultry Product Range |
| `pdf\new-products.pdf` | 3.4 MB | New Products List |
| `pdf\product-list.pdf` | 2.0 MB | Descriptive Product List |

All 5 brochure-page thumbnails reuse a single `img/company-brochure.jpg`.

### 2.4 Other assets (record of presence + size class only; not dumped)

- `css\` — bootstrap.min.css, on3step-style.css, queries-on3step.css, animated-on3step.css, owl.carousel/theme/transitions, rev-settings.css, fullscreen.css, style.css, tabby/css/tabs css, themify-icons.css + `css\fonts\` (5 Themify icon fonts).
- `font-awesome\` — css + 6 fonts (v4.7.0).
- `img\` (36 files, ~2.7 MB) — logos `logo.png` / `logo2.png` (index uses logo2, others logo); header backgrounds `bg-careers.jpg`/`bg-contact.jpg`/`bg-global-presence.jpg`/`bg-outlets.jpg`/`bg-products_header.jpg`/`bg-subheader.jpg`; category tiles `DRY-POWDERS.jpg`/`FEED-SUPPLEMENTS.jpg`/`INJECTABLES.jpg`/`ORAL-LIQUIDS.jpg`/`TABLETS.jpg`; `quality1.jpg`–`quality3.jpg`; `square02.jpg`/`square04.jpg` (+ `square03.jpg`); `img-service-1/2/3.jpg`; `pet.jpg`; `company-brochure.jpg`; `location-map.png`; `pdf_header.jpg`; `ap.png`/`ktk.png`/`tg.png`; `explore-1.png`; **pentagon masks: `pentagon_mask-white.png` (9,141 B) vs `pentagon-mask-white.png` (9,264 B) vs `pentagon-mask-grey.png` (9,235 B) — all three have different hashes; the underscore/hyphen white pair is a near-duplicate typo variant.**
- `img\gallery-home\` — 12 PNGs `products1.png`–`products12.png`.
- `js\` — jquery, on3step.js, tabby, tabs, `map.js` (no `AIza` hit inside map.js itself — the secret lives in contact.html + _external filename).
- `plugin\pluginson3step.js`.
- `rs-plugin\` — 26 Revolution-slider assets.
- `_external\` — Google Fonts CSS + woff2, Maps JS (redacted-key filename), gtag JS.

---

## 3. Existing website page map / navigation

Identical header nav across all 9 pages:

```
Subnav:  [info@siflonpharma.com (dead href=".")] [+91 9618828282 (dead href=".")]
          |  Our Outlets (our-outlets.html)  |  Download Brochure (root PDF, opens new tab)

Main nav: Home (index.html) · About us · Products (our-products.html) ·
          Quality (quality.html) · Careers (careers.html) · Contact Us (contact.html) ·
          Site Presentation (site-presentation.html)
```

Notes:
- `our-outlets.html` and `download-brochure.html` are **not** in the main nav — reachable only via subnav or home CTA buttons; several main-nav items are `href="."` dead links on specific pages (crawl artifacts of the downloader's "current page" marker).
- `index.html` CTA "pet.jpg" links to `href="."` (dead); social icons (facebook/twitter/linkedin) all `href="."` (dead) — **no real social URLs exist in the source**.
- `site-presentation.html` is an about+video pitch page but is in the PUBLIC main nav (owner to confirm intent).
- Breadcrumb on each page: `Home / <page>`.

---

## 4. Extracted company and product information

### 4.1 Company (all VERIFIED in source, with page + line)

- Legal name / operating entity: **SIFLON DRUGS & PHARMACEUTICALS PVT LTD**, a subsidiary of **Siflon Group**, started **2006**, vision: good quality animal healthcare products (`index.html:294`; `about-us.html:156`).
- Group founder: **Mr. R. Ananthaiah**, founded **1996** as a small-scale PTFE component manufacturing industry; founder is a chemical engineer (`about-us.html:149`, `about-us.html:199`).
- Diversified operations — **text says "5 major areas" but the sentence then lists SIX** (`about-us.html:150`): Siflon Drugs (veterinary APIs), Siflon Drugs & Pharmaceuticals Pvt. Ltd. (vet formulations), Siflon Vet Pharma (franchisee outlets), Siflon Polymers (PTFE components), Siflon Engineering (reactors), Aloewell Herbals (aloevera). → **CONFLICT 5 vs 6.**
- Segment focus: animal health, especially farm animals (sheep, goat, cattle, swine); serves animal farmers and veterinarians in India (`index.html:294`).
- Crawl-text glitch "with 3regards to animal health" (`about-us.html:158`) is a downloader artifact (likely "in 3 regards" / "with regards").
- Goal statement: "become one of the most reliable companies with regards to the veterinary formulations" (`about-us.html:162`; also `our-products.html:149`).
- Quality motto: **'Quality is our strength'** (`about-us.html:211`).
- **Manufacturing facility: ALEAP Industrial Estate, Hyderabad**, "conforms to the latest global manufacturing standards"; production capacity (`about-us.html:221`):
  - A. **3000 KL** oral liquids / annum
  - B. **300 Tonnes** granulation (tablets/bolus) / annum
  - C. **200 Tonnes** dry powders / annum
- Forward/backward integration: backward into reactor + PTFE-lined components; forward into vet formulations + franchisee outlets (`about-us.html:199`).

### 4.2 Contact (VERIFIED — `contact.html`)

- Address: **Plot No. 76 & 77, Manu Residency Phase-1, Behind Sri Sairam Model School, Mytri Nagar, Madinaguda, Miyapur, Hyderabad - 500050**
- Phone: **+91-40-23042233, 23042159**
- Mobile: **+91-9618828282**
- Fax: **+91-40-23042159**
- Email: **info@siflonpharma.com**
- Careers email: **career@siflonpharma.com** (`careers.html`)
- Contact form `action="."` (dead); button text typo "Sent Now".

### 4.3 Product catalogue (VERIFIED — `our-products.html`, representative set)

5 categories with brand/composition (pack-size matrices inline in the page; line anchors noted). ~70 distinct products; brands repeat across categories in different dosage forms (e.g., SIFOXY-L appears under Oral Liquids and Tablets/Bolus).

- **Oral Liquids** (section at `our-products.html:169`): SIFOXY (OXYCLOZANIDE 3.4%), CLOSIF (CLOSANTEL 15%), CLOSIF-5% (CLOSANTEL 5%), ENROSIF (ENROFLOXACIN 10%), ENROSIF-BH (BROMHEXINE HCL 15 mg), SIFALBEN (ALBENDAZOLE 2.5%), FENSIF (FENBENDAZOLE 2.5%), TRISIF (TRICLABENDAZOLE 5%), TRISIF-L, SIFOXY-L (LEVAMISOLE HCL variants), SIFOXY-LDS, SIFRAX-L / SIFRAX-A / SIFRAX-L PLUS, NICALBEN (ALBENDAZOLE 3%), NICLON-L, PRAZIFEN SUSP, IVERSIF (IVERMECTIN 0.08%), IVERSIF-R, IVERSIF-TB, SIFOXY-A, WORMNIL (PRAZIQUANTEL 25 MG).
- **Dry Powders** (section at `our-products.html:498`): SIFTRIM (SULPHAMETHOXAZOLE 100 MG / TRIMETHOPRIM 20 MG), + antibiotic dry-powder brands.
- **Feed Supplements** (section at `our-products.html:581`): CALSIF-D (Ca,P,Vit D3,B12 & Carbohydrates), CALSIF-D GOLD, LIVOSIF (Liver extract + Vit B1,B12 & Protein), SIFPLEX-B (Vit B2,B3,B6,B12, Ca & Minerals), LIV-PLEX; MINACID & VITAMIN-FORTE (1000 Gms packs).
- **Tablets / Bolus** (section at `our-products.html:672`): PRAZIFEN Tabs, SIFZINE-T-Tablets, PARAMEX-Bolus, FURAMET-L, SIFALBEN-600 / -1500-Bolus / -2500 / -3000-Bolus, FENSIF-Bolus, CIPROSIF-TZ (broken image ref `CIPROSIF-TZ-TABV`), PRAZIFEN-P, FURAMET.
- **Injectables** (section at `our-products.html:867`): TYLOSIF (Tylosin Tartrate 200 MG), LIV PLEX, PARANIM, PARAMEX (Meloxicam/Paracetamol/Metronidazole/Furazolidone/Loperamide), ENROSIF 100 (Enrofloxacin 100 MG), VITAVET-B (Vitamin B1,B2,B6,B12), SIFAMOX-DC (Amoxycillin + Dicloxacillin), SIFNIM (Nimesulide 10%), SIFZINE-T, CEFTRIA-4 (Ceftriaxone Sodium 4 gm).

> Full pack-size-per-brand matrix lives in `our-products.html` (line anchors above); it was NOT transcribed wholesale into this report per the concise-output rule. Re-base it into a typed data model during implementation.

### 4.4 Outlets (VERIFIED — `our-outlets.html`, `img/location-map.png`, 3 state tabs)

- **Andhra Pradesh** — ~38 towns/agents; `DORNALA` appears **TWICE** (duplicate row).
- **Telangana** — 12 towns/agents.
- **Karnataka** — ~36 towns/agents, several with named agents; `HOSADURGA` appears **TWICE** (duplicate row).
- Outlet/agent currency (who is active) is **not** verifiable from a 2026-12-05 crawl alone → owner confirmation needed.

---

## 5. Certifications and supporting evidence

- **HTML pages contain ZERO certification identifiers.** A keyword scan of all 9 pages for `ISO 9001` / `GMP` / `certif` / `FDA` / `Schedule` returns **no certification numbers** — `quality.html` is a generic QMS policy statement only (Customer Focus / Leadership / Process Approach tabs with `quality1/2/3.jpg`).
- **PDF keyword hits (binary grep, counts only — PDFs not dumped):** bare words `ISO`/`GMP`/`FDA` appear in the brochure PDFs (e.g., `siflonpharma-broucher.pdf`: ISO×8, GMP×6, FDA×6), but no **extractable certification number** could be confirmed from the source without opening each PDF.
- **Evidence status: certifications are UNVERIFIED from source.** The About page claims the facility "conforms to the latest global manufacturing standards" but cites nothing specific.
- **Owner must supply** exact certification scope/numbers (e.g., ISO 9001:2015 certificate, GMP/Schedule-M status, any FDA/other regulatory approvals) and, ideally, scanned certificates as images for the new site.

---

## 6. Missing or conflicting information

### Conflicts / inconsistencies (source-internal)
1. **"5 major areas" vs six listed divisions** (`about-us.html:150`).
2. **Footer "Siflon © Copyright 2018"** — stale across all 9 pages (site downloaded 2026-12-05).
3. **"Broucher.pdf"** filename typo (`pdf\Broucher.pdf`) vs `siflonpharma-broucher.pdf` at root — two different "brochure" PDFs, both misspelled.
4. **"with 3regards to animal health"** — crawl text artifact (`about-us.html:158`).
5. **Broken product image ref** `CIPROSIF-TZ-TABV` in `our-products.html` (file missing from both product folders).
6. **Outlet list duplicates:** `DORNALA` (AP) and `HOSADURGA` (KA) each appear twice.

### Missing / dead
7. **Dead links:** all `href="."` targets (subnav email/phone, index pet.jpg CTA, all footer social icons, our-outlets subnav on some pages, category tab icons in `our-products.html`), contact form `action="."`.
8. **Missing external assets** (referenced but NOT in crawl): `bannernew.jpg` (home hero), `favicon.png`, `js/plugin-set.js`, YouTube embed `KdDbU4X0AGk`.
9. **No specific job listings** on careers (only a generic blurb + email).
10. **No certification numbers** anywhere in HTML (see §5).
11. **No product detail pages** — the entire catalogue is one `our-products.html` table page; there is no per-product page, no API specs, no dosage/label detail beyond brand/composition/pack.
12. **No real social-media URLs** (all icons dead).

### Duplicate / reusable visual assets
13. `products\` (70 low-res) vs `products\l\` (69 high-res) — **reuse `products\l\` only**; `CIPROSIF-TZ-TAB.jpg` exists in top-level only.
14. Pentagon mask near-duplicates: `pentagon_mask-white.png` vs `pentagon-mask-white.png` (different hashes, ~123 B apart — likely one is a typo re-save); `pentagon-mask-grey.png` is a distinct grey variant.
15. All 5 brochure thumbnails = single `img/company-brochure.jpg`.

---

## 7. Recommended clean, independent Next.js structure (recommendation ONLY — not implemented)

A fresh project, **independent** from the closed Siflon Drugs project (`siflon-drugs-website-new`). No content or assets from the Drugs project may be reused; only the original `exisitng website data` source is in scope.

```
siflon-pharma-website/
├─ public/
│  ├─ images/                  # re-base from source: products\l\ (69 hi-res), img\ logos/headers/quality/squares, gallery-home\
│  ├─ pdf/                    # 5 brochures + root brochure (rename "Broucher.pdf"→"brochure.pdf" during copy, keep originals intact)
│  └─ (favicon, og-image)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx           # global header/footer, metadata (replace empty <title> "Welcome to Siflon")
│  │  ├─ page.tsx            # / — hero (owner to supply a real hero image; bannernew.jpg missing) + CTA cards
│  │  ├─ about/page.tsx      # /about — "5 vs 6 areas" RESOLVED per owner answer
│  │  ├─ products/
│  │  │  ├─ page.tsx        # /products — 5-category filter (SSG, from data model)
│  │  │  └─ [slug]/page.tsx # /products/<slug> — optional per-product detail (owner decision)
│  │  ├─ quality/page.tsx    # /quality — QMS + certification numbers (owner-supplied)
│  │  ├─ outlets/page.tsx    # /outlets — AP/TG/KA tabs, deduplicated
│  │  ├─ careers/page.tsx    # /careers — blurb + career@siflonpharma.com
│  │  ├─ contact/page.tsx    # /contact — verified address/phone/email + NEW maps embed (owner-provisioned key)
│  │  ├─ brochures/page.tsx  # /brochures — 5 PDFs
│  │  └─ not-found.tsx
│  ├─ data/
│  │  ├─ products.ts         # { category, brand, composition, packSizes[], slug } — re-based from our-products.html
│  │  ├─ outlets.ts         # { state, town, agent? } — deduplicated
│  │  └─ company.ts          # verified company/contact constants
│  ├─ components/            # Header, Footer, ProductTable/Filter, OutletsTabs, CtaCard, PdfCard
│  └─ styles/
├─ next.config.ts           # next/image unoptimized if static export; sitemap/robots
└─ docs/                    # phase reports (this file lives in the source-area docs, not here)
```

Key recommendations:
- **Data-driven products:** convert the `our-products.html` rowspan tables into a typed `products.ts`; SSG-render one `/products` listing + optional detail routes.
- **Images:** use only `products\l\` hi-res set; drop the 70 low-res top-level files and the pentagon-mask typo duplicate.
- **Maps:** owner must provision a **new, properly-restricted** Google Maps key (never reuse the leaked one).
- **Metadata:** replace the empty title/description/keywords on every page; add per-page OG images.
- **Copyright year:** update to current year dynamically (JS `new Date().getFullYear()` or build-time).
- **Dead links:** all `href="."` social/subnav/CTA links must point to real destinations (owner to supply social URLs) or be removed.
- **Do NOT** carry over: the "on3step" theme, Owl/Revolution sliders, Bootstrap 3, or the `UA-130550609-1` GA id without owner approval.

---

## 8. Questions requiring owner confirmation

1. **"5 major areas" or six?** `about-us.html:150` says 5 but lists 6 divisions. Which is correct, and should the new site list all six Siflon Group divisions or focus only on the Pharma entity?
2. **Copyright year** — footer says 2018; confirm the correct current-year value / entity name for the new site footer.
3. **Certifications** — supply exact numbers/scope (ISO 9001:2015? GMP/Schedule-M? FDA or other regulatory approvals) + scanned certificate images for the `/quality` page. Nothing is verifiable from the current source.
4. **Outlet list currency** — are the AP/TG/KA towns + agents current? Confirm the two duplicates (`DORNALA`, `HOSADURGA`) are true repeats to merge.
5. **Brand naming** — is the new site "Siflon Pharma" (short) or "Siflon Drugs & Pharmaceuticals Pvt Ltd" (full legal) or both? This drives the header/footer/meta naming.
6. **Domain/URL** — what is the new site's production domain (the old `siflonpharma.com` or a new one)? Needed for canonical/OG/sitemap.
7. **Is `site-presentation.html` a public page** (about+YouTube pitch) or an internal/legacy page to drop from the new nav?
8. **Brochure PDFs** — are all 5 (plus the 15 MB root `siflonpharma-broucher.pdf`) current, and is the "Broucher.pdf" typo name intentional to keep?
9. **Careers** — any specific open roles to list, or keep the generic blurb + `career@siflonpharma.com`?
10. **Social media** — provide real URLs (site has none; all icons are dead `href="."`).
11. **Leaked Maps key** — confirm rotation/revocation of the exposed `AIza…` key (redacted here); the new site must use a fresh, restricted key.
12. **Product detail pages** — desired (one route per product) or keep a single filterable `/products` list?

---

*Phase 0 is COMPLETE. Per the task directive: **STOP — no implementation, no source modifications, no new pages created.** The next step (only after owner answers §8) is a separate, authorized implementation phase.*
