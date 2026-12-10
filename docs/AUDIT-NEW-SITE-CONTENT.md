# AUDIT — NEW SITE CONTENT INVENTORY (Siflon Pharma)

**Date:** 2026-12-11 · **Scope:** read-only content inventory of the current
`silflon-pharma-website new` Next.js site, for content-migration coverage
audit. No files modified; no builds or servers run.
**Convention:** `[UNVERIFIED]` = claim that is only source-asserted in the
data modules (no independent confirmation in-repo); certification figures,
capacity figures and addresses are marked wherever they appear.

All paths relative to project root `silflon-pharma-website new/`.

---

## 1. Routes (src/app/)

Eight route pages exist — exactly the expected set:
`/`, `/about`, `/manufacturing`, `/products`, `/quality`, `/facilities`,
`/presence`, `/enquire`. Plus shared files: `src/app/layout.tsx` (root
layout, global metadata, HeaderNav + Footer chrome), `src/app/globals.css`,
`src/app/favicon.ico`. **No `robots.ts` and no `sitemap.ts` exist anywhere
under `src/app/`** (structurally notable — see §5). `src/middleware.ts`
(CSP-nonce middleware) is at `src/` root, not under `app/`.

### 1.1 `/` — `src/app/page.tsx`

- **Metadata** (page.tsx:14–24): title `Veterinary formulators & API manufacturer`;
  description mentions "ALEAP Industrial Estate, Hyderabad" and franchisee
  outlets across AP/Telangana/Karnataka. OG title "Siflon Pharma — veterinary
  formulations, manufactured with intent".
- **Headings / copy:** H1 "Precision manufacturing for animal healthcare"
  (`src/components/home/Hero.tsx:73`); eyebrow "Siflon Group · Veterinary
  formulations since 2006" (Hero.tsx:70) — `[UNVERIFIED]` year claim as
  published; subheading (Hero.tsx:51) repeats group/company/facility facts.
- **Key factual claims:** three capacity figures in a "proof signal" rail
  (Hero.tsx:88–108, data from `src/data/company.ts:36–40`) — see §2;
  company facts in CompanyIntro (`src/components/home/CompanyIntro.tsx:24–38`):
  1996 PTFE origin, 2006 vet subsidiary, founder, six group operating areas
  — all `[UNVERIFIED]` (source-asserted only, per module doc comments).
- **Contact details shown:** none directly on home sections except
  EnquiryCTA (`src/components/home/EnquiryCTA.tsx:25–56`): `info@siflonpharma.com`,
  `+91-40-23042233`, mobile `+91-9618828282`, careers email
  `career@siflonpharma.com` (data: `company.ts:75–99`).
- **Images/media:** hero video `/video/cattle-grazing.mp4` +
  `/video/sheep-pasture.mp4` with posters `/video/poster-cattle.jpg`,
  `/video/poster-sheep.jpg` (`src/components/home/Hero.tsx:16–27`,
  rendered by `HeroBackground.tsx`); `/images/company/group-diagram.jpg`
  (CompanyIntro.tsx:44); `/images/facilities/factory.jpg`,
  `/images/quality/qa-lab.jpg`, `/images/manufacturing/cleanroom.jpg`
  (serviceThemes, company.ts:47–72); 5 category thumbnails via
  `src/data/products.ts` (ProductPortfolio.tsx:36); outlet map
  `/images/presence/india-map.png` (Presence.tsx:47).
- **External links:** none (all `Link` to internal routes; `mailto:`/`tel:`
  only). "Explore the site" links row (page.tsx:51–73): About · Manufacturing
  · Products · Quality · Facilities · Presence.
- **Data modules imported (via components):** `src/data/company.ts`
  (company, capacities, serviceThemes, contact), `src/data/products.ts`
  (productCategories), `src/data/outlets.ts` (outletStates, outletMapImage).

### 1.2 `/about` — `src/app/about/page.tsx`

- **Metadata** (13–16): title "About"; description built from
  `company.name`/`company.group`/`company.startedYear`/`company.facility`.
