import Image from "next/image";
import type { ReactNode } from "react";
import { Container, SectionHeading } from "@/components/ui";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * InnerPageHero — the navy hero band shared by interior pages.
 *
 * Breadcrumbs + eyebrow + h1 (display) + optional description, with an
 * optional image on the right (2-col at lg) and optional call-to-action
 * buttons below the heading. Every page keeps exactly one h1: this band
 * supplies it, so hero pages must not also render a PageTitle.
 */
export function InnerPageHero({
  crumbs,
  eyebrow,
  title,
  description,
  image,
  actions,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  description?: ReactNode;
  image?: HeroImage;
  actions?: ReactNode;
}) {
  return (
    <section className="bg-navy-900 on-surface-dark text-ink-100">
      <Container className="py-10 lg:py-14">
        <Breadcrumbs items={crumbs} tone="dark" className="mb-8" />
        <div
          className={
            image
              ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
              : undefined
          }
        >
          <div>
            <SectionHeading
              as="h1"
              onDark
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {actions ? (
              <div className="mt-2 flex flex-wrap items-center gap-4">
                {actions}
              </div>
            ) : null}
          </div>
          {image ? (
            <figure className="self-start">
              <div className="overflow-hidden rounded-card ring-1 ring-white/15">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="block h-auto w-full"
                />
              </div>
            </figure>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
