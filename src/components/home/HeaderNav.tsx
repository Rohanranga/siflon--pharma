"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, Container, Logo } from "@/components/ui";
import { company } from "@/data/company";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "Facilities", href: "/facilities" },
  { label: "Presence", href: "/presence" },
] as const;

/**
 * Site header + navigation. Shared chrome — rendered from the root layout
 * so the navigation works on every route.
 *
 * - Sticky bar with the verified logo, real Next.js route links (logo → /,
 *   each item → its dedicated route) and a prominent enquiry action pointing
 *   at the /enquire page.
 * - Active-page indicator: the current route's nav item is visually marked
 *   and carries aria-current="page".
 * - Accessible mobile disclosure: native <button> with aria-expanded /
 *   aria-controls, keyboard-operable, 44px minimum target; the panel closes
 *   on navigation. No decorative animation.
 *
 * Header row: ~86px tall on desktop (within the 82–90px target), 64px on
 * mobile; the logo and controls are vertically centered.
 */
export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const linkClasses = (href: string) =>
    `text-sm font-semibold transition-colors duration-150 ${
      pathname === href
        ? "text-navy-700 underline decoration-2 underline-offset-[6px]"
        : "text-ink-700 hover:text-navy-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface-raised">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6 lg:h-[86px]">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center"
            aria-label={`${company.name} — home`}
          >
            <Logo variant="full" className="w-[135px] lg:w-[165px]" />
          </Link>

          {/* Desktop / tablet navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={linkClasses(link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              href="/enquire"
              aria-current={pathname === "/enquire" ? "page" : undefined}
              className="hidden md:inline-flex"
            >
              Enquire
            </Button>

            {/* Mobile disclosure */}
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-brand text-ink-800 transition-colors duration-150 hover:bg-navy-50 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">
                {open ? "Close navigation" : "Open navigation"}
              </span>
              {/* Two-bar indicator: static, no rotation animation */}
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                <span className="absolute left-0 top-0 block h-0.5 w-full bg-ink-800" />
                <span
                  className={`absolute left-0 block h-0.5 w-full bg-ink-800 transition-colors duration-150 ${
                    open ? "top-3" : "top-[7px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {open && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile"
            className="border-t border-line pb-4 pt-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`block px-2 py-3 text-base font-semibold transition-colors duration-150 ${
                      pathname === link.href
                        ? "text-navy-700"
                        : "text-ink-800 hover:bg-navy-50 hover:text-navy-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  href="/enquire"
                  onClick={close}
                  className="w-full"
                >
                  Enquire
                </Button>
              </li>
            </ul>
          </nav>
        )}
      </Container>
    </header>
  );
}
