import Image from "next/image";
import type { Metadata } from "next";
import { company, serviceThemes } from "@/data/company";
import {
  ContentSection,
  FeatureGrid,
  ImageTextSection,
  InnerPageHero,
  PageCTA,
  type FeatureItem,
} from "@/components/inner";

export const metadata: Metadata = {
  title: "About",
  description: `${company.name} — the veterinary formulations company of ${company.group}. Founded ${company.startedYear}, at ${company.facility}.`,
};

/**
 * Operating areas of the group (verified from the about-us copy — the same
 * list the home CompanyIntro section renders as prose). Presented here as a
 * distinct, scannable list rather than duplicated prose.
 */
const groupOperatingAreas = [
  { name: "VetSif / veterinary APIs", company: "Siflon Drugs" },
  { name: "Veterinary formulations", company: company.name },
  { name: "Veterinary pharmaceutical franchisee outlets", company: "Siflon Vet Pharma" },
  { name: "PTFE components", company: "Siflon Polymers" },
  { name: "Reactors", company: "Siflon Engineering" },
  { name: "Aloe vera products", company: "Aloewell Herbals" },
] as const;

const operatingAreaItems: FeatureItem[] = groupOperatingAreas.map((area) => ({
  title: area.name,
  body: area.company,
}));

/**
 * /about — the company story as a distinct, long-form page.
 *
 * Layout: navy hero (this page’s single h1), a two-column “Our story” block
 * with the group-diagram figure, a scannable raised grid of the group’s
 * operating areas, the three source-verified service themes with imagery,
 * and a closing CTA. Facts only, lifted from the Phase 0-verified company
 * model; no unverified statistics or claims.
 */
export default function AboutPage() {
  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About"
        title="Who we are"
        description={`${company.name} is the veterinary formulations company of ${company.group}, manufacturing at ${company.facility}.`}
      />

      <ImageTextSection
        tone="light"
        imagePosition="right"
        image={{
          src: "/images/company/group-diagram.jpg",
          alt: "Diagram of the Siflon Group structure and its operating companies",
          width: 700,
          height: 337,
          caption: "Siflon Group operating areas (source diagram, legacy site).",
        }}
        title="Our story"
      >
        <p className="text-base leading-7 text-ink-700">
          {company.group} was founded in {company.founderStartedYear} by{" "}
          {company.founder} as a small-scale PTFE component manufacturing
          operation. It has since diversified across the operating areas
          listed below, with {company.name} among them.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-700">
          {company.name} began manufacturing in {company.startedYear},
          continuing the group&rsquo;s strategy of backward and forward
          integration — from chemical components and reactor manufacturing
          upstream to veterinary formulations and franchisee outlets
          downstream. The company&rsquo;s focus is{" "}
          {company.segment.charAt(0).toLowerCase() +
            company.segment.slice(1)}.
        </p>
      </ImageTextSection>

      <FeatureGrid
        tone="raised"
        columns={3}
        eyebrow="Corporate identity"
        title={`${company.group}’s operating areas`}
        description="The group’s published areas of activity."
        items={operatingAreaItems}
      />

      <ContentSection
        tone="light"
        title="What we stand for"
        description="Three source-verified themes that describe how the company operates."
      >
        <div className="grid gap-6 md:grid-cols-3">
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
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {theme.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </ContentSection>

      <PageCTA
        eyebrow="Continue"
        title="Keep exploring"
        actions={[
          { label: "View the catalogue", href: "/products" },
          { label: "Enquire", href: "/enquire" },
        ]}
        links={[
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Quality", href: "/quality" },
          { label: "Facilities", href: "/facilities" },
        ]}
      />
    </>
  );
}
