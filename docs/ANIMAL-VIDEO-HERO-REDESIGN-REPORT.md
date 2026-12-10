# Siflon Pharma — Cinematic Animal-Healthcare Hero Redesign Report

**Date:** 2026-12-10
**Scope:** Homepage hero only (`/`), in `silflon-pharma-website new/`. No other page, component, data file or config was modified.
**Directive status:** Complete. **STOPPED** per directive — awaiting owner approval. No deploy, no commit, no push, no Cloudflare changes, no server-process management.

---

## 1. Skill inspected

Project skill inspected: **`landing-page-design`** (`SKILL.md`). Rules carried into this implementation:

| Skill rule | Applied |
|---|---|
| One permitted gradient: hero heading **text** `#FFFFFF → #9B9B9B` | Applied to `h1` (`bg-clip-text`), unchanged from prior hero. |
| Hero text measure 680px | `max-w-[42.5rem]` on the text block. |
| Motion: transform/opacity only, `cubic-bezier(0.22,1,0.36,1)` | `.hero-rise` (32px rise, 700ms) kept in `globals.css`, untouched. |
| Respect `prefers-reduced-motion` | Global CSS kill in `globals.css` **plus** a component-level rule: reduced-motion users get a static poster, no autoplay, no crossfade. |
| Content realism | All copy pulled from `src/data/company.ts` (source-verified); nothing invented. |
| No unnecessary JS / animation libraries | No library added. The only new JS is the native `<video>` element plus a few lines of React state (see §8 deviation note). |

**Prior report reviewed:** `docs/HOMEPAGE-HERO-REDESIGN-REPORT.md` (2026-12-10 hero redesign, image-based). This report is the follow-up replacing the `quality2.jpg` facility figure with the cinematic video background.

**Documented deviations from the skill:**

1. **Background gradient in the hero.** The skill bans background gradients; the hero directive explicitly permits "dark navy overlay, carefully controlled gradients" for text legibility over video. A flat `navy-950/45` wash plus a bottom-anchored linear scrim are used (see §5). This is a user-directed override, confined to this hero.
2. **Client component.** The skill favours server components wherever possible. Autoplay gating, crossfade state, `matchMedia` reduced-motion/mobile detection and playback-error fallback are genuinely client-bound, so a leaf client component `HeroBackground` was introduced. `Hero.tsx` remains a **server** component and only passes the static clip list down — the client surface is minimal (no animation library, no extra dependencies).

---

## 2. Previous image removed

- `src/components/home/Hero.tsx`: the `<figure>` containing the `quality2.jpg` `next/image` and its facility caption is **deleted**, along with the now-unused `Image` import. No reserved image spacing remains.
- The hero is now `Section tone="dark" id="top" bare` with `relative isolate overflow-hidden`; the video layer sits at `z-0`, the content at `z-10`.
- **Asset preserved:** `public/images/hero/quality2.jpg` was **not** deleted (51,661 bytes still on disk, 2026-12-05 timestamp) — other pages may reference it. Grep of `src/` confirms zero remaining `quality2` references.
- The subheading was corrected per directive: "from **its** facility at ALEAP Industrial Estate, Hyderabad" (was "our facility").

---

## 3. Footage selected + source/licensing

Two short, calm grazing scenes — one cattle, one sheep — stored **locally** in `public/video/` (never hotlinked). All are standard farm footage: calm, healthy, undistressed animals; no graphic or procedure content; no AI-generated animals; no implication that this is Siflon's own facility (the hero presents it as illustrative animal-health footage behind clearly Siflon text; caption-free).

| File | Size | Source |
|---|---|---|
| `public/video/cattle-grazing.mp4` | 4,573,805 B (≈4.4 MB) | Pexels clip **5912703** — "Video of Cows at the Farm" (0:54). SD tier `5912703-sd_640_360_24fps.mp4` from `https://videos.pexels.com/video-files/5912703/5912703-sd_640_360_24fps.mp4`. Page: https://www.pexels.com/video/video-of-cows-at-the-farm-5912703/ |
| `public/video/sheep-pasture.mp4` | 7,533,846 B (≈7.2 MB) | Pexels clip **20463982** — "beautiful-sheep-enjoying-lush-pasture". HD tier `20463982-hd_1280_720_50fps.mp4` from `https://videos.pexels.com/video-files/20463982/20463982-hd_1280_720_50fps.mp4`. Page: https://www.pexels.com/video/beautiful-sheep-enjoying-lush-pasture-20463982/ |
| `public/video/poster-cattle.jpg` | 149,426 B | Pexels still for 5912703 (`https://images.pexels.com/videos/5912703/pexels-photo-5912703.jpeg?auto=compress&w=1280`) |
| `public/video/poster-sheep.jpg` | 175,868 B | Pexels still for 20463982 (`https://images.pexels.com/videos/20463982/grazing-nature-sheep-sheep-grazing-20463982.jpeg?auto=compress&w=1280`) |

