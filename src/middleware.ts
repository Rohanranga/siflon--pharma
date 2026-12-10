import { NextResponse, type NextRequest } from "next/server";

/**
 * Per-request Content-Security-Policy nonce.
 *
 * Next.js 15 extracts the first `nonce` source from the incoming request's
 * `content-security-policy` header and stamps it onto the inline
 * flight/bootstrap scripts it renders into every HTML page (see
 * `getScriptNonceFromHeader` in `next/dist/server/app-render`). The nonce
 * therefore has to travel on the *request* — so we set it on both:
 *
 *   1. the outgoing request headers (so Next stamps `nonce="<…>"` on its
 *      inline scripts), and
 *   2. the response `Content-Security-Policy` header (so the browser
 *      enforces the same policy it just stamped).
 *
 * `script-src` intentionally has no `'unsafe-inline'` — the nonce is the
 * only mechanism that permits the inline scripts Next.js itself emits.
 *
 * This project ships zero external resources (no Google Fonts, no third
 * party scripts, all images self-hosted in `public/`), so the policy below
 * is strict to `'self'` with no remote origins.
 */

/** Sentinel substituted with the per-request nonce before the policy is emitted. */
const CSP_NONCE_PLACEHOLDER = "__CSP_NONCE__";

const CSP_DIRECTIVES: readonly string[] = [
  "default-src 'self'",
  `script-src 'self' 'nonce-${CSP_NONCE_PLACEHOLDER}'`,
  // Inline style attributes are not nonce-able, so `'unsafe-inline'` stays
  // for styles only (Next fills, Tailwind arbitrary-value style hooks).
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
];

/**
 * 256-bit CSP nonce, base64-encoded.
 *
 * Uses WebCrypto (`crypto.getRandomValues`) + `btoa`, which are available
 * in both the Node.js middleware runtime and the Cloudflare edge runtime
 * (OpenNext), so no Node-only `crypto`/`Buffer` imports are required.
 */
function randomNonce(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  // CSP nonce grammar: [A-Za-z0-9+/] with at most two trailing '=' — base64 fits.
  return btoa(String.fromCharCode(...bytes));
}

export function middleware(request: NextRequest) {
  const nonce = randomNonce();
  const csp = CSP_DIRECTIVES.map((d) => d.replace(CSP_NONCE_PLACEHOLDER, nonce)).join("; ");

  // Stamp the nonce onto the request so Next renders inline scripts with it.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("content-security-policy", csp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  // Enforce the same policy in the browser.
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

// Skip static asset files and public/ files — no HTML is rendered for those,
// so there is no nonce to stamp.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
