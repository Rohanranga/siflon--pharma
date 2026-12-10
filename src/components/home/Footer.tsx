import Link from "next/link";
import { Container, Logo } from "@/components/ui";
import { company, contact } from "@/data/company";

const footerNav = [
  { label: "About", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "Facilities", href: "/facilities" },
  { label: "Presence", href: "/presence" },
  { label: "Enquire", href: "/enquire" },
] as const;

/**
 * Site footer — shared chrome, rendered from the root layout so it appears on
 * every route.
 *
 * Company identity (legal name + group), verified contact details and route
 * navigation only. No social links are rendered because the source provides
 * no verified social URLs — inventing them is out of scope.
 */
export function Footer() {
  return (
    <footer className="bg-navy-950 text-ink-100 on-surface-dark">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex"
              aria-label={`${company.name} — home`}
            >
              <Logo variant="full" onDark className="w-[165px]" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink-300">
              {company.name} — {company.group}. Veterinary formulations for
              farm animals, manufactured at {company.facility}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-200 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
              Contact
            </h2>
            <address className="mt-4 space-y-1 text-sm not-italic leading-6 text-ink-300">
              {contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <a
                  href={contact.phoneHref}
                  className="text-sky-300 hover:text-sky-200"
                >
                  {contact.phoneLinks[0].display}
                </a>
                <span className="text-ink-300"> / {contact.mobileDisplay}</span>
              </p>
              <p>
                <a
                  href={contact.emailHref}
                  className="text-sky-300 hover:text-sky-200"
                >
                  {contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-navy-800 py-6 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>
            Registered office: {contact.address[0]}, {contact.address[2]}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
