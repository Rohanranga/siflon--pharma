import Link from "next/link";
import type { ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui";
import { ContentSection } from "./content-section";

export type CtaAction = {
  label: string;
  href: string;
  /** First action defaults to `inverse`; later ones to `secondary`. */
  variant?: Extract<ButtonVariant, "inverse" | "secondary">;
  size?: ButtonSize;
};

export type CtaLink = { label: string; href: string };

/**
 * PageCTA — the closing navy band for interior pages: centred heading,
 * up to two buttons and an optional inline "Continue to:" link row.
 *
 * Links must be verified routes or tel:/mailto: targets only; the band
 * is deliberately static — no animation, no invented destinations.
 */
export function PageCTA({
  id,
  eyebrow,
  title,
  description,
  actions,
  links,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions: CtaAction[];
  links?: CtaLink[];
}) {
  return (
    <ContentSection
      tone="dark"
      id={id}
      eyebrow={eyebrow}
      title={title}
      description={description}
      align="center"
    >
      <div className="flex flex-wrap items-center justify-center gap-4">
        {actions.map((action, index) => (
          <Button
            key={action.href}
            variant={action.variant ?? (index === 0 ? "inverse" : "secondary")}
            size={action.size ?? "lg"}
            onDark
            href={action.href}
          >
            {action.label}
          </Button>
        ))}
      </div>
      {links && links.length > 0 ? (
        <p className="mt-6 text-sm text-ink-300">
          <span className="font-semibold text-ink-100">Continue to: </span>
          {links.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " · " : null}
              <Link
                href={link.href}
                className="font-medium text-sky-300 transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </ContentSection>
  );
}
