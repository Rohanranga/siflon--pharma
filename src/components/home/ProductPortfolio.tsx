import Link from "next/link";
import Image from "next/image";
import { Button, Section, SectionHeading } from "@/components/ui";
import { contact } from "@/data/company";
import { productCategories } from "@/data/products";

/**
 * Product portfolio — homepage preview.
 *
 * Five verified categories with brand names only — no compositions, doses or
 * claim copy (Phase 2 content safeguard). Each tile previews the first five
 * product names and links out to the full catalogue on /products; the
 * per-tile mailto remains as the direct-enquiry path. No dead product links.
 */
export function ProductPortfolio() {
  return (
    <Section tone="light" id="products">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          align="left"
          eyebrow="Product portfolio"
          title="Five verified product categories"
          description="Brand names from the source catalogue, grouped by format. The full catalogue is on the products page; enquiries about any category are also answered directly."
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {productCategories.map((category) => (
          <article
            key={category.name}
            className="flex flex-col rounded-card bg-surface-raised ring-1 ring-line"
          >
            <div className="flex items-start gap-5 p-5">
              <div className="w-24 shrink-0 self-center">
                <Image
                  src={category.thumbnail.src}
                  alt={category.thumbnail.alt}
                  width={category.thumbnail.width}
                  height={category.thumbnail.height}
                  className="h-auto w-full rounded-brand ring-1 ring-line"
                />
                <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-wide text-ink-500">
                  {category.thumbnail.label}
                </p>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold text-ink-900">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-sky-600">
                  {category.products.length} products
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-600">
                  {category.products.slice(0, 5).join(" · ")}
                  {category.products.length > 5 ? " · …" : ""}
                </p>
              </div>
            </div>
            <div className="mt-auto border-t border-line p-5">
              <p className="text-xs text-ink-500">
                The full catalogue for this category is on the{" "}
                <Link
                  href="/products"
                  className="text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900"
                >
                  products page
                </Link>
                . For details, contact us directly:
              </p>
              <div className="mt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  href={`${contact.emailHref}?subject=${encodeURIComponent(
                    `Enquiry — ${category.name}`
                  )}`}
                >
                  Enquire about {category.name}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
