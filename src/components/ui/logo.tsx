import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * Logo — renders the verified Siflon wordmark (public/images/logo/).
 *
 * Two assets are shipped, byte-identical copies of the logo files from the
 * crawled source (the source folder itself is unmodified):
 *   /images/logo/logo.png         full wordmark + subtitle, transparent, 176×27
 *   /images/logo/logo-compact.png compact mark, transparent, 174×80
 *
 * Intrinsic dimensions were measured from the PNG IHDR blocks and verified
 * visually; the artwork is never stretched, cropped or regenerated.
 *
 * `variant` selects which file to use; `onDark` swaps in a white treatment
 * for use on navy/ink surfaces via a CSS filter (no second asset is
 * maintained, so there is a single source of truth for the mark).
 *
 * Sizing: the wrapper span takes a width utility class (e.g.
 * `w-[135px] lg:w-[165px]`); the image fills it with `object-contain` and a
 * fluid height, preserving the artwork's aspect ratio. A caller that passes
 * no width class gets a sensible default (165px) so the logo is never
 * oversized.
 *
 * Pass `decorative` where the brand name is already available in adjacent
 * text to drop the alt attribute.
 */
type LogoProps = {
  /** Full wordmark (default) or compact mark. */
  variant?: "full" | "compact";
  /**
   * Classes for the wrapper. Include a width utility (e.g.
   * `w-[135px] lg:w-[165px]`); when omitted, `w-[165px]` is used.
   */
  className?: string;
  /** Render the white treatment (for dark surfaces). */
  onDark?: boolean;
  /** Mark the image decorative (alt=""). Default: accessible alt text. */
  decorative?: boolean;
};

const INTRINSIC = {
  full: { width: 176, height: 27 },
  compact: { width: 174, height: 80 },
} as const;

export function Logo({
  variant = "full",
  className = "",
  onDark = false,
  decorative = false,
}: LogoProps) {
  const src =
    variant === "full" ? "/images/logo/logo.png" : "/images/logo/logo-compact.png";
  const alt = decorative ? "" : "Siflon Drugs & Pharmaceuticals Pvt Ltd";
  const { width, height } = INTRINSIC[variant];

  const wrapperClass = className || "w-[165px]";
  const imgStyle: CSSProperties = {
    objectFit: "contain",
    ...(onDark ? { filter: "brightness(0) invert(1)" } : {}),
  };

  return (
    <span className={`relative inline-block ${wrapperClass}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full object-contain"
        style={imgStyle}
      />
    </span>
  );
}
