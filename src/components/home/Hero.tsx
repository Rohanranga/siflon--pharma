import { Button, Container, Section } from "@/components/ui";
import { HeroBackground, type HeroClip } from "@/components/home/HeroBackground";
import { capacities, company } from "@/data/company";

/**
 * Cinematic hero clips — locally-stored, Pexels-licensed animal footage with
 * matching still posters (the graceful fallback shown on small screens, under
 * reduced-motion, before first play, or if a clip fails to decode).
 *
 * Usage rights: Pexels (free commercial use, no attribution required —
 * credited in docs/ANIMAL-VIDEO-HERO-REDESIGN-REPORT.md §3). Stored under
 * `public/video/`, never hotlinked. The prior facility photograph
 * (`/images/hero/quality2.jpg`) has been removed from the hero; the asset
 * file remains on disk for any page that still references it.
 */
const heroClips: HeroClip[] = [
  {
    src: "/video/cattle-grazing.mp4",
    poster: "/video/poster-cattle.jpg",
    label: "Cattle grazing on an open farm pasture",
  },
  {
    src: "/video/sheep-pasture.mp4",
    poster: "/video/poster-sheep.jpg",
    label: "Sheep grazing on a lush green pasture",
  },
];

/**
 * Hero — the homepage landing screen.
 *
 * One cohesive direction: dark cinematic. A full-bleed, muted animal-health
 * video background (calm cattle / pasture scenes) sits behind a 680px text
 * measure and a rail of source-published capacities as the proof signal. The
 * only gradient in the hero is the heading text: white → #9B9B9B.
 *
 * Copy uses only source-verified facts from `company.ts` and `capacities`
 * (docs/PHASE-0-SOURCE-AUDIT.md). No certifications, statistics or
 * capabilities are invented.
 *
 * This component stays a *server* component; the genuinely client-bound work
 * (autoplay gating, crossfade, reduced-motion, mobile-static, error fallback)
 * lives in the leaf `HeroBackground` client component below.
 *
 * Motion: a one-time 32px rise on the text (transform + opacity only,
 * cubic-bezier(0.22, 1, 0.36, 1), 700ms). The global `prefers-reduced-motion`
 * kill in globals.css collapses it to its final state; reduced-motion users
 * also get a static poster instead of the video.
 */
export function Hero() {
  const subheading = `Siflon Pharma — a ${company.group} company — manufactures veterinary formulations for farm animals such as sheep, goat, cattle and swine from its facility at ${company.facility}.`;

  return (
    <Section
      tone="dark"
      id="top"
      bare
      className="relative isolate overflow-hidden"
    >
      {/* Full-bleed cinematic video layer (client component). Decorative —
          aria-hidden, pointer-events-none, behind the content. */}
      <HeroBackground clips={heroClips} />

      {/* Content — above the background layer. */}
      <div className="relative z-10">
        <Container>
          {/* Text block — capped at the 680px hero measure. */}
          <div className="max-w-[42.5rem]">
            <p className="hero-rise text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              {company.group} · Veterinary formulations since {company.startedYear}
            </p>
            <h1 className="hero-rise mt-4 bg-[linear-gradient(90deg,#FFFFFF,#9B9B9B)] bg-clip-text font-display text-h1 font-bold text-transparent [animation-delay:90ms] [text-wrap:balance]">
              Precision manufacturing for animal healthcare
            </h1>
            <p className="hero-rise mt-4 text-lg leading-relaxed text-ink-300 [animation-delay:180ms] [text-wrap:pretty]">
              {subheading}
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-4 [animation-delay:270ms]">
              <Button variant="inverse" size="lg" href="/manufacturing" onDark>
                Explore Our Manufacturing
              </Button>
              <Button variant="secondary" size="lg" href="/products" onDark>
                Explore Products
              </Button>
            </div>
          </div>

          {/* Proof signal — the only capacity figures the source publishes. */}
          <div className="hero-rise mt-16 [animation-delay:360ms]">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.15em] text-ink-400">
              Published annual production capacity
            </p>
            <div className="grid gap-x-8 gap-y-4 border-t border-ink-300/20 pt-8 sm:grid-cols-3">
              {capacities.map((c) => (
                <div key={c.label}>
                  <p className="font-mono text-2xl font-medium text-white">
                    {c.value}{" "}
                    <span className="text-base font-normal text-ink-300">
                      {c.unit} {c.note}
                    </span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink-400">
                    {c.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
