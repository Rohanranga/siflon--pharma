import type { Metadata } from "next";
import Link from "next/link";
import { contact, company } from "@/data/company";
import { Button } from "@/components/ui";
import {
  ContactCard,
  ContentSection,
  InnerPageHero,
} from "@/components/inner";

export const metadata: Metadata = {
  title: "Enquire",
  description: `Contact ${company.name}: verified phone and email channels for enquiries from prospective customers and partners.`,
};

const linkClasses =
  "font-medium font-mono text-base text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900";

/**
 * /enquire — verified contact channels.
 *
 * Deliberately no form: the project has no backend to receive one, so the
 * page exposes only the source-verified tel: and mailto: channels (plus the
 * registered office address). Each landline keeps its own tel: target.
 * Careers use the separate verified careers address. Nothing is invented.
 */
export default function EnquirePage() {
  return (
    <>
      <InnerPageHero
        crumbs={[{ label: "Enquire" }]}
        eyebrow="Enquire"
        title="Contact us"
        description="Enquiries from prospective customers and partners are welcome, by phone or email."
      />

      <ContentSection
        tone="light"
        id="contact-channels"
        title="Contact channels"
        description="Each number and address below is exactly as published by the company."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard
            label="Phone"
            note="Two published landlines. The second is also listed as the fax in the source."
          >
            <div className="space-y-3">
              {contact.phoneLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`block ${linkClasses}`}
                >
                  {link.display}
                </a>
              ))}
            </div>
          </ContactCard>

          <ContactCard label="Mobile">
            <a href={contact.mobileHref} className={`block ${linkClasses}`}>
              {contact.mobileDisplay}
            </a>
          </ContactCard>

          <ContactCard label="Email">
            <a href={contact.emailHref} className={`block ${linkClasses}`}>
              {contact.email}
            </a>
          </ContactCard>

          <ContactCard label="Careers">
            <a
              href={`mailto:${contact.careersEmail}`}
              className={`block ${linkClasses}`}
            >
              {contact.careersEmail}
            </a>
          </ContactCard>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={contact.phoneHref}>Call us</Button>
          <Button variant="secondary" href={contact.emailHref}>
            Email us
          </Button>
        </div>
      </ContentSection>

      <ContentSection
        tone="raised"
        title="Registered office"
      >
        <div className="max-w-3xl">
          <address className="space-y-1 text-base leading-7 text-ink-700 not-italic">
            {contact.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>

          <div className="mt-6 rounded-card bg-surface-raised p-5 ring-1 ring-line">
            <p className="text-sm leading-6 text-ink-600">
              There is no online enquiry form — enquiries are answered by
              phone and email. For product availability, browse the{" "}
              <Link
                href="/products"
                className="text-navy-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-navy-900"
              >
                products page
              </Link>{" "}
              first.
            </p>
          </div>
        </div>
      </ContentSection>
    </>
  );
}
