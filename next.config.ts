import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Cloudflare / OpenNext: emit a standalone build. OpenNext wraps the
  // standalone server in a Workers bundle; `outputFileTracingRoot` makes
  // file-tracing work from the repo root.
  output: "standalone",
  outputFileTracingRoot: path.join(process.cwd()),

  // The Cloudflare IMAGES binding is plan-gated. Serve images as plain
  // static `<img>` from `.open-next/assets` (public/) instead of
  // `/_next/image`, so no images depend on an optimizer that the
  // deployment plan may not have enabled.
  images: {
    unoptimized: true,
  },

  async headers() {
    // Content-Security-Policy is intentionally NOT set here: the per-request
    // nonce middleware issues a fresh CSP with a matching nonce on every
    // HTML render so Next's inline flight scripts stay allowed without
    // `'unsafe-inline'`. Everything else is static and safe on all routes.
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
