import type { Metadata } from "next";
import Link from "next/link";
import { company, serviceThemes } from "@/data/company";
import {
  ContentSection,
  InnerPageHero,
  PageCTA,
} from "@/components/inner";

export const metadata: Metadata = {
  title: "Quality",
  description: `${company.motto} — the quality commitment behind Siflon Pharma's veterinary formulations, at ${company.facility}.`,
};

const linkClasses =
  "font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";

/**
 * /quality — the quality philosophy, with an explicit neutral note in place
 * of certification claims. Facts only: no ISO, GMP, FDA or other
 * certification is asserted anywhere on this page.
 */
export default function QualityPage() {
  const qualityTheme = serviceThemes.find((theme) =>
    theme.title.toLowerCase().includes("quality"),
  );

  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Quality" }]}
        eyebrow="Quality"
        title="Quality"
        description={`${company.motto} — the commitment behind every formulation.`}
        image={{
          src: "/images/quality/qa-lab.jpg",
          alt: "Quality assurance laboratory with benches and testing instruments",
          width: 700,
          height: 337,
        }}
      />

      <ContentSection
        tone="light"
        eyebrow="Philosophy"
        title="How quality is held"
      >
        <div className="max-w-3xl space-y-4">
          {qualityTheme ? (
            <p className="text-base leading-7 text-ink-700">
              {qualityTheme.body}
            </p>
          ) : null}
          <p className="text-base leading-7 text-ink-700">
            Quality assurance runs alongside the manufacturing process
            described on the{" "}
            <Link href="/manufacturing" className={linkClasses}>
              manufacturing
            </Link>{" "}
            page, at {company.facility}.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        tone="raised"
        title="Certification and registration"
      >
        <p className="max-w-3xl text-base leading-7 text-ink-700">
          Certification and registration details will be published on this
          site once they have been confirmed with the company. Until then
          this page intentionally states only what the source material
          verifies.
        </p>
      </ContentSection>

      <PageCTA
        eyebrow="Continue"
        title="Keep exploring"
        actions={[{ label: "Enquire", href: "/enquire" }]}
        links={[
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Facilities", href: "/facilities" },
          { label: "Enquire", href: "/enquire" },
        ]}
      />
    </>
  );
}
