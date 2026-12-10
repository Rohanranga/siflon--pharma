import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";
import {
  ContentSection,
  InnerPageHero,
  PageCTA,
} from "@/components/inner";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Siflon Pharma's manufacturing facility at ${company.facility} — home to the published annual production capacities.`,
};

const linkClasses =
  "font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";

/**
 * /facilities — an overview of the single manufacturing facility, with the
 * capacity figures deliberately deferred to the manufacturing page to keep
 * them authoritative in one place. Facts only; no invented square footage,
 * line counts or certifications.
 */
export default function FacilitiesPage() {
  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Facilities" }]}
        eyebrow="Facilities"
        title="Facilities"
        description={`The manufacturing facility at ${company.facility}.`}
        image={{
          src: "/images/facilities/factory.jpg",
          alt: "The Siflon manufacturing facility",
          width: 700,
          height: 337,
        }}
      />

      <ContentSection
        tone="light"
        title="The facility"
      >
        <div className="max-w-3xl space-y-4">
          <p className="text-base leading-7 text-ink-700">
            {company.name} operates a single manufacturing facility at{" "}
            {company.facility}. The facility produces the published annual
            capacities across the three formats — oral liquids, granulation
            (tablets and bolus) and dry powders. The figures themselves live
            on the{" "}
            <Link href="/manufacturing" className={linkClasses}>
              manufacturing
            </Link>{" "}
            page so they are stated in one place.
          </p>
          <p className="text-base leading-7 text-ink-700">
            The company&rsquo;s focus is {company.segment.charAt(0).toLowerCase()}
            {company.segment.slice(1)}, and the facility is organised
            around that segment.
          </p>
        </div>
      </ContentSection>

      <PageCTA
        eyebrow="Continue"
        title="Keep exploring"
        actions={[
          { label: "Enquire", href: "/enquire" },
          { label: "Manufacturing", href: "/manufacturing", variant: "secondary" },
        ]}
        links={[{ label: "Quality", href: "/quality" }]}
      />
    </>
  );
}
