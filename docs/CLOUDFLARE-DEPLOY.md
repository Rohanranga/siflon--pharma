# Cloudflare Deploy Reference — Siflon Pharma (OpenNext + Wrangler)

Status: repo deploy-ready. All build + security checks pass locally. The one
remaining step is **Cloudflare Pages project settings** (owner-side, done in
the dashboard, not in code).

Last verified: 2026-12-10 — `pnpm build` exit 0, workerd preview on :8790
returned HTTP 200 on all 8 routes with every security header verified
(CSP nonce round-trip match, zero `unsafe-inline` in `script-src`), tsc 0,
lint 0.

## 1. Pages project settings (Settings → Builds and deployments)

| Setting | Value | Why |
|---|---|---|
| Build command | `pnpm build` | Runs `next build --no-lint` + `opennextjs-cloudflare build --skipNextBuild` → produces `.open-next/` (worker bundle + assets). |
| User deploy command | `npx wrangler deploy` | Wrangler detects the OpenNext project and runs `opennextjs-cloudflare deploy`, uploading the worker to Cloudflare. |
| Build output directory | *(leave default `dist`)* | Wrangler deploys the worker directly; Pages output directory is not the artifact. Only matters if a 404 page is expected — harmless either way. |

Pages already detects `pnpm@11.22.0` + `nodejs@24` from the project
(`package.json` → `packageManager` + `engines`); no framework preset changes
needed.

**Pages caches build output between runs.** If a `.open-next` build fails or
stalls in cache, force a clean build via **Builds → Trigger build → "Retry"**
after clearing the build cache (Settings → Builds → "Clear cached build
environment"), or just re-save the build command to invalidate it.

## 2. Auth: `CF_API_TOKEN` must be present

`npx wrangler deploy` authenticates via the `CF_API_TOKEN` env var. On
Cloudflare Pages this is injected automatically **only when the Pages project
is connected to your Cloudflare account** (Dashboard → Workers & Pages → your
account → "Connect to Cloudflare", or on project create).

- Symptom if missing: wrangler aborts with a credentials/`CF_API_TOKEN`
  error instead of the OpenNext error below.
- Fix: connect the project to the Cloudflare account in the dashboard. No
  token to paste — connection supplies it.

## 3. Known failure mode (observed 2026-12-10, 17:02 UTC)

Log signature:

```
Installing project dependencies: pnpm install --frozen-lockfile
...
Executing user deploy command: npx wrangler deploy
ERROR Could not find compiled Open Next config, did you run the build command?
```

Root cause: **the build command was empty in the Pages project**, so
`pnpm build` never ran and `.open-next/` did not exist when
`wrangler deploy` executed.

Fix: set the build command to `pnpm build` (section 1) and re-trigger a
build. Nothing to change in this repo for this error — the code already
produces the correct `.open-next/` artifact locally.

## 4. Pre-go-live items still open (content, not build)

1. **`NEXT_PUBLIC_SITE_URL`** — currently unset; site URLs in
   metadata/OG tags fall back to the dev origin. Set the production domain
   in Pages env vars (`NEXT_PUBLIC_SITE_URL=https://<domain>`), which the
   build reads at `next build` time (NEXT_-prefixed vars are inlined), then
   rebuild.
2. **CSP `script-src`/`style-src` domains** — currently strict `'self'`
   (correct while assets are same-origin on Cloudflare). If the production
   domain differs from what the CSP middleware was last tested under, or if
   any third-party script/style host is added, extend the domains in
   `src/middleware.ts` accordingly.
3. **HSTS** — intentionally not sent by the worker; enable it at the
   Cloudflare zone/edge level when the custom domain is attached.

## 5. Rollback

Deployed workers keep their previous version; roll back from
Dashboard → Workers & Pages → `siflon--pharma` → Versions.
