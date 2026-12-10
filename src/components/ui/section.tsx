import type { HTMLAttributes, ReactNode } from "react";
import { Container } from "./container";

/**
 * Section — vertical rhythm wrapper.
 *
 * Applies the standard section spacing (4rem mobile / 6rem desktop,
 * defined by the `.section` component-layer class in globals.css) and
 * centres content through <Container>. `tone` selects the surface:
 *   light   — white background
 *   raised  — alt-background (ink-50)
 *   dark    — navy-900 background, inverts text + focus ring (on-surface-dark)
 *
 * Pass `bare` to keep the padding but render raw markup without the
 * Container (for full-bleed hero bands, etc.).
 */
export type SectionTone = "light" | "raised" | "dark";

const toneClasses: Record<SectionTone, string> = {
  light: "bg-white text-ink-800",
  raised: "bg-surface text-ink-800",
  dark: "bg-navy-900 text-ink-100 on-surface-dark",
};

type SectionProps = {
  tone?: SectionTone;
  bare?: boolean;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "id"> & { id?: string };

export function Section({
  tone = "light",
  bare = false,
  children,
  id,
  className = "",
  ...props
}: SectionProps) {
  const inner = bare ? children : <Container>{children}</Container>;
  return (
    <section
      id={id}
      className={`section ${toneClasses[tone]} ${className}`.trim()}
      {...props}
    >
      {inner}
    </section>
  );
}