- **Headings:** hero "Who we are" (52); "Our story" (66);
  "Siflon Group's operating areas" (89); "What we stand for" (96).
- **Key factual claims:** founder + 1996 PTFE origin (69–72); 2006
  manufacturing start (75–76) — `[UNVERIFIED]`; six group operating areas
  with company names (23–30): VetSif/veterinary APIs → Siflon Drugs,
  Veterinary formulations → Siflon Pharma (company.name), Vet franchisee
  outlets → Siflon Vet Pharma, PTFE components → Siflon Polymers, Reactors →
  Siflon Engineering, Aloe vera products → Aloewell Herbals —
  `[UNVERIFIED]`.
- **Contact details:** none. **Images:** `/images/company/group-diagram.jpg`
  (60–64) + 3 serviceTheme images (factory/qa-lab/cleanroom, 105–110).
- **External links:** none. **Data modules:** `src/data/company.ts`
  (company, serviceThemes).

### 1.3 `/manufacturing` — `src/app/manufacturing/page.tsx`

- **Metadata** (13–16): title "Manufacturing"; description references
  published annual capacities at the facility.
- **Headings:** hero "Manufacturing" (39); "Published annual capacities"
  (54); "The formats" (61); "See the products" (82).
- **Key factual claims:** three capacities — Oral liquids 3000 KL p.a.,
  Granulation (tablets/bolus) 300 Tonnes p.a., Dry powders 200 Tonnes p.a.
  (rendered at 52–56 from `company.ts:36–40`) — `[UNVERIFIED]` capacity
  figures, source-asserted only; formats list (65–67).
- **Contact details:** none. **Images:** `/images/manufacturing/cleanroom.jpg`
  (42–45). **External links:** none. **Data modules:** `company.ts`
  (capacities, company).

### 1.4 `/products` — `src/app/products/page.tsx`

- **Metadata** (8–12): title "Products"; description lists five families and
  animals "sheep, goat, cattle and swine".
- **Headings:** hero "Product catalogue" (26); "Browse by family" (33);
  per-category H2 (52, from data); "A note on imagery" (92).
- **Key factual claims:** "Five verified product families" (27); per-category
  counts rendered live (55); names-only catalogue — no dosages, compositions
  or claim copy anywhere (page comment 16–18; products.ts:4–8).
- **Contact details:** per-category `mailto:info@siflonpharma.com` with
  prefilled subject (74–82); CTA "Email the team" (122–128).
- **Images:** 5 category thumbnails via `products.ts` (43–49):
  `sifoxy.jpg`, `SIFTRIM.jpg`, `CALSIF-D.jpg`, `IVERSIF-Bolus.jpg`,
  `ENROSIF-100.jpg`. **External links:** none. **Data modules:**
  `company.ts` (contact), `products.ts` (productCategories).

### 1.5 `/quality` — `src/app/quality/page.tsx`

- **Metadata** (10–13): title "Quality"; description built from
  `company.motto` ("Quality is our strength").
- **Headings:** hero "Quality" (33); "How quality is held" (46);
  "Certification and registration" (67).
- **Key factual claims:** **Zero certification claims by design** — the
  "Certification and registration" section (69–74) explicitly defers:
  "will be published … once they have been confirmed". Page comment
  (18–22) confirms no ISO/GMP/FDA/WHO claims anywhere.
- **Contact details:** none. **Images:** `/images/quality/qa-lab.jpg`
  (36–39). **External links:** none. **Data modules:** `company.ts`
  (company, serviceThemes).

### 1.6 `/facilities` — `src/app/facilities/page.tsx`

- **Metadata** (10–13): title "Facilities"; description references the
  facility at ALEAP Industrial Estate, Hyderabad.
- **Headings:** hero "Facilities" (30); "The facility" (42).
- **Key factual claims:** single facility at `company.facility` =
  "ALEAP Industrial Estate, Hyderabad" (31, 46) — `[UNVERIFIED]` address /
  site claim, source-asserted only; capacity figures deliberately deferred to
  /manufacturing (47–54); no square-footage or line-count claims (comment
  19–22).
