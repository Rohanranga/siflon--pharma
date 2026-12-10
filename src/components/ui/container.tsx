import type { HTMLAttributes } from "react";

/**
 * Container — the single horizontal rhythm wrapper.
 *
 * Content is centred with a max width (1200px) and padded on both sides.
 * The padding is the responsive gutter: 16px (smallest) → 24px (≥sm) →
 * 40px (≥xl). Every page section should place its content inside a
 * Container (or a Container variant below) so the gutter stays uniform
 * across the whole site. See docs/DESIGN-SYSTEM.md §Layout & spacing.
 */
export function Container({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mx-auto w-full max-w-[75rem] px-4 sm:px-6 xl:px-10 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * NarrowContainer — measure-limited wrapper for long-form text (about,
 * quality narratives). Constrains line length to ~65ch for comfortable
 * reading; centred inside a Container when nested.
 */
export function NarrowContainer({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mx-auto w-full max-w-[42rem] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
