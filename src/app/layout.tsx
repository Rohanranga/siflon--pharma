import type { Metadata } from "next";
import { Inter, Sora, IBM_Plex_Mono } from "next/font/google";
import { Footer, HeaderNav } from "@/components/home";
import "./globals.css";

/* ---------------------------------------------------------------------------
   Typography is loaded through next/font/google so the font files are
   self-hosted at build time (no runtime Google Fonts request, no extra
   CSP domain, no layout shift from missing fonts). Each family is exposed
   as a CSS variable on <body>; globals.css maps them into Tailwind's
   `font-sans` / `font-display` / `font-mono` utilities via @theme inline.

   Roles (see docs/DESIGN-SYSTEM.md §Typography):
     Inter        → sans body + UI. Neutral, highly legible, pharmaceutical.
     Sora         → display headings. Geometric, modern, scientific.
     IBM Plex Mono→ data/monospace accents (batch numbers, figures).
   --------------------------------------------------------------------------- */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Siflon Pharma",
    template: "%s | Siflon Pharma",
  },
  description:
    "Siflon Drugs & Pharmaceuticals Pvt Ltd — manufacturer of veterinary formulations and APIs. Subsidiary of Siflon Group.",
  metadataBase: new URL("https://siflonpharma.com"),
  openGraph: {
    type: "website",
    siteName: "Siflon Pharma",
    locale: "en_IN",
  },
};

/**
 * Root layout — shared chrome for every route.
 *
 * The skip link, header navigation and footer live here (not on the
 * homepage) so navigation works identically from all eight pages. A
 * min-h-screen flex column keeps the footer pinned to the bottom edge on
 * short pages while longer pages scroll naturally.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sora.variable} ${plexMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <a
          href="#main"
          className="sr-only-focusable z-[60] bg-navy-700 px-4 py-2 text-sm font-semibold text-white"
        >
          Skip to content
        </a>
        <HeaderNav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
