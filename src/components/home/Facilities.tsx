import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { company } from "@/data/company";

/**
 * Facilities.
 *
 * Source-supported facts only: the plant's location in the ALEAP Industrial
 * Estate, Hyderabad. No added geographical claims.
 */
export function Facilities() {
  return (
    <Section tone="light" id="facilities">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Facility"
            title="Manufacturing at ALEAP Industrial Estate, Hyderabad"
            description={`All production for ${company.name} is carried out from the ${company.facility} plant — one integrated site for oral liquids, granulation and dry powders.`}
          />
          <p className="max-w-prose text-base leading-7 text-ink-700">
            The facility is where the published annual capacities (see
            Manufacturing above) are produced, and where quality controls are
            applied before delivery to the group&rsquo;s franchisee outlet
            network.
          </p>
        </div>

        <figure>
          <Image
            src="/images/facilities/factory.jpg"
            alt="Siflon manufacturing facility exterior and cleanroom corridor"
            width={700}
            height={337}
            className="h-auto w-full rounded-card ring-1 ring-line"
          />
          <figcaption className="mt-3 text-xs text-ink-500">
            Siflon manufacturing facility.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
