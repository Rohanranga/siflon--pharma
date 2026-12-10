import Image from "next/image";
import type { Metadata } from "next";
import { contact } from "@/data/company";
import { productCategories } from "@/data/products";
import { Button } from "@/components/ui";
import { ContentSection, InnerPageHero, PageCTA } from "@/components/inner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Siflon Pharma product catalogue: oral liquids, dry powders, feed supplements, tablets / bolus and injectables for farm animals such as sheep, goat, cattle and swine.",
};

/**
 * /products — the catalogue. A distinct, image-anchored layout built around
 * the five source-verified families. Product names are shown exactly as
 * verified; no per-product specifications or descriptions are invented.
 * Each family links to an enquiry email prefilled with that family’s name.
 */
export default function ProductsPage() {
  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="Products"
        title="Product catalogue"
        description="Five verified product families for farm animals such as sheep, goat, cattle and swine."
      />

      <ContentSection
        tone="light"
        eyebrow="The families"
        title="Browse by family"
        description="Each family lists the products currently shown in the source catalogue. Use a family’s enquiry link to ask about availability."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {productCategories.map((category) => (
            <article
              key={category.name}
              className="flex flex-col overflow-hidden rounded-card bg-surface-raised ring-1 ring-line"
            >
              <div className="flex items-center gap-5 border-b border-line p-5">
                <Image
                  src={category.thumbnail.src}
                  alt={category.thumbnail.alt}
                  width={category.thumbnail.width}
                  height={category.thumbnail.height}
                  className="h-24 w-24 shrink-0 rounded-card object-cover ring-1 ring-line"
                />
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink-900">
                    {category.name}
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">
                    {category.products.length} products
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <ul
                  aria-label={`${category.name} products`}
                  className="flex flex-wrap gap-1.5"
                >
                  {category.products.map((name) => (
                    <li
                      key={name}
                      className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ink-600 ring-1 ring-line"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Button
                    href={`${contact.emailHref}?subject=${encodeURIComponent(
                      "Product enquiry — " + category.name,
                    )}`}
                    variant="secondary"
                    size="sm"
                  >
                    Enquire about {category.name}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        tone="raised"
        title="A note on imagery"
      >
        <p className="max-w-3xl text-base leading-7 text-ink-700">
          The images shown are the source-verified thumbnails for each family.
          Imagery and details for individual products will be added here once
          they have been confirmed with the company. For anything not listed
          above, write to{" "}
          <a
            href={contact.emailHref}
            className="font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 hover:text-navy-900"
          >
            {contact.email}
          </a>{" "}
          or visit the{" "}
          <a
            href="/enquire"
            className="font-medium text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 hover:text-navy-900"
          >
            enquire
          </a>{" "}
          page.
        </p>
      </ContentSection>

      <PageCTA
        eyebrow="Enquire"
        title="Can&rsquo;t find what you need?"
        description="Contact us about a specific product or family."
        actions={[
          { label: "Enquire", href: "/enquire" },
          {
            label: "Email the team",
            href: `${contact.emailHref}?subject=${encodeURIComponent(
              "Product enquiry",
            )}`,
            variant: "secondary",
          },
        ]}
      />
    </>
  );
}
