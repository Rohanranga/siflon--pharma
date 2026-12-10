import { Button, Section, SectionHeading } from "@/components/ui";
import { contact } from "@/data/company";

/**
 * Enquiry CTA.
 *
 * Only verified, working routes are offered: the published phone numbers
 * (tel:) and the company email (mailto:). No form is rendered because no
 * backend is implemented — the Phase 2 directive forbids pretending a form
 * submits successfully.
 */
export function EnquiryCTA() {
  return (
    <Section tone="dark" id="enquiry">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            onDark
            eyebrow="Contact"
            title="Enquiries from prospective customers and partners"
            description="For product enquiries, distribution or franchisee-outlet partnership, or general business questions, reach the company directly on the verified contact routes below."
          />
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="inverse" size="lg" href={contact.emailHref} onDark>
              {contact.email}
            </Button>
            <Button variant="secondary" size="lg" href={contact.phoneHref} onDark>
              {contact.phoneLinks[0].display}
            </Button>
          </div>
        </div>

        <dl className="grid gap-8 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              Phone
            </dt>
            <dd className="mt-2 space-y-1">
              {contact.phoneLinks.map((link) => (
                <p key={link.display} className="text-base text-ink-100">
                  {link.display}
                </p>
              ))}
              <p className="text-base text-ink-100">{contact.mobileDisplay}</p>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              Email
            </dt>
            <dd className="mt-2">
              <p className="text-base text-ink-100">{contact.email}</p>
              <p className="mt-2 text-sm text-ink-300">
                Careers: {contact.careersEmail}
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
