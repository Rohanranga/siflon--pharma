import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { capacities, company } from "@/data/company";

/**
 * Manufacturing capabilities.
 *
 * Only the source-published facility location and the three published annual
 * capacity figures are shown. No derived or invented statistics. Capacity
 * numbers use the mono data-accent typeface, framed as published annual
 * figures rather than unverified claims.
 */
export function Manufacturing() {
  return (
    <Section tone="raised" id="manufacturing">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Manufacturing"
            title="Defined annual production capacity"
            description={`Manufacturing is carried out at ${company.facility}, with the annual capacities published below.`}
          />
          <dl className="grid gap-6 sm:grid-cols-3">
            {capacities.map((cap) => (
              <div key={cap.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">
                  {cap.label}
                </dt>
                <dd className="mt-2">
                  <span className="font-mono text-4xl font-medium text-navy-700">
                    {cap.value}
                  </span>{" "}
                  <span className="text-base font-semibold text-ink-700">{cap.unit}</span>
                  <span className="mt-1 block text-xs text-ink-500">{cap.note}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-prose text-sm leading-6 text-ink-600">
            The portfolio spans oral liquids, granulation (tablets and bolus)
            and dry powders — the same formats carried through to the
            product categories below.
          </p>
        </div>

        <figure className="self-start">
          <Image
            src="/images/manufacturing/cleanroom.jpg"
            alt="Technicians in full protective clothing inside a cleanroom beside tablet-processing equipment"
            width={700}
            height={337}
            className="h-auto w-full rounded-card ring-1 ring-line"
          />
          <figcaption className="mt-3 text-xs text-ink-500">
            Cleanroom production environment, Siflon manufacturing plant.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
