import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { outletMapImage, outletStates } from "@/data/outlets";

/**
 * Facilities & presence.
 *
 * State-level outlet coverage only — approximate counts derived from the
 * source listing plus a few verified example towns. The full town-by-town
 * outlet listing is currency-unverified and deliberately not enumerated here;
 * the duplicated city entries in the source (Dornala, Hosadurga) are NOT
 * merged and are flagged to the owner in the Phase 2 report instead.
 */
export function Presence() {
  return (
    <Section tone="raised" id="presence">
      <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Presence"
            title="A franchisee outlet network across three states"
            description="The group's veterinary pharmaceutical franchisee outlets (Siflon Vet Pharma) serve Siflon formulations in the states below. Town counts are approximate, based on the listings published on the legacy site."
          />
          <ul className="grid gap-6 sm:grid-cols-3">
            {outletStates.map((state) => (
              <li key={state.name}>
                <p className="font-mono text-4xl font-medium text-navy-700">
                  ≈{state.approximateCount}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink-800">
                  {state.name}
                </p>
                <p className="mt-2 text-xs leading-5 text-ink-500">
                  e.g. {state.examples.join(", ")}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-xs leading-5 text-ink-500">
            Individual outlet locations will be listed on the outlets page
            once the listings have been confirmed.
          </p>
        </div>

        <figure className="self-start">
          <Image
            src={outletMapImage.src}
            alt={outletMapImage.alt}
            width={outletMapImage.width}
            height={outletMapImage.height}
            className="h-auto w-full rounded-card bg-surface-raised p-4 ring-1 ring-line"
          />
          <figcaption className="mt-3 text-xs text-ink-500">
            States served by the Siflon Vet Pharma franchisee outlet network.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
