import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui";
import {
  ContentSection,
  FeatureGrid,
  InnerPageHero,
  PageCTA,
  type FeatureItem,
} from "@/components/inner";
import { capacities, company } from "@/data/company";

export const metadata: Metadata = {
  title: "Manufacturing",
  description: `Production at ${company.facility}: published annual capacities across oral liquids, granulation (tablets and bolus) and dry powders.`,
};

const linkClasses =
  "font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";

/**
 * /manufacturing — how production is organised, anchored by the published
 * annual capacities. Facts only: the three format capacities come from the
 * source-verified company model; no unverified throughput or line-count claims.
 */
export default function ManufacturingPage() {
  const capacityItems: FeatureItem[] = capacities.map((capacity) => ({
    title: capacity.label,
    value: capacity.value,
    unit: capacity.unit,
    note: capacity.note,
  }));

  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Manufacturing" }]}
        eyebrow="Manufacturing"
        title="Manufacturing"
        description={`Production at ${company.facility}, in the formats and capacities published by the company.`}
        image={{
          src: "/images/manufacturing/cleanroom.jpg",
          alt: "Technicians in full protective clothing inside a cleanroom beside tablet-processing equipment",
          width: 700,
          height: 337,
        }}
      />

      <FeatureGrid
        tone="raised"
        columns={3}
        id="capacities"
        eyebrow="Capacity"
        title="Published annual capacities"
        description="The annual production capacities published for the facility, across its three formats."
        items={capacityItems}
      />

      <ContentSection
        tone="light"
        title="The formats"
      >
        <div className="max-w-3xl space-y-4">
          <p className="text-base leading-7 text-ink-700">
            Manufacturing at {company.facility} spans three formats: oral
            liquids, granulation for tablets and bolus, and dry powders —
            within the same facility&rsquo;s published capacities shown above.
          </p>
          <p className="text-base leading-7 text-ink-700">
            This fits the group&rsquo;s strategy of backward and forward
            integration, moving from upstream chemical components and reactor
            manufacturing into finished veterinary formulations. The
            company&rsquo;s focus is {company.segment.charAt(0).toLowerCase()}
            {company.segment.slice(1)}.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        tone="light"
        eyebrow="Go further"
        title="See the products"
        description="The catalogue lists what is manufactured, by category."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/products" variant="primary" size="md">
            Browse the catalogue
          </Button>
          <span className="text-sm text-ink-600">
            Related pages:{" "}
            <Link href="/quality" className={linkClasses}>
              Quality
            </Link>
            {" · "}
            <Link href="/facilities" className={linkClasses}>
              Facilities
            </Link>
            {" · "}
            <Link href="/enquire" className={linkClasses}>
              Enquire
            </Link>
          </span>
        </div>
      </ContentSection>

      <PageCTA
        eyebrow="Enquire"
        title="Interested in the products manufactured here?"
        actions={[
          { label: "Enquire", href: "/enquire" },
          { label: "View the catalogue", href: "/products", variant: "secondary" },
        ]}
      />
    </>
  );
}
