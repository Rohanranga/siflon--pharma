import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { company, serviceThemes } from "@/data/company";

/**
 * Company introduction.
 *
 * Facts only, all verified in the source crawl and Phase 0 audit: the Siflon
 * Group relationship, the 1996 PTFE origin and 2006 veterinary-formulation
 * subsidiary, the founder, and the group's published segments. No
 * unverified statistics or customer claims.
 */
export function CompanyIntro() {
  return (
    <Section tone="light" id="about">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title="A pharmaceutical company within Siflon Group"
            description={`${company.name} is the veterinary formulations arm of ${company.group}, based at ${company.facility}.`}
          />
          <p className="text-base leading-7 text-ink-700">
            {company.group} was founded in {company.founderStartedYear} by{" "}
            {company.founder} as a small-scale PTFE component manufacturing
            operation and has since diversified into these operating areas:
            veterinary APIs (Siflon Drugs), veterinary formulations
            ({company.name}), veterinary pharmaceutical franchisee outlets
            (Siflon Vet Pharma), PTFE components (Siflon Polymers),
            reactors (Siflon Engineering), and aloe vera products
            (Aloewell Herbals).
          </p>
          <p className="mt-4 text-base leading-7 text-ink-700">
            {company.name} began manufacturing in {company.startedYear},
            continuing the group&rsquo;s strategy of backward and forward
            integration — from chemical components and reactor manufacturing
            upstream to veterinary formulations and franchisee outlets
            downstream.
          </p>
        </div>

        <figure className="self-start">
          <Image
            src="/images/company/group-diagram.jpg"
            alt="Diagram of the Siflon Group structure and its operating companies"
            width={700}
            height={337}
            className="h-auto w-full rounded-card ring-1 ring-line"
          />
          <figcaption className="mt-3 text-xs text-ink-500">
            Siflon Group operating areas (source diagram, legacy site).
          </figcaption>
        </figure>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {serviceThemes.map((theme) => (
          <article
            key={theme.title}
            className="overflow-hidden rounded-card bg-surface-raised ring-1 ring-line"
          >
            <Image
              src={theme.image}
              alt={theme.alt}
              width={theme.width}
              height={theme.height}
              className="h-auto w-full"
            />
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-ink-900">
                {theme.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{theme.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
