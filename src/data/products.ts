/**
 * Product portfolio (source: our-products.html, verified in Phase 0).
 *
 * Category names are the verbatim headers from the source catalogue.
 * Product lists contain brand names ONLY — the source lists compositions
 * for some dry-powder items, but they are deliberately not published here
 * because the page must not invent or reproduce unreviewed specifications
 * (Phase 2 content safeguard). No doses, strengths or claim copy.
 *
 * Each category carries one thumbnail whose filename matches a confirmed
 * catalogue name in that category (see `thumbnail.label`). Three additional
 * thumbnails in public/images/products/ (SIFALBEN-TAB.jpg, FENSIF-Bolus.jpg,
 * NICLON-Bolus.jpg) are asset-derived names that map to confirmed catalogue
 * names (SIFALBEN-600 Tablets, FENSIF-1500 Bolus, NICLON-1000 Bolus) but are
 * held back pending owner confirmation — see PHASE-2 report §4.
 */

export type ProductThumbnail = {
  src: string;
  width: number;
  height: number;
  /** Confirmed catalogue name the thumbnail represents. */
  label: string;
  alt: string;
};

export type ProductCategory = {
  /** Verbatim category header from the source catalogue. */
  name: string;
  /** Confirmed catalogue product names in this category (names only). */
  products: readonly string[];
  /** One verified thumbnail for this category. */
  thumbnail: ProductThumbnail;
};

export const productCategories: readonly ProductCategory[] = [
  {
    name: "Oral liquids",
    products: [
      "SIFOXY",
      "CLOSIF",
      "CLOSIF-5%",
      "ENROSIF",
      "ENROSIF-BH",
      "SIFALBEN",
      "FENSIF",
      "TRISIF",
      "TRISIF-L",
      "SIFOXY-L",
      "SIFOXY-LDS",
      "SIFRAX-L",
      "SIFRAX-A",
      "SIFRAX-L PLUS",
      "NICALBEN",
      "NICLON-L",
      "PRAZIFEN SUSP",
      "IVERSIF",
      "IVERSIF-R",
      "IVERSIF-TB",
      "SIFOXY-A",
      "WORMNIL",
    ],
    thumbnail: {
      src: "/images/products/sifoxy.jpg",
      width: 385,
      height: 505,
      label: "SIFOXY",
      alt: "SIFOXY oral liquid bottle",
    },
  },
  {
    name: "Dry powders",
    products: [
      "CIPROSIF-TZ",
      "FENSIF",
      "NEOSIF-OT",
      "NICLON",
      "SIF-T",
      "SIFDOX-N",
      "SIFLOX-O",
      "SIFSOLE",
      "SIFTRIM",
    ],
    thumbnail: {
      src: "/images/products/SIFTRIM.jpg",
      width: 431,
      height: 517,
      label: "SIFTRIM",
      alt: "SIFTRIM dry powder vial",
    },
  },
  {
    name: "Feed supplements",
    products: [
      "CALSIF-D",
      "CALSIF-D GOLD",
      "LIVOSIF",
      "LIV PLEX",
      "MINACID",
      "SIFPLEX-B",
      "VITAMIN FORTE",
    ],
    thumbnail: {
      src: "/images/products/CALSIF-D.jpg",
      width: 439,
      height: 506,
      label: "CALSIF-D",
      alt: "CALSIF-D feed supplement container",
    },
  },
  {
    name: "Tablets / bolus",
    products: [
      "SIFOXY Bolus",
      "ENROSIF Tablets",
      "SIFZINE-T Tablets",
      "PARAMEX-Bolus",
      "SIFDINE Bolus",
      "SIFALBEN-600 Tablets",
      "SIFALBEN-1500-Bolus",
      "SIFALBEN-3000 Bolus",
      "FENSIF-1500 Bolus",
      "CLOSIF-1000 Bolus",
      "OXYTETRA Bolus",
      "IVERSIF Bolus",
      "TRISIF-900 Tablets",
      "NICLON-1000 Bolus",
    ],
    thumbnail: {
      src: "/images/products/IVERSIF-Bolus.jpg",
      width: 839,
      height: 548,
      label: "IVERSIF Bolus",
      alt: "IVERSIF Bolus tablet container",
    },
  },
  {
    name: "Injectables",
    products: [
      "CIPROSIF",
      "ENROSIF 100",
      "ENROSIF 200",
      "LIV PLEX",
      "PARAMEX",
      "PARANIM",
      "TYLOSIF",
      "VITAVET-B",
    ],
    thumbnail: {
      src: "/images/products/ENROSIF-100.jpg",
      width: 388,
      height: 512,
      label: "ENROSIF 100",
      alt: "ENROSIF 100 injectable vial",
    },
  },
] as const;
