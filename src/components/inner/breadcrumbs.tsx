import Link from "next/link";

export type Crumb = { label: string; href?: string };

/**
 * Breadcrumbs — the site's one breadcrumb pattern.
 *
 * Renders <nav aria-label="Breadcrumb"> with an ordered list starting at
 * Home (/). The last item is the current page (no href) and carries
 * aria-current="page". `tone` picks link/label colours:
 *   dark   — for placement inside navy hero bands (sky-300 links).
 *   light  — for placement on white/surface sections (navy-700 links).
 */
export function Breadcrumbs({
  items,
  tone = "dark",
  className = "",
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const linkClass =
    tone === "dark"
      ? "font-medium text-sky-300 transition-colors duration-150 hover:text-white"
      : "font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";
  const labelClass = tone === "dark" ? "text-ink-300" : "text-ink-500";
  const separatorClass =
    tone === "dark" ? "text-ink-500" : "text-ink-400";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {all.map((crumb, index) => {
          const isCurrent = index === all.length - 1 && !crumb.href;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {crumb.href && !isCurrent ? (
                <Link href={crumb.href} className={linkClass}>
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? "font-semibold text-ink-100" : labelClass}>
                  {crumb.label}
                </span>
              )}
              {index < all.length - 1 ? (
                <span aria-hidden="true" className={separatorClass}>
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
