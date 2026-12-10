"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * HeroBackground — the full-bleed cinematic video layer behind the homepage
 * hero text. This is the only client component in the hero; `Hero` itself
 * stays a server component and passes the clip list down.
 *
 * Why this file is a client component (and the minimal JS it holds):
 *   - Autoplay only where browser policies permit → we set `muted` +
 *     `playsInline` + `autoPlay` (all four are required for muted autoplay to
 *     succeed in modern browsers) and catch the promise reject.
 *   - Seamless crossfade between a *small number* of scenes → a single active
 *     clip plays; when it ends we fade the next in. Only one clip decodes at
 *     a time (the inactive one is `preload="metadata"`), so we avoid
 *     simultaneous playback outside the ~1s crossfade window.
 *   - `prefers-reduced-motion` → no autoplay, no crossfade: show a static
 *     poster instead (the global CSS kill in globals.css handles the `.hero`
 *     text rise).
 *   - Small screens (< 768px) → static poster, no video download, so mobile
 *     users never pull the two clips down ("avoid oversized video downloads").
 *   - Playback failure → the clip's `poster` attribute stays on screen as a
 *     graceful still; we stop advancing past a broken clip.
 *
 * No animation libraries. Just the native `<video>` element + a few lines of
 * React state/effect to coordinate it.
 */

export type HeroClip = {
  /** Local, license-cleared video file (see public/video). */
  src: string;
  /** Still shown before playback starts, on small screens / reduced-motion,
   *  and if the clip fails to decode — the graceful fallback. */
  poster: string;
  /** Short, factual description for the alt text (decorative → aria-hidden,
   *  but we keep a human-readable label for the poster img). */
  label: string;
};

type Props = { clips: HeroClip[] };

/** SSR-safe media query: returns the fallback on the server + first client
 *  paint; the effect syncs to the real value. `false` is the safe default
 *  (renders the static poster branch until a client confirms the match). */
function useMedia(query: string, fallback = false): boolean {
  const [match, setMatch] = useState(fallback);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return match;
}

export function HeroBackground({ clips }: Props) {
  const N = clips.length;
  const refs = useRef<Array<HTMLVideoElement | null>>([]);

  const mounted = useMounted();
  const isDesktop = useMedia("(min-width: 768px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  // Videos only run where they earn their download: desktop, motion allowed,
  // and after hydration. Everything else gets the static poster.
  const showVideo = mounted && isDesktop && !reduced && N > 0;

  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState<Set<number>>(new Set());
  // Drive playback from the `active` index: play the active clip, pause the
  // rest. Runs after mount and whenever the crossfade target changes.
  useEffect(() => {
    if (!showVideo) return;
    refs.current.forEach((v, i) => {
      if (v == null) return;
      if (i === active && !broken.has(active)) {
        v.muted = true;
        // Rewind finished clips before replaying them.
        if (v.ended || v.currentTime >= v.duration - 0.15) v.currentTime = 0;
        const p = v.play();
        // Muted autoplay can still be rejected → fall back to the poster.
        if (p && p.catch) p.catch(() => setBroken((s) => new Set(s).add(i)));
      } else {
        v.pause();
      }
    });
  }, [showVideo, active, broken]);

  const handleEnded = (i: number) => {
    if (i !== active || N <= 1) return;
    // Advance to the next clip, skipping any that failed to decode.
    let next = (i + 1) % N;
    for (let k = 0; k < N; k++) {
      if (!broken.has(next)) break;
      next = (next + 1) % N;
    }
    setActive(next);
  };

  const handleError = (i: number) =>
    setBroken((s) => new Set(s).add(i));

  const poster = clips[0];

  return (
    /* Decorative background: hidden from assistive tech, never intercepts
       input. The section's text + buttons carry all the meaning. */
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {showVideo ? (
        <>
          {clips.map((c, i) => (
            <video
              key={c.src}
              ref={(el) => {
                refs.current[i] = el;
              }}
              src={c.src}
              poster={c.poster}
              muted
              playsInline
              loop={false}
              preload={i === active ? "auto" : "metadata"}
              autoPlay={i === active}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
              onEnded={() => handleEnded(i)}
              onError={() => handleError(i)}
            />
          ))}
        </>
      ) : poster ? (
        <Image
          src={poster.poster}
          alt={poster.label}
          fill
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : null}

      {/* Readability layer. The skill's "no background gradients" rule is
          overridden here by the hero directive ("carefully controlled
          gradients" for text contrast over video): a flat navy wash for
          colour consistency + a bottom-anchored scrim that keeps the
          heading/subhead/button zone legible without dimming the whole frame. */}
      <div className="absolute inset-0 bg-navy-950/45" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,43,0.55)_0%,rgba(11,18,43,0.15)_38%,rgba(11,18,43,0.55)_68%,rgba(11,18,43,0.82)_100%)]" />
    </div>
  );
}

/** True only after hydration — guards `matchMedia` access on the client. */
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