- **Contact details:** none. **Images:** `/images/facilities/factory.jpg`
  (33–37). **External links:** none. **Data modules:** `company.ts`
  (company).

### 1.7 `/presence` — `src/app/presence/page.tsx`

- **Metadata** (13–17): title "Presence"; description promises "approximate
  outlet counts across Andhra Pradesh, Telangana and Karnataka".
- **Headings:** hero "Where we are" (55); "State coverage" (63);
  "Individual outlets" (79).
- **Key factual claims:** per-state approximate counts ≈38 / ≈12 / ≈36
  (rendered at 59–66 from `outlets.ts:23–42`) — `[UNVERIFIED]` (derived,
  approximate, currency-unconfirmed per outlets.ts:4–9); example towns
  (outlets.ts:28/34/40); source duplicates Dornala (AP) and Hosadurga (KA)
  flagged via footnotes (41–47). "Individual outlets … will be listed …
  once the listings have been confirmed" (81–85).
- **Contact details:** none. **Images:** `/images/presence/india-map.png`
  via `outlets.ts:44–49` (72–76). **External links:** none. **Data
  modules:** `outlets.ts` (outletMapImage, outletStates).

### 1.8 `/enquire` — `src/app/enquire/page.tsx`

- **Metadata** (11–14): title "Enquire"; description: "Contact {company.name}…".
- **Headings:** hero "Contact us" (33); "Contact channels" (40);
  "Registered office" (93).
- **Key factual claims / contact details (all from `company.ts:75–99`):**
  - Phone card (44–59): `+91-40-23042233` and `+91-40-23042159`, note the
    second is also the published fax.
  - Mobile (61–65): `+91-9618828282`.
  - Email (67–71): `info@siflonpharma.com`.
  - Careers (73–80): `career@siflonpharma.com`.
  - Registered office address (96–102, data company.ts:76–80):
    "Plot No. 76 & 77, Manu Residency Phase-1, / Behind Sri Sairam Model
    School, Mytri Nagar, / Madinaguda, Miyapur, Hyderabad - 500050" —
    `[UNVERIFIED]` address, source-asserted only.
  - No enquiry form by design (comment 19–26; 104–116).
- **Images:** none. **External links:** none (tel:/mailto: only).
  **Data modules:** `company.ts` (contact, company).

---

## 2. Data modules (`src/data/`)

Three modules: `company.ts`, `products.ts`, `outlets.ts`.

### 2.1 `src/data/company.ts`

| Field | Value | Line |
|---|---|---|
| `company.name` | "Siflon Drugs & Pharmaceuticals Pvt Ltd" | 13 |
| `company.group` | "Siflon Group" | 15 |
| `company.startedYear` | 2006 `[UNVERIFIED]` | 17 |
| `company.founderStartedYear` | 1996 `[UNVERIFIED]` | 19 |
| `company.founder` | "Mr. R. Ananthaiah" `[UNVERIFIED]` | 21 |
| `company.motto` | "Quality is our strength" | 23 |
| `company.segment` | "animal healthcare — formulations for farm animals such as sheep, goat, cattle and swine" | 25–26 |
| `company.facility` | "ALEAP Industrial Estate, Hyderabad" `[UNVERIFIED]` | 28 |

**Capacities** (`capacities`, lines 36–40) — `[UNVERIFIED]` figures:

| label | value | unit | note |
|---|---|---|---|
| Oral liquids | 3000 | KL | per annum |
| Granulation (tablets / bolus) | 300 | Tonnes | per annum |
| Dry powders | 200 | Tonnes | per annum |

**serviceThemes** (47–72): three themed blocks — "Backward & forward
integration" (49, image factory.jpg), "Quality and commitment" (57,
qa-lab.jpg), "Modern infrastructure" (65, cleanroom.jpg). The third body
(66) asserts the facility "conforms to current global manufacturing
standards" — a standards-compliance claim that is **not** tied to any named
certification; flag for review: `[UNVERIFIED]`.

**contact** (75–99) — as published in source (module doc lines 81–87):

