import Link from "next/link";
import type { Metadata } from "next";
import {
  CompanyIntro,
  EnquiryCTA,
  Facilities,
  Hero,
  Manufacturing,
  Presence,
  ProductPortfolio,
  Quality,
} from "@/components/home";

export const metadata: Metadata = {
  title: "Veterinary formulators & API manufacturer",
  description:
    "Siflon Drugs & Pharmaceuticals Pvt Ltd — Siflon Group's veterinary formulation manufacturer. Farm-animal formulations in oral liquids, dry powders, tablets/bolus and injectables, produced at our facility in ALEAP Industrial Estate, Hyderabad.",
  openGraph: {
    title: "Siflon Pharma — veterinary formulations, manufactured with intent",
    description:
      "Siflon Group's veterinary formulation manufacturer. A franchisee outlet network across Andhra Pradesh, Telangana and Karnataka.",
    type: "website",
  },
};

/**
 * Siflon Pharma homepage — landing page.
 *
 * Composes the section components built from the Phase 1 primitives and the
 * source-verified data models (company / products / outlets). The header and
 * footer are shared chrome rendered from the root layout, so this page holds
 * no navigation of its own.
 *
 * Each section is a concise preview of a dedicated route page
 * (/about, /manufacturing, /products, /quality, /facilities, /presence,
 * /enquire) and links out to it. No invented content; the sections carry
 * only source-verified facts.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <Manufacturing />
      <ProductPortfolio />
      <Quality />
      <Facilities />
      <Presence />

      {/* Preview → dedicated-page links */}
      <section aria-label="Explore the site" className="bg-surface-raised">
        <div className="mx-auto max-w-[75rem] px-4 py-8 sm:px-6 xl:px-10">
          <p className="text-center text-sm font-semibold text-ink-700">
            {["About", "Manufacturing", "Products", "Quality", "Facilities", "Presence"].map(
              (label, i, arr) => (
                <span key={label}>
                  <Link
                    href={`/${label.toLowerCase()}`}
                    className="text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900"
                  >
                    {label}
                  </Link>
                  {i < arr.length - 1 ? (
                    <span className="px-2 text-ink-400" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              )
            )}
          </p>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
