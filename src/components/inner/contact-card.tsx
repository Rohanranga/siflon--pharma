import type { ReactNode } from "react";

/**
 * ContactCard — one contact route (phone, email, office…) in a bordered
 * card. `children` holds the contact value(s); pages compose links
 * themselves so each verified number keeps its own tel:/mailto: target.
 */
export function ContactCard({
  label,
  note,
  onDark = false,
  children,
}: {
  label: string;
  note?: ReactNode;
  onDark?: boolean;
  children: ReactNode;
}) {
  const cardClass = onDark
    ? "bg-navy-800 ring-white/10"
    : "bg-surface-raised ring-line";
  const labelClass = onDark ? "text-sky-300" : "text-ink-500";
  const noteClass = onDark ? "text-ink-400" : "text-ink-500";

  return (
    <article className={`rounded-card p-5 ring-1 ${cardClass}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.15em] ${labelClass}`}
      >
        {label}
      </p>
      <div className="mt-2">{children}</div>
      {note ? <div className={`mt-3 text-xs leading-5 ${noteClass}`}>{note}</div> : null}
    </article>
  );
}
