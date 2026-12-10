import type { HTMLAttributes, ReactNode } from "react";

/**
 * SectionHeading — a heading group used to open content sections.
 *
 *   <SectionHeading
 *     eyebrow="Manufacturing"
 *     title="Precision at every scale"
 *     description="Short supporting line, one or two sentences."
 *   />
 *
 * Structure:
 *   [eyebrow]  — uppercase tracking label, sky-600 (light) / sky-300 (dark).
 *   [title]    — h2 at text-h2.
 *   [description] — text-ink-500, max-w-2xl.
 *
 * `as` lets the same visual component render h1 (page hero) or h2/h3
 * without changing semantics.
 */
type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "title">;

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  align = "left",
  onDark = false,
  className = "",
  ...props
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const titleClass = Tag === "h1" ? "text-h1" : "text-h2";
  const eyebrowColor = onDark ? "text-sky-300" : "text-sky-600";
  const descColor = onDark ? "text-ink-300" : "text-ink-500";
  const titleColor = onDark ? "text-white" : "text-ink-900";

  return (
    <div
      className={`mb-10 max-w-3xl ${alignClass} ${className}`.trim()}
      {...props}
    >
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.15em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag className={`font-display font-bold ${titleClass} ${titleClass} ${titleColor}`.trim()}>
        {title}
      </Tag>
      {description ? (
        <p className={`mt-4 text-base ${descColor}`}>{description}</p>
      ) : null}
    </div>
  );
}

/**
 * PageTitle — single-purpose h1 for non-hero pages (breadcrumb style).
 * Small eyebrow + h1 + optional one-line lede. Used at the top of
 * interior pages so every page has exactly one h1.
 */
type PageTitleProps = {
  title: string;
  lede?: ReactNode;
  eyebrow?: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "title">;

export function PageTitle({ title, lede, eyebrow, ...props }: PageTitleProps) {
  return (
    <div className="border-b border-line pb-6" {...props}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-sky-600">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display text-h1 font-bold text-ink-900">
        {title}
      </h1>
      {lede ? (
        <p className="mt-3 max-w-2xl text-base text-ink-500">{lede}</p>
      ) : null}
    </div>
  );
}