- address (76–80): 4-line block, "Plot No. 76 & 77, Manu Residency Phase-1,
  / Behind Sri Sairam Model School, Mytri Nagar, / Madinaguda, Miyapur,
  Hyderabad - 500050" `[UNVERIFIED]`
- phoneLinks (88–91): `+91-40-23042233` (tel:+914023042233),
  `+91-40-23042159` (tel:+914023042159; also listed as fax in source)
- phoneHref (93): `tel:+914023042233`
- mobileDisplay/mobileHref (94–95): `+91-9618828282`
- email/emailHref (96–97): `info@siflonpharma.com`
- careersEmail (98): `career@siflonpharma.com`

### 2.2 `src/data/products.ts` — brand names only

Module doc (lines 1–16): category names are verbatim source headers;
**brand names only — no compositions, doses, strengths or claim copy**
(content safeguard). Dosage form is implicit in the category, never
attached to individual names. No per-product specs exist in this file.
Counts are name occurrences (a name can appear in two categories — see
duplicates below).

**Category 1 — "Oral liquids"** (38–62; list lines 40–61) — **22 names**:
SIFOXY · CLOSIF · CLOSIF-5% · ENROSIF · ENROSIF-BH · SIFALBEN · FENSIF ·
TRISIF · TRISIF-L · SIFOXY-L · SIFOXY-LDS · SIFRAX-L · SIFRAX-A ·
SIFRAX-L PLUS · NICALBEN · NICLON-L · PRAZIFEN SUSP · IVERSIF · IVERSIF-R ·
IVERSIF-TB · SIFOXY-A · WORMNIL
Thumbnail: `/images/products/sifoxy.jpg` (64–68).

**Category 2 — "Dry powders"** (72–91; list 74–83) — **9 names**:
CIPROSIF-TZ · FENSIF · NEOSIF-OT · NICLON · SIF-T · SIFDOX-N · SIFLOX-O ·
SIFSOLE · SIFTRIM
Thumbnail: `/images/products/SIFTRIM.jpg` (85–89).

**Category 3 — "Feed supplements"** (93–110; list 95–102) — **7 names**:
CALSIF-D · CALSIF-D GOLD · LIVOSIF · LIV PLEX · MINACID · SIFPLEX-B ·
VITAMIN FORTE
Thumbnail: `/images/products/CALSIF-D.jpg` (104–108).

**Category 4 — "Tablets / bolus"** (112–136; list 114–128) — **14 names**:
SIFOXY Bolus · ENROSIF Tablets · SIFZINE-T Tablets · PARAMEX-Bolus ·
SIFDINE Bolus · SIFALBEN-600 Tablets · SIFALBEN-1500-Bolus ·
SIFALBEN-3000 Bolus · FENSIF-1500 Bolus · CLOSIF-1000 Bolus · OXYTETRA
Bolus · IVERSIF Bolus · TRISIF-900 Tablets · NICLON-1000 Bolus
Thumbnail: `/images/products/IVERSIF-Bolus.jpg` (130–134).

**Category 5 — "Injectables"** (138–156; list 140–148) — **8 names**:
CIPROSIF · ENROSIF 100 · ENROSIF 200 · LIV PLEX · PARAMEX · PARANIM ·
TYLOSIF · VITAVET-B
Thumbnail: `/images/products/ENROSIF-100.jpg` (150–154).

**Totals: 60 name entries across 5 categories (22 / 9 / 7 / 14 / 8).**
Repeated base names across categories (migration note, not a defect):
FENSIF (Oral liquids + Dry powders), CIPROSIF (Dry powders "CIPROSIF-TZ"
vs Injectables "CIPROSIF"), LIV PLEX (Feed supplements + Injectables),
PARAMEX (Tablets/bolus "PARAMEX-Bolus" + Injectables "PARAMEX"), NICLON
(Dry powders + Tablets/bolus "NICLON-1000 Bolus").

**Orphan thumbnail note** (products.ts:10–15): `SIFALBEN-TAB.jpg`,
`FENSIF-Bolus.jpg`, `NICLON-Bolus.jpg` map to catalogue names but are
held back pending owner confirmation — not referenced from the data.

