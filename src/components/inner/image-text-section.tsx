import Image from "next/image";
import type { ReactNode } from "react";
import { ContentSection } from "./content-section";

type SectionImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

/**
 * ImageTextSection — the workhorse two-column section for interior pages:
 * a figure on one side, a text block on the other.
 *
 * `imagePosition` chooses which side the figure sits on (default: right);
 * columns stack on mobile with the figure first. The text block is
 * supplied as children so each page keeps its own copy and inline links.
 */
export function ImageTextSection({
  image,
  imagePosition = "right",
  tone,
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  image: SectionImage;
  imagePosition?: "left" | "right";
  tone?: "light" | "raised";
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}) {
  const figure = (
    <figure className="self-start">
      <div className="overflow-hidden rounded-card ring-1 ring-line">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="block h-auto w-full"
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-3 text-xs text-ink-500">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );

  return (
    <ContentSection
      tone={tone}
      id={id}
      eyebrow={eyebrow}
      title={title}
      description={description}
    >
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        {imagePosition === "left" ? (
          <>
            {figure}
            <div>{children}</div>
          </>
        ) : (
          <>
            <div>{children}</div>
            {figure}
          </>
        )}
      </div>
    </ContentSection>
  );
}