**Licensing:** Pexels video license — free for commercial use, no attribution required (attribution above is recorded as good practice). Files were downloaded once into the project and are served from `public/video/`; no runtime dependency on pexels.com. All four files magic-byte-verified as real media (MP4 `ftyp`/`mp42` boxes; JPEG `FFD8 FFE1`). Total hero media ≈ 12.2 MB.

---

## 4. Transition implementation

`HeroBackground.tsx` (client, leaf):

- **Two stacked `<video>` elements**, both absolutely positioned, `object-cover`, `inset-0`.
- **Single active clip:** playback is driven by one `active` index. The active clip gets `preload="auto"` + `autoPlay`; the inactive clip `preload="metadata"` + `paused`. So there is never two-clip steady-state playback — only the ~1s crossfade window overlaps.
- **Crossfade:** each clip has `transition-opacity duration-1000 ease-in-out`; the active one is `opacity-100`, others `opacity-0`. On `onEnded` of the active clip, `active` advances to `(i+1) % N` (skipping any clip in the `broken` set), and the 1s opacity transition carries the hand-off. No aggressive zoom; clips are `loop={false}` so the crossfade is the only repetition device.
- **Colour consistency:** a constant readability layer over the video (navy-950/45 wash + vertical navy scrim, §5) grades both scenes to the same dark navy tone, so the crossfade reads as one continuous cinematic band rather than two mismatched clips.
- **No flashing:** opacity-only 1s fade; no text animation on the video; the `.hero-rise` text animation is a one-time 32px rise.

---

## 5. Desktop + mobile behaviour

**Desktop (≥768px, motion allowed):** full-width cinematic video background behind the editorial text block (680px measure) and the integrated capacity rail. Video autoplays muted, crossfades cattle → sheep → … indefinitely.

