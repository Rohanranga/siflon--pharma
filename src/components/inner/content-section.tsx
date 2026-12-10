import type { ReactNode } from "react";
import { Section, SectionHeading, type SectionTone } from "@/components/ui";

/**
 * ContentSection — a standard content section: optional heading group
 * (eyebrow + title + description) followed by the section's content.
 *
 * Wraps <Section> so the vertical rhythm (4rem / 6rem) and the tone
 * surface stay consistent across interior pages.
 */
export function ContentSection({
  tone = "light",
  id,
  eyebrow,
  title,
  description,
  align = "left",
  bare = false,
  children,
}: {
  tone?: SectionTone;
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  bare?: boolean;
  children: ReactNode;
}) {
  return (
    <Section tone={tone} id={id} bare={bare}>
      {title ? (
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align={align}
          onDark={tone === "dark"}
        />
      ) : null}
      {children}
    </Section>
  );
}