### 2.3 `src/data/outlets.ts`

No individual outlet entries exist. **State-level coverage only**
(doc lines 1–9: counts are approximate, derived by tallying the source
listing; full listings require owner confirmation of currency).

| state | approximateCount | sourceDuplicates | examples | lines |
|---|---|---|---|---|
| Andhra Pradesh | ≈38 `[UNVERIFIED]` | Dornala | Dharmavaram · Ongole · Rayadurgam · Anantapur | 24–29 |
| Telangana | ≈12 `[UNVERIFIED]` | — | Narayanpet · Wanaparthy · Toopran · Patancheru | 30–35 |
| Karnataka | ≈36 `[UNVERIFIED]` | Hosadurga | Ballary · Channagiri · Raichur · Haveri | 36–41 |

**No phone/email data per outlet exists in this module.** `outletMapImage`
(44–49): `/images/presence/india-map.png` (765×620).

---

## 3. `public/images/` and `public/video/`

18 image files in 8 subfolders + 4 video files:

- **products/** (10): `tylosif.jpg`, `sifoxy.jpg`, `SIFTRIM.jpg`,
  `SIFALBEN-TAB.jpg`, `NICLON-Bolus.jpg`, `LIV-PLEX.jpg`,
  `IVERSIF-Bolus.jpg`, `FENSIF-Bolus.jpg`, `ENROSIF-100.jpg`,
  `CALSIF-D.jpg` — product-pack photos by brand name. **Referenced:**
  sifoxy, SIFTRIM, CALSIF-D, IVERSIF-Bolus, ENROSIF-100 (the five category
  thumbnails). **Unreferenced by data:** tylosif.jpg, SIFALBEN-TAB.jpg,
  NICLON-Bolus.jpg, LIV-PLEX.jpg, FENSIF-Bolus.jpg (last three documented
  as held-back in products.ts:10–15; tylosif and LIV-PLEX have no data
  reference at all).
- **company/** (1): `group-diagram.jpg` — legacy-site group-structure
  diagram (used in / + /about).
- **facilities/** (1): `factory.jpg` — plant exterior/cleanroom corridor
  (used in home section, /about theme card).
- **hero/** (1): `quality2.jpg` — former hero background (QA-lab photo).
  **Orphan:** no longer referenced by the hero (Hero.tsx:12–14 says the
  asset "remains on disk"); no other code reference found.
- **logo/** (2): `logo.png` (176×27 wordmark, used by HeaderNav + Footer),
  `logo-compact.png` (174×80 compact mark — supported by
  `src/components/ui/logo.tsx:54` but no current caller uses variant="compact").
- **manufacturing/** (1): `cleanroom.jpg` — cleanroom technicians photo
  (/manufacturing hero, home section, /about theme card).
- **presence/** (1): `india-map.png` — India map, states served
  (home Presence section, /presence).
- **quality/** (1): `qa-lab.jpg` — QA lab photo (home, /quality, /about).
- **public/video/** (4): `cattle-grazing.mp4`, `sheep-pasture.mp4` (Pexels
  licensed, per Hero.tsx:5–12) + `poster-cattle.jpg`, `poster-sheep.jpg`
  fallback stills.

---

## 4. `docs/` files

11 files (10 markdown + 2 screenshots):

- `PHASE-0-SOURCE-AUDIT.md` — "SIFLON PHARMA — PHASE 0: SOURCE DISCOVERY AND AUDIT"
- `DESIGN-SYSTEM.md` — "Siflon Pharma — Design System (Phase 1)"
- `PHASE-1-IMPLEMENTATION-REPORT.md` — "Siflon Pharma — Phase 1 Implementation Report (Design Foundation)"
- `PHASE-2-HOMEPAGE-IMPLEMENTATION-REPORT.md` — "Siflon Pharma — Phase 2 Implementation Report (Homepage)"
- `PHASE-2-REVISION-MULTIPAGE-REPORT.md` — "Phase 2 Revision — Multi-Page Architecture & Header Redesign"
- `POST-IMPLEMENTATION-AUDIT-REPORT.md` — "Siflon Pharma — Post-Implementation Audit & Final Corrections"
- `INNER-PAGES-REDESIGN-REPORT.md` — "Inner Pages Redesign — Phase Report"
- `HOMEPAGE-HERO-REDESIGN-REPORT.md` — "Siflon Pharma — Homepage Hero Redesign Report"
- `ANIMAL-VIDEO-HERO-REDESIGN-REPORT.md` — "Siflon Pharma — Cinematic Animal-Healthcare Hero Redesign Report"
- `CLOUDFLARE-DEPLOY.md` — "Cloudflare Deploy Reference — Siflon Pharma (OpenNext + Wrangler)"
- `verif-screenshots/desktop-home-1280.png`, `verif-screenshots/mobile-home-390.png` — homepage verification screenshots

---

## 5. Global chrome, metadata, robots/sitemap

### 5.1 Root layout — `src/app/layout.tsx`

- **Global metadata** (38–51): default title "Siflon Pharma", template
  "%s | Siflon Pharma" (40–42); description: "Siflon Drugs &
  Pharmaceuticals Pvt Ltd — manufacturer of veterinary formulations and
  APIs. Subsidiary of Siflon Group." (43–44 — "and APIs" is a scope claim
  the page content does not otherwise substantiate; `[UNVERIFIED]`);
  `metadataBase: https://siflonpharma.com` (45); OG: type website,
  siteName "Siflon Pharma", locale en_IN (46–50). **No OG image, no
  Twitter-card block, no per-page canonical** in global metadata.
- Fonts: Inter / Sora / IBM Plex Mono via next/font, self-hosted (18–36).
- Renders skip link + `HeaderNav` + `main` + `Footer` (71–82).

### 5.2 Header nav — `src/components/home/HeaderNav.tsx`

- **Nav links** (9–17): Home `/` · About `/about` · Manufacturing
  `/manufacturing` · Products `/products` · Quality `/quality` · Facilities
  `/facilities` · Presence `/presence`; plus a persistent "Enquire" button →
  `/enquire` (77–85, mobile variant 135–145).
- Logo → `/` with aria-label "Siflon Drugs & Pharmaceuticals Pvt Ltd — home"
  (51–57); `logo.png` at 135px mobile / 165px desktop (56).

### 5.3 Footer — `src/components/home/Footer.tsx`

- **Footer nav** (5–13): About, Manufacturing, Products, Quality,
  Facilities, Presence, Enquire (no "Home" in footer nav).
- **Identity line** (36–39): "{company.name} — {group}. Veterinary
  formulations for farm animals, manufactured at {facility}."
- **Footer contact** (60–88): 4-line registered-office address
  (company.ts:76–80), `+91-40-23042233` tel: link + `+91-9618828282`,
  `info@siflonpharma.com`.
- **Copyright line** (91–98): "© {current year} Siflon Drugs &
  Pharmaceuticals Pvt Ltd. All rights reserved." + "Registered office: Plot
  No. 76 & 77, Manu Residency Phase-1, … Hyderabad - 500050".
- **Social links: none** — footer comment (19–22) states no social links are
  rendered because the source provides no verified social URLs. No
  `href="."` placeholders exist in the footer.

### 5.4 robots.ts / sitemap.ts

**Neither exists.** No `src/app/robots.ts`, no `src/app/sitemap.ts`, and no
`public/robots.txt` / `public/sitemap.xml` (public/ contains only
`images/` and `video/`). Structurally notable: the CSP middleware matcher
(`src/middleware.ts:77–81`) already exempts `sitemap.xml` and `robots.txt`
from nonce stamping, and `metadataBase` points at `siflonpharma.com`
(layout.tsx:45) — so the infrastructure anticipates both files, but their
content is entirely absent from this project (contrast: the parallel
siflon-drugs project ships a native 28-URL `sitemap.ts`).

### 5.5 External links across the site

None. Every hyperlink is one of: internal `next/link` routes, `tel:`
(two landlines + mobile), or `mailto:` (info@ / career@ with prefilled
subjects on /products). The only external URL in the codebase is the
`metadataBase` `https://siflonpharma.com` (layout.tsx:45).

---

## 6. Summary counts

| Item | Count | Detail |
|---|---|---|
| Routes | **8** | /, about, manufacturing, products, quality, facilities, presence, enquire |
| robots.ts / sitemap.ts | **0** | absent (middleware anticipates both) |
| Product name entries | **60** | Oral liquids 22, Dry powders 9, Feed supplements 7, Tablets/bolus 14, Injectables 8 |
| Product categories | **5** | brand names only; zero dosage/strength/composition/spec data |
| Outlet entries | **0 individual**; **3 state-level** | AP ≈38, Telangana ≈12, Karnataka ≈36 (total ≈86, all approximate/UNVERIFIED); 2 flagged duplicate cities (Dornala, Hosadurga); no outlet phone/email data |
| Images on disk | **18** | products 10, logo 2, company 1, facilities 1, hero 1 (orphan), manufacturing 1, presence 1, quality 1 |
| Video assets | **4** | 2 clips + 2 posters |
| Orphan/unused assets | **7** | 5 product images (tylosif, SIFALBEN-TAB, NICLON-Bolus, LIV-PLEX, FENSIF-Bolus) + hero/quality2.jpg + unused compact logo |
| Distinct factual claims | **26** | listed below |

**Factual-claims inventory (26):**
1. Legal name "Siflon Drugs & Pharmaceuticals Pvt Ltd" [UNVERIFIED]
2. Parent group "Siflon Group" [UNVERIFIED]
3. Vet subsidiary start year 2006 [UNVERIFIED]
4. Group PTFE origin year 1996 [UNVERIFIED]
5. Founder "Mr. R. Ananthaiah" [UNVERIFIED]
6. Motto "Quality is our strength" [UNVERIFIED]
7. Segment: farm animals sheep/goat/cattle/swine [UNVERIFIED]
8. Facility "ALEAP Industrial Estate, Hyderabad" [UNVERIFIED address]
9. Capacity 3000 KL oral liquids p.a. [UNVERIFIED]
10. Capacity 300 Tonnes granulation p.a. [UNVERIFIED]
11. Capacity 200 Tonnes dry powders p.a. [UNVERIFIED]
12–17. Six group operating areas (Siflon Drugs APIs; Siflon Pharma; Siflon
    Vet Pharma; Siflon Polymers; Siflon Engineering; Aloewell Herbals)
    [UNVERIFIED]
18. Registered-office address, Madinaguda/Miyapur, Hyderabad-500050
    [UNVERIFIED]
19. Landline +91-40-23042233
20. Landline/fax +91-40-23042159
21. Mobile +91-9618828282
22. Email info@siflonpharma.com
23. Careers email career@siflonpharma.com
24. AP ≈38 outlets (Dornala duplicate; 4 example towns) [UNVERIFIED]
25. Telangana ≈12 outlets (4 example towns) [UNVERIFIED]
26. Karnataka ≈36 outlets (Hosadurga duplicate; 4 example towns)
    [UNVERIFIED]

**Certification claims: 0.** No ISO, GMP, WHO-GMP, FDA or registration
number appears anywhere in `src/` (verified against all data modules and
every page; /quality explicitly defers certification to a future
confirmation). One adjacent standards-compliance phrase ("conforms to
current global manufacturing standards", company.ts:66) is unanchored to
any named standard and is flagged [UNVERIFIED] above.

**Migration-relevant gaps observed (inventory-only, no recommendation):**
- No per-product specs/doses/compositions (names only by design).
- No individual outlet listings, no outlet contact data.
- No certification/registration data.
- No robots.txt / sitemap.xml / robots.ts / sitemap.ts.
- No social links, no OG image, no Twitter card, no canonicals.
- 5 held-back product thumbnails + 1 orphan hero image on disk.
- Global description asserts "APIs" manufacturing (layout.tsx:44) — no API
  product data exists in `products.ts` (VetSif/APIs live under the group
  company "Siflon Drugs", not in this catalogue).
