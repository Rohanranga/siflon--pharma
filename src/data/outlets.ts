/**
 * Franchisee outlet coverage (source: our-outlets.html, verified in Phase 0).
 *
 * The source lists outlet locations in three states. The counts below are
 * derived by tallying the source listings during the Phase 0 audit and are
 * approximate (the source does not publish official figures, and its lists
 * contain duplicated city entries — DORNALA in AP and HOSADURGA in KA —
 * that must NOT be silently merged). All items require owner confirmation
 * of currency before the full outlets page is published.
 */

export type OutletState = {
  /** State name as printed in the source. */
  name: string;
  /** Approximate number of listed outlets, derived from the source crawl. */
  approximateCount: number;
  /** Duplicated city entries present in the source listing (unresolved). */
  sourceDuplicates: string[];
  /** A few verified town names from the listing, used as examples only. */
  examples: string[];
};

export const outletStates: OutletState[] = [
  {
    name: "Andhra Pradesh",
    approximateCount: 38,
    sourceDuplicates: ["Dornala"],
    examples: ["Dharmavaram", "Ongole", "Rayadurgam", "Anantapur"],
  },
  {
    name: "Telangana",
    approximateCount: 12,
    sourceDuplicates: [],
    examples: ["Narayanpet", "Wanaparthy", "Toopran", "Patancheru"],
  },
  {
    name: "Karnataka",
    approximateCount: 36,
    sourceDuplicates: ["Hosadurga"],
    examples: ["Ballary", "Channagiri", "Raichur", "Haveri"],
  },
] as const;

export const outletMapImage = {
  src: "/images/presence/india-map.png",
  width: 765,
  height: 620,
  alt: "Map of India showing the states served by Siflon veterinary pharmacy outlets",
} as const;
