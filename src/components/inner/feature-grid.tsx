import type { ReactNode } from "react";
import { ContentSection } from "./content-section";

export type FeatureItem = {
  /** Card heading (or small label above a big figure). */
  title: string;
  /** Large mono figure (e.g. "3000" or "≈38"). When present the card renders figure-style. */
  value?: string;
  /** Small unit after the figure ("KL", "Tonnes"). */
  unit?: string;
  /** One small line under the figure (e.g. "per annum"). */
  note?: string;
  /** Regular text block under the title. */
  body?: ReactNode;
  /** Extra small muted text at the bottom of the card. */
  footnote?: ReactNode;
};

/**
 * FeatureGrid — a responsive card grid for structured facts: operating
 * areas, capacities, state coverage…
 *
 * Two item styles:
 *   figure-style — `value` (+ `unit` / `note`) renders a large mono figure
 *   text-style   — `title` + `body` renders a standard card
 *
 * Cards adapt to the section tone: light sections get tinted cards,
 * raised sections get white cards, dark sections get navy cards.
 */
export function FeatureGrid({
  items,
  columns = 3,
  tone = "light",
  id,
  eyebrow,
  title,
  description,
}: {
  items: FeatureItem[];
  columns?: 2 | 3;
  tone?: "light" | "raised" | "dark";
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
}) {
  const cardClass =
    tone === "dark"
      ? "bg-navy-800 ring-white/10"
      : tone === "raised"
        ? "bg-white ring-line"
        : "bg-surface ring-line";
  const valueColor = tone === "dark" ? "text-white" : "text-navy-700";
  const labelColor =
    tone === "dark" ? "text-ink-300" : "text-ink-600";
  const bodyColor =
    tone === "dark" ? "text-ink-200" : "text-ink-600";
  const footnoteColor =
    tone === "dark" ? "text-ink-400" : "text-ink-500";

  return (
    <ContentSection
      tone={tone}
      id={id}
      eyebrow={eyebrow}
      title={title}
      description={description}
    >
      <div className={`grid gap-6 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {items.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className={`rounded-card p-5 ring-1 ${cardClass}`}
          >
            {item.value ? (
              <div>
                <p className={`text-sm font-semibold ${labelColor}`}>
                  {item.title}
                </p>
                <p
                  className={`mt-2 font-mono text-4xl font-medium ${valueColor}`}
                >
                  {item.value}
                  {item.unit ? (
                    <span className="ml-1 font-sans text-base font-semibold text-ink-500">
                      {item.unit}
                    </span>
                  ) : null}
                </p>
                {item.note ? (
                  <p className={`mt-1 text-sm ${labelColor}`}>{item.note}</p>
                ) : null}
              </div>
            ) : (
              <h3
                className={`font-display text-lg font-semibold ${tone === "dark" ? "text-white" : "text-ink-900"}`}
              >
                {item.title}
              </h3>
            )}
            {item.body ? (
              <div className={`mt-3 text-sm leading-6 ${bodyColor}`}>
                {item.body}
              </div>
            ) : null}
            {item.footnote ? (
              <p className={`mt-3 text-xs leading-5 ${footnoteColor}`}>
                {item.footnote}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
