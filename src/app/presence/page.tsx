import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui";
import {
  FeatureGrid,
  ImageTextSection,
  InnerPageHero,
  PageCTA,
  type FeatureItem,
} from "@/components/inner";
import { outletMapImage, outletStates } from "@/data/outlets";

export const metadata: Metadata = {
  title: "Presence",
  description:
    "Siflon Pharma's franchisee outlet network, with approximate outlet counts across Andhra Pradesh, Telangana and Karnataka, and example locations.",
};

const linkClasses =
  "font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";

/**
 * /presence — the franchisee outlet network. A distinct layout built around
 * the state-by-state coverage, the source-verified map image, and an explicit
 * pending note for individual outlet listings. No map embed, no invented
 * international presence or export destinations.
 */
export default function PresencePage() {
  const stateItems: FeatureItem[] = outletStates.map((state) => ({
    title: state.name,
    value: `≈${state.approximateCount}`,
    unit: "outlets",
    body: (
      <>
        <p>
          Example locations:{" "}
          {state.examples.join(" · ")}
        </p>
      </>
    ),
    footnote:
      state.sourceDuplicates.length > 0 ? (
        <>
          The source listing also includes {state.sourceDuplicates.join(", ")},
          kept separately exactly as it appears in the source.
        </>
      ) : undefined,
  }));

  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Presence" }]}
        eyebrow="Presence"
        title="Where we are"
        description="The franchisee outlet network across Andhra Pradesh, Telangana and Karnataka."
      />

      <FeatureGrid
        tone="raised"
        columns={3}
        id="state-coverage"
        title="State coverage"
        description="Approximate outlet counts by state, from the source listing."
        items={stateItems}
      />

      <ImageTextSection
        tone="light"
        imagePosition="left"
        image={{
          src: outletMapImage.src,
          alt: outletMapImage.alt,
          width: outletMapImage.width,
          height: outletMapImage.height,
          caption: "States served by the Siflon veterinary pharmacy outlet network.",
        }}
        eyebrow="Individual outlets"
        title="Individual outlets"
      >
        <p className="text-base leading-7 text-ink-700">
          Individual outlet locations will be listed here once the listings
          have been confirmed with the company. In the meantime, the state
          coverage above reflects the source listing.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button href="/enquire" variant="primary" size="md">
            Enquire
          </Button>
          <span className="text-sm text-ink-600">
            Continue to:{" "}
            <Link href="/products" className={linkClasses}>
              Products
            </Link>{" "}
            ·{" "}
            <Link href="/enquire" className={linkClasses}>
              Enquire
            </Link>
          </span>
        </div>
      </ImageTextSection>

      <PageCTA
        eyebrow="Enquire"
        title="Looking to reach an outlet?"
        description="Use the enquire page to contact the team."
        actions={[
          { label: "Enquire", href: "/enquire" },
          { label: "View the catalogue", href: "/products", variant: "secondary" },
        ]}
      />
    </>
  );
}
