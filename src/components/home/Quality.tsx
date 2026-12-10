import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { company } from "@/data/company";

/**
 * Quality introduction.
 *
 * Deliberately neutral: it states the company's own quality stance without
 * claiming any ISO, GMP, WHO-GMP or FDA certification, and without any
 * certificate numbers, scopes or validity dates (none are verified in the
 * source). No certification claims are rendered anywhere in this section.
 */
export function Quality() {
  return (
    <Section tone="light" id="quality">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <figure className="order-2 lg:order-1">
          <Image
            src="/images/quality/qa-lab.jpg"
            alt="Quality assurance laboratory with benches and testing instruments"
            width={700}
            height={337}
            className="h-auto w-full rounded-card ring-1 ring-line"
          />
          <figcaption className="mt-3 text-xs text-ink-500">
            Quality assurance laboratory.
          </figcaption>
        </figure>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Quality"
            title={company.motto}
            description="Quality and commitment are the stated pillars of the company, carried through manufacturing, testing and delivery."
          />
          <p className="text-base leading-7 text-ink-700">
            Every formulation leaves the plant after passing the company&rsquo;s
            quality controls. Certification and registration details will be
            published on this site once they have been confirmed with the
            company.
          </p>
        </div>
      </div>
    </Section>
  );
}
