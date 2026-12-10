/**
 * Company facts for the Siflon Pharma homepage.
 *
 * Every value here is drawn from the read-only source crawl and verified
 * against docs/PHASE-0-SOURCE-AUDIT.md. No certification identifiers,
 * statistics or customer claims are included because the source does not
 * verify them (see the Phase 0 audit §5 and the Phase 2 report). Only
 * owner-confirmed or directly-sourced facts are published here.
 */

export const company = {
  /** Legal / trading name (verified in source). */
  name: "Siflon Drugs & Pharmaceuticals Pvt Ltd",
  /** Parent group (verified). */
  group: "Siflon Group",
  /** Year the veterinary formulation subsidiary began (verified). */
  startedYear: 2006,
  /** Year the founder started the group's PTFE operations (verified). */
  founderStartedYear: 1996,
  /** Founder (verified). */
  founder: "Mr. R. Ananthaiah",
  /** Corporate motto (verified from source about copy). */
  motto: "Quality is our strength",
  /** Segment focus (verified). */
  segment:
    "animal healthcare — formulations for farm animals such as sheep, goat, cattle and swine",
  /** Manufacturing facility location (verified). */
  facility: "ALEAP Industrial Estate, Hyderabad",
} as const;

/**
 * Verified production capacities (source: about-us "Infrastructure" block).
 * These are the only capacity figures the source publishes, so they are the
 * only ones shown on the homepage — no derived or invented statistics.
 */
export const capacities = [
  { label: "Oral liquids", value: "3000", unit: "KL", note: "per annum" },
  { label: "Granulation (tablets / bolus)", value: "300", unit: "Tonnes", note: "per annum" },
  { label: "Dry powders", value: "200", unit: "Tonnes", note: "per annum" },
] as const;

/**
 * Three source-verified "service" themes that describe the company's model.
 * Copy is condensed from the about-us service blocks; image pairings match
 * the source. Used in the company-introduction section.
 */
export const serviceThemes = [
  {
    title: "Backward & forward integration",
    body: "Integration across the value chain — from reactor and PTFE-lined component manufacturing upstream to veterinary formulations and franchisee outlets downstream — is the key to how the group diversifies.",
    image: "/images/facilities/factory.jpg",
    width: 700,
    height: 337,
    alt: "Siflon manufacturing facility exterior and cleanroom corridor",
  },
  {
    title: "Quality and commitment",
    body: "Quality and commitment are the pillars of the company. The motto 'Quality is our strength' is carried through manufacturing, testing and delivery — at Siflon, quality comes first.",
    image: "/images/quality/qa-lab.jpg",
    width: 700,
    height: 337,
    alt: "Quality assurance laboratory with benches and testing instruments",
  },
  {
    title: "Modern infrastructure",
    body: "The manufacturing facility at ALEAP Industrial Estate, Hyderabad conforms to current global manufacturing standards, with defined annual production capacity across oral liquids, granulation and dry powders.",
    image: "/images/manufacturing/cleanroom.jpg",
    width: 700,
    height: 337,
    alt: "Technicians in full protective clothing inside a cleanroom beside tablet-processing equipment",
  },
] as const;

/** Verified contact details (Phase 0 contact section). */
export const contact = {
  address: [
    "Plot No. 76 & 77, Manu Residency Phase-1,",
    "Behind Sri Sairam Model School, Mytri Nagar,",
    "Madinaguda, Miyapur, Hyderabad - 500050",
  ],
  /**
   * The two source-published landlines, each paired with its own tel: target.
   * Verified against the authoritative source contact page:
   * "Phone : +91-40-23042233, 23042159" (the second is also listed there as
   * the fax). Numbers are shown and linked exactly as published — none
   * combined, reordered or guessed.
   */
  phoneLinks: [
    { display: "+91-40-23042233", href: "tel:+914023042233" },
    { display: "+91-40-23042159", href: "tel:+914023042159" },
  ],
  /** Primary landline (first published in source) — single-target call buttons. */
  phoneHref: "tel:+914023042233",
  mobileDisplay: "+91-9618828282",
  mobileHref: "tel:+919618828282",
  email: "info@siflonpharma.com",
  emailHref: "mailto:info@siflonpharma.com",
  careersEmail: "career@siflonpharma.com",
} as const;