**Readability layer (user-directed override of the skill's no-background-gradient rule, documented in §1):**
- `bg-navy-950/45` — flat 45% navy-950 wash over the whole frame: unifies the two scenes' colour grading and lifts white/sky text off bright footage.
- `linear-gradient(180deg, rgba(11,18,43,.55) 0%, rgba(11,18,43,.15) 38%, rgba(11,18,43,.55) 68%, rgba(11,18,43,.82) 100%)` — a carefully controlled vertical scrim that is darkest at the top (eyebrow/heading zone) and bottom (buttons + capacity rail zone), lighter in the mid-band so the footage stays visible.

**Mobile (<768px):** no video download at all. `useMedia("(min-width:768px)")` gates the video branch; mobile renders the static cattle poster via `next/image` (`fill`, `sizes="100vw"`, `object-cover object-center`) — an appropriately cropped still, zero MP4 bytes transferred. No horizontal overflow: the section is `overflow-hidden`, the layer is `inset-0 absolute` inside an `isolate` container; the header/nav sits above in its own layer and is never obscured.

**Breakpoints:** layout tested by source at the directive's set (1440 / 1280 / 768 / 390 / 360): the `sm` (640px) and `md` (768px) Tailwind boundaries are the only structural switches (3-column capacity grid at ≥640; video-vs-poster at ≥768). 390 and 360 both take the identical poster path. *Runtime rendering at all five widths was not verified — see §11.*

---

## 6. Fallback behaviour

All fallbacks are graceful stills — the hero never shows a broken-video or empty-frame state:

| Trigger | What renders |
|---|---|
| First paint before hydration | Static cattle poster (`next/image`) — SSR-safe default |
| Screen < 768px | Static cattle poster, no video bytes fetched |
| `prefers-reduced-motion: reduce` | Static poster; no autoplay, no crossfade; the global CSS kill in `globals.css` also collapses `.hero-rise` |
| Clip fails to load/decode (`onError`) | Clip marked in `broken` set; that clip's `poster` attribute stays on screen; the ended-skip logic routes around it; if *all* clips are broken the poster branch's still is the resting state |
| Muted autoplay rejected by the browser (rare, e.g. policy change) | `play()` promise reject caught → same broken-clip handling → poster shows |
| Empty `clips` array | Renders nothing (the `poster ? … : null` guard) — hero text on plain navy-900 section background |

---

## 7. Performance + accessibility checks

**Performance:**
- Muted autoplay: `muted` + `playsInline` + `autoPlay` (plus `playsInline` for iOS); only the active clip carries `preload="auto"`, the inactive one `preload="metadata"`.
- No simultaneous large downloads on mobile: the video elements are not rendered at all below 768px.
- No video on first paint: `useMounted` guard renders the poster until after hydration.
- No new dependencies, no animation library; the new client surface is one leaf component (~160 lines).
- Lazy by nature: posters are `next/image` (optimised, 148–176 KB each); videos are only fetched on desktop after mount.

**Accessibility:**
- `prefers-reduced-motion` honoured at two levels: global CSS kill (`globals.css`, pre-existing) + component-level static poster.
- Keyboard: nothing in the video layer is focusable or interactive (`pointer-events-none`, decorative `aria-hidden="true"`); the two real buttons remain standard, fully keyboard-operable `Link`-based `Button`s with the existing `onDark` sky-400 focus ring.
- No CLSC: the layer is absolutely positioned inside `overflow-hidden` + `isolate`; posters and videos share the exact same box, so switching between them shifts nothing.
- The hero text block and capacity rail carry all semantic meaning (`h1`, `p`, `a`); the background is decorative and hidden from AT.
- Contrast: text colours are unchanged from the approved hero (white heading gradient to #9B9B9B, `ink-300` subhead, `ink-400` labels on navy-900 base) — previously verified against the solid navy. **Over video, contrast is checked against the worst-case wash only (source-check); per-frame WCAG measurement was not done — see §11.**

---

## 8. Files modified + assets added

**Modified:**
- `src/components/home/Hero.tsx` — removed the `quality2.jpg` figure + `Image` import; "our" → "its"; `Section` now `bare` + `relative isolate overflow-hidden`; added `<HeroBackground clips={heroClips} />` at `z-0`; content wrapped in `relative z-10`. Server component throughout.
- `docs/` — this report (new).

**Created:**
- `src/components/home/HeroBackground.tsx` — the leaf **client** component: two-stack crossfade video layer, active-clip playback control, `matchMedia` mobile/reduced-motion detection, error/broken-clip fallback, readability overlay. Only new JavaScript in the hero.

**Assets added (all local, Pexels-licensed, §3):**
- `public/video/cattle-grazing.mp4` (4,573,805 B)
- `public/video/sheep-pasture.mp4` (7,533,846 B)
- `public/video/poster-cattle.jpg` (149,426 B)
- `public/video/poster-sheep.jpg` (175,868 B)

**Preserved (untouched):** `public/images/hero/quality2.jpg`; all 8 routes; `Header`/`Footer`; logo dimensions; `src/data/*` (incl. `company.ts`); product data; inner pages; brand tokens in `globals.css` (no token changes).

---

## 9. Lint + TypeScript results

- `pnpm lint` (ESLint): **exit 0, 0 errors, 0 warnings.**
- `pnpm exec tsc --noEmit` (strict): **exit 0.**
- Runtime SSR check against the running dev server `:3000`: `GET /` → **200**. Server HTML renders the static poster fallback (cattle) until hydration; both clip paths present in the RSC payload; `quality2` count in rendered HTML = 0; "from its facility at ALEAP Industrial Estate, Hyderabad" present.
- One SSR issue was found and fixed during development: `HeroBackground` initially lacked the `"use client"` directive, causing a 500 when Next executed its hooks server-side. Fixed on line 1; verified 200 after.

---

## 10. Build status — skipped (reason recorded)

`pnpm build` was **not** run: the background dev server (task `bocnxuqdx`, `pnpm dev` on :3000) is holding the shared `.next` build directory, and the persisted build-safety protocol forbids building while a process holds it. All verification in §9 is therefore **dev-server / static-check only**. A clean production build must be run once the dev server is stopped, before deployment.

---

## 11. Remaining limitations

1. **Text-over-video contrast not measured at runtime.** §7's contrast claim holds against the worst-case navy wash, but the heading gradient (`#FFFFFF→#9B9B9B`) and `ink-300` subhead sit over *variable-brightness* footage (bright sky / light pasture frames). A per-frame WCAG check at the brightest frame has not been performed (no browser verification this phase). *Suggested owner decision:* allow a REA/`capture_browser_scenario` pass on the running :3000 at 1440/1280/768/390/360, brightest-frame included, as the Phase-10B-style verification — or accept the wash as sufficient.
2. **Static fallback coupled to `clips[0]`.** The mobile/reduced-motion/error still is always the cattle poster (the sheep poster only ever appears as a `poster` attribute on the video element). A dedicated, decoupled still (or cycling poster) would let mobile show both scenes and would keep the fallback alive even if clip 0 failed. Deliberately not implemented — this is the current design decision, flagged for owner review.
3. **First-paint dual-autoplay window.** `autoPlay` is set on both `<video>` elements for the initial client render; the effect then immediately pauses the inactive one. In practice only the active clip decodes to playback (inactive is `preload="metadata"`), but the report's "only one clip decodes at a time" is strictly true in steady state, not for the ~first frame after hydration.
4. **No production build** (§10) — all results are dev-server based; `:3000` must be stopped before the first `pnpm build` + `next start` verification.
5. **Two-scene loop only.** The crossfade cycles cattle → sheep → cattle. If the owner later wants a third scene (e.g. goats), it is a data change in `heroClips` — no component changes.
6. **Video byte size.** ≈12 MB total across the two clips (SD + 720p). Acceptable given desktop-only + post-mount fetch, but a re-encode pass (e.g. both at 720p, H.264 CRF tuned) could roughly halve it if weight becomes a concern.

---

*STOP. No deployment, commit, push, Cloudflare or server-process actions taken. Awaiting owner approval.*
