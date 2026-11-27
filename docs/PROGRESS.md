# Earth Spaces — PROGRESS

> Read `docs/REDESIGN_BRIEF.md` and this file at the start of every session.
> Update this file at the end of every phase.

## Current phase

**Phase 5 (Polish and verify) — complete and committed.** Every pass in brief §12 has run. Two items cannot close yet: contrast over video and Lighthouse 90+ (see the Phase 5 log). Phase 3 (Higgsfield) is the only phase not started; it waits on Q8.

**Then a user-directed design iteration (2026-11-25 → 27), committed — see its log at the end.** It overrides parts of the brief at your request: flat white background everywhere, a text-free full-bleed video hero (your own clip), one-screen §5 and §6, the trust bar removed, and on-brand polish effects.

**Exact next step:** Phase 3, Higgsfield, once you answer Q8 (route, unlimited images or not, credit budget as a number). After the films land: the over-video contrast pass (12 frames per film), then a final Lighthouse median of 3.

**Waiting on you:**
- **Q8**: blocks Phase 3, and through it four definition-of-done lines.
- **Real-iPhone pass**: the checklist is in the Phase 5 log.
- Q9 (lead destination and OTP), Q12 (real business data) and the legal-review items (§10) remain open.
- **Before launch:** set `NEXT_PUBLIC_SITE_URL` to the `https://` address. The CSP's `upgrade-insecure-requests` turns on only when it starts with `https://`.

Low-memory note: if a build dies with "memory allocation failed", the machine is out of commit memory (see the Act 2 log). `NEXT_BUILD_CPUS=2 npm run build` helps only when RAM, not commit, is short.

---

## Project facts

- **Stack:** Next.js 16.4.6 App Router + Turbopack, React 19.3.1, TypeScript ~5.9 (pinned — TS 7 breaks typescript-eslint), Tailwind **v4** (`@theme` in `app/globals.css`, no `tailwind.config`).
- **Rendering:** static SSG for every page; `/api/lead` is the only dynamic route.
- **shadcn/ui here wraps Base UI, not Radix.** Triggers take `render={...}` not `asChild`; Accordion takes `multiple={false}` not `type="single" collapsible`.
- **Git:** initialised. Baseline `c11d499`. **Commit at the end of every phase** (your standing instruction); local only, never pushed.
- **Tokens: EARTH SOLID (2026-11-25, replaces EARTH BRIGHT).** `app/globals.css`. Backgrounds are **flat white on every section** since 2026-11-27 (`--ivory-band` / `--ivory-fade` now resolve to `#ffffff`; card, pill and input surfaces keep `--ivory` / `--bg-warm`). Colours are dark brown `#3B2417`, burgundy `#7A1B2E` (the one action colour; hover `#5E1222`) and olive `#5D6C20` (verified, success, focus, charts), **flat solid fills only**: no gradients, blur, glow, grain, sheen, blurred shadow or `/opacity` washes. Tailwind names: `bg`, `bg-warm`, `ivory`, `hairline`, `input-border`, `ink`, `ink-muted`, `brown`, `brown-line`, `burgundy`, `burgundy-deep`, `olive`, `scrim`. The v1 aliases and all EARTH BRIGHT names are gone.
- **Motion:** `components/motion/MotionProvider.tsx` dynamic-imports GSAP + ScrollTrigger + Lenis on the first idle callback. GSAP's ticker drives Lenis; `lenis.on('scroll', ScrollTrigger.update)`; `gsap.matchMedia()` splits desktop/mobile; reduced motion skips it entirely. Any element with `data-reveal` (optional `data-reveal-delay`, `data-reveal-y`) gets a one-time rise. framer-motion is still used by the v1 sections until each act migrates them.
- **CTA system:** `components/motion/TextRollButton.tsx` — `solid` (primary, burgundy), `outline-ivory` (premium, Platinum only), `outline-brown` (secondary), `link` (tertiary), plus `white` / `outline-white` for over-video.
- **Video:** `components/media/CinematicVideo.tsx` per §9.7 (now `autoPlay`s — before, `play()` ran before the `<video>` mounted). Hero media is `hero.media` in `data/search.ts`, set to **your own film** in `public/media/video/hero/` (H.264 + VP9, desktop + 9:16 mobile, AVIF/WebP poster). The 51 MB HEVC source in `_legacy-vite/src/assets/` is left untracked. §5 step clips are in `public/videos/sell/` (mapped in `data/sellFlow.ts`).
- **Forms:** `components/forms/FormParts.tsx` (TextField, SelectField, Honeypot), `components/forms/ConsentBlock.tsx` (DPDP, two unticked boxes), `lib/lead.ts` (one validator for browser + server), `app/api/lead/route.ts` (stub: validates, honeypot, Turnstile when configured, 5/min/IP rate limit, **stores nothing**, logs no personal data). Consent copy: `data/legal.ts` (Sample).
- **Flags:** `lib/flags.ts` — `SHOW_REVIEWS = false`, `SHOW_AI_ASSISTANT = false`. Both are wired.
- **Markers:** `components/ui/SampleTag.tsx` — `<SampleTag />` (visible everywhere) and `<LegalReviewTag />` (dev builds only).
- **SEO:** `app/robots.ts`, `app/sitemap.ts`, `components/seo/JsonLd.tsx` (escapes `<`). RealEstateAgent JSON-LD in the layout (real fields only), FAQPage JSON-LD on the home page. Origin from `NEXT_PUBLIC_SITE_URL` (not a secret).
- **Security headers:** `next.config.ts` — CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors 'none' + X-Frame-Options, `poweredByHeader: false`. CSP needs `'unsafe-inline'` for scripts (Next's own bootstrap + the intro script).
- **Fonts:** kept on `next/font/google` — see Decisions.
- **Chart rule (re-validated 2026-11-25, dataviz validator, white surface):** single series = olive `#5D6C20`. Two series = olive + burgundy `#7A1B2E`: CVD separation passes (worst ΔE 11.8, was 6.8). The validator flags burgundy's lightness as darker than its band; accepted because the palette is the client's, so keep direct value labels and 2px gaps.
- **Tooling:** `npm run shots` (Playwright: 7 widths, scroll-through, overflow + console-error checks; `--viewport-only`, `--pages=`, `--engines=`). In Git Bash prefix with `MSYS_NO_PATHCONV=1` when passing `--pages=/…`. Output: `artifacts/screenshots/` (gitignored). `/__styleguide` (folder `app/%5F%5Fstyleguide`) is dev-only and 404s in production.
- **Commands:** dev `npm run dev` (:3000). Production check: `npm run build && node node_modules/next/dist/bin/next start -p 3100` — start it with `node` directly, not `npx`: stopping an `npx` wrapper leaves the node child holding the port.
- **Lighthouse JSON** must be written to the scratchpad, not `/tmp` — Git Bash's `/tmp` is not the path Node resolves.
- **Lighthouse misses most contrast failures** on this page: it skips anything still at opacity 0 behind a scroll reveal. The real check is axe with reduced motion after a scroll-through (done this phase via a scratchpad script; worth promoting to `scripts/` in Phase 5).

### Measurements

| | Baseline (Phase 1, 1 run) | Phase 2 (median of 3) | Target |
|---|---|---|---|
| Performance | 48 | **48** | 90+ |
| Accessibility | 97 | **100** | 90+ |
| Best practices | 96 | **100** | 90+ |
| SEO | 100 | **100** | 90+ |
| LCP | 6.6 s | **5.9 s** | < 2.5 s |
| TBT | 1,260 ms | **2,100 ms** (runs: 1,888 / 2,100 / 5,110 — very noisy) | — |
| CLS | 0 | **0** | < 0.05 |
| Home initial JS, gzipped | 620 KB | **615 KB** | ≤ 150 KB |
| Full-page axe contrast violations (reduced motion, after scroll) | not measured | **0** at 360 / 390 / 768 / 1024 / 1440 | 0 |
| Horizontal overflow | not measured | **none** at all 7 widths | none |
| Console errors | 1 (hero 404) | **0** | 0 |

**After Act 1** (median of 6 Lighthouse runs, production build):

| | Phase 2 | Act 1 | Target |
|---|---|---|---|
| Performance | 48 | **67** (range 64–68) | 90+ |
| Accessibility / Best practices / SEO | 100 / 100 / 100 | **100 / 100 / 100** | 90+ |
| LCP | 5.9 s | **1.4 s** (range 1.37–1.78) | < 2.5 s ✓ |
| TBT | 2.1 s (noisy) | **~4.2 s** (range 3.6–6.2, very noisy — see note) | — |
| CLS | 0 | **0** | < 0.05 ✓ |
| Home initial JS, gzipped | 615 KB | **415 KB** | ≤ 150 KB |
| axe contrast (full page) | 0 | **0** at 360 / 1024 / 1440 | 0 |
| Horizontal overflow / console errors | none / 0 | **none / 0** at 7 widths | — |

TBT note: this machine runs VS Code, Chrome, your `npm run dev` on :3000 and another project's Vite server during measurement, and Lighthouse's simulated throttling multiplies whatever main-thread time it observes. Eight runs of one unchanged build ranged 37 to 67. JS weight and LCP are the trustworthy signals here; TBT gets re-measured on a quiet machine in Phase 5. What still costs main-thread time is the Act 2–5 sections hydrating on load (one ~3 s chunk under 4x throttling).

LCP note: the headline's word masks are `inline-block`, so Chrome treats each word as its own small LCP candidate and picks the category-strip heading instead. That is fine as long as that heading paints at first paint, which is why large near-fold text uses `.es-rise` (transform only), never an opacity fade.

Performance did not move, as expected: Phase 2 adds foundations but does not yet touch the ~25 framer-motion sections. The main-thread breakdown confirms it — one chunk spends ~2.3 s hydrating those sections; GSAP's own chunk costs ~51 ms and loads after idle. The GSAP migration and server-component conversion happen act by act in Phase 4.

### npm audit
**Production (`--omit=dev`): 0 vulnerabilities** since `shadcn` moved to devDependencies. All deps: 20 (18 high, 2 moderate), all in dev tooling — the shadcn CLI and `eslint-config-next`. *(Phase 1 wrongly said all 20 were dev-only; 10 were in the runtime tree via `shadcn` until this move.)*

---

## Decisions made

- **2026-11-18** — Brief v2 saved verbatim to `docs/REDESIGN_BRIEF.md`. Phase 1 audit run with no code changes.
- **2026-11-18 — Q1: full repaint to EARTH BRIGHT.** Terracotta `#C2552A` is the one action colour; green is reserved for verified/success/focus; espresso + brass are the two dark moments.
- **2026-11-18 — Q3: full GSAP migration.** Scroll choreography moves to ScrollTrigger; framer-motion survives only for small component states; static sections become server components.
- **2026-11-18 — Q10: git initialised.** Baseline `c11d499`.
- **2026-11-18 — Fonts (Q2 was open; I proceeded and deviated from my own recommendation).** Kept `next/font/google` instead of Fontsource + fontaine. Reason, found while implementing: `next/font` already downloads both families at **build** time and serves them from this origin (visitors never contact Google), and it already generates metric-matched fallback faces — which is exactly what fontaine does. fontaine is a webpack/Vite plugin and does not run under Turbopack. Switching would have been a lateral move with a build risk. Added explicit `display: 'swap'` and `preload`; dropped Fraunces's extra `opsz` axis per §4. Reversible in one file if you still want Fontsource.
- **2026-11-18 — Hosting (Q7 was open; I proceeded on an assumption).** Security headers are served by Next itself (`next.config.ts`), which works on Vercel and any `next start` host. A pure static export to a CDN would need the same list in that host's config.
- **2026-11-18 — Interim colours.** Check your value and Final CTA bands sit on `leaf-deep` until their acts (sunset band / V4 video). NRI and Conscious Commitment currently resolve to espresso, so there are **four** dark bands today, not two; Acts 3–4 turn them sage and butter.
- **2026-11-18 — Q15: commit at the end of every phase.** Local commits only, never pushed. Standing instruction.
- **2026-11-18 — Act 1 before Higgsfield.** Phase 3 deferred until Q8 is answered.
- **2026-11-18 — Q14: headings stay bold.** Your earlier instruction wins over the brief's 500–600.
- **2026-11-18 — Q13 (partial): `shadcn` moved to devDependencies (pinned 4.23.0); deleted** `UtilityBar.tsx`, `IntroLoader.tsx`, `LenisProvider.tsx` and the 8 unused placeholder SVGs in `public/icons/`. **Kept, by your choice:** `_legacy-vite/`, the `cn` package, and caret version ranges.
- **2026-11-18 — Act 1 decisions.**
  - **StickyCategoryNav removed (you chose this).** The six menus live only in the header; the second bar that slid in after the category strip is deleted.
  - **Header search field shows from 1400px, not the brief's 1280px.** Six menus + city + field + Login + CTA need about 1300px of row. From 1024 to 1399: city chip + search icon (the icon opens a field). From 1024 to 1279 the menu chevrons hide and menu text drops to 13px so the row fits; open state is still announced through `aria-expanded`.
  - **Hero copy is now the brief's:** H1 "Sell your property in 24 hours." (Q11 default, with a dev-only Legal review tag), the brief's subhead, kicker "Your land holds your story." and the qualifier line under the card. Your previous headline and eyebrow are replaced.
  - **Search card has three tabs** (Sell in 24 hrs · Buy · Invest). Commercial is a property type inside them; Rent is hidden. "Watch how it works" was removed (it had no video and is not in the brief).
  - **Sell runs the real two-step lead flow** into `/api/lead` (city/type/size, then name/mobile/optional email + DPDP consent). Buy and Invest are plain GET forms that work before hydration.
  - **Category strip:** the brief's eight tiles. "Home" is gone; **NRI desk** is new and borrows the house sticker with a globe badge until its own clay sticker exists. Your heading and intro stay (Q5 default). Overlap is now 48px.
  - **Trust bar rebuilt (Q4 default)** with every value tagged Sample and nothing counting up.
  - The reading-progress line is now a CSS scroll-driven animation (zero JS); browsers without `animation-timeline` simply don't show it.
- **2026-11-18 — Footer wordmark** is now brass on espresso (was white at 10% — 1.36:1, failing). The brief specifies brass, so this was applied ahead of Act 5.

- **2026-11-25 — Palette change at your request (overrides brief §3–4 and Q1).** White / ivory backgrounds; dark brown, burgundy and olive as solid colour only. What followed from it: the hero is light with brown text (it goes back to white text on a flat brown wash when a film exists, via `hero.media`; `<Header overFilm>` follows); Check your value is a solid olive panel on white; the header, hero card, help menu and mobile bar are solid white; card shadows are hairlines; edge-fade masks on the category row and bank marquee are gone; the race's hatched cards use a dashed edge. The multi-colour 3D stickers are replaced by line icons on solid tiles (PNGs kept, unused, in `public/icons`). The film scrim is one flat tone, so re-check contrast when films land. Phase 3 prompts must use this palette.

---

## Waiting on me (you)

| # | Question | My recommendation | State |
|---|---|---|---|
| Q1 | Palette | Full repaint | ✅ answered |
| Q2 | Fonts — Fontsource + fontaine? | **Keep next/font** (see Decisions) | proceeded on next/font — say if you want Fontsource anyway |
| Q3 | Motion engine | Full migration | ✅ answered |
| Q4 | Trust bar (§4) — rebuild it? You deleted it. | — | built on default: **rebuilt, all Sample** — say if you would rather it went |
| Q5 | Keep your category-strip heading? | — | built on default: **kept** |
| Q6 | Five section moves (order, calculators, guides+FAQ, stories, band colours) | **Do all five** | open — needed at Acts 3–5 |
| Q7 | Hosting | **Vercel** | proceeded assuming a Next-served host |
| Q8 | Higgsfield route + unlimited images? + credit budget | **CLI route**; need a number | open — **blocks Phase 3** |
| Q9 | Lead storage + OTP service | Stub now, connect later | stub built; destination still open |
| Q10 | git | Yes | ✅ done, `c11d499` |
| Q11 | Hero headline (legal) | — | built on default: **"Sell your property in 24 hours."** + Legal review tag; final sign-off is still yours before launch |
| Q12 | Real business data | "Sample" until confirmed | open |
| Q13 | Cleanup | — | ✅ partly: shadcn → devDeps, unused files deleted. `_legacy-vite/`, `cn`, version pinning **kept** by your choice |
| Q14 | Heading weight: bold vs brief's 500–600 | — | ✅ **keep bold** |
| Q15 | Commit each phase? | — | ✅ **yes, every phase** |

---

## Higgsfield budget and gates

- **Route:** not chosen (Q8). The claude.ai Higgsfield connectors in this session are **not authorised** — sign in via claude.ai connector settings, or use the official CLI.
- **Unlimited image generations on your plan?** Unknown (Q8).
- **Credit budget:** not set (Q8). Nothing is generated before you give a number.
- **Spend to date: 0 credits.** `media/VIDEO_PLAN.md` and `media/CREDIT_LEDGER.md` are created at Gate A. `media/raw/` is already gitignored.

| Gate | What it approves | State |
|---|---|---|
| A | `media/VIDEO_PLAN.md` — every shot, model, prompt, estimated credits + 20% reserve | not reached |
| B | The still keyframes | not reached |
| C | Image-to-video model pick | not reached |
| D | The final clips | not reached |

---

## Phase log

### Phase 1 — Audit · 2026-11-18 · complete
- Saved brief v2 verbatim; created this file. Detected the stack. Compared all 20 sections (18 exist in some form). Traced old tokens (only in `_legacy-vite/`). Audited forms/secrets/`.gitignore`. Baseline build, bundle and Lighthouse. Wrote `docs/AUDIT.md` with a plan and 13 questions. No application code changed.
- Q1, Q3, Q10 answered. `git init` + baseline `c11d499`; `*.tsbuildinfo` added to `.gitignore`.

### Phase 2 — Foundation · 2026-11-18 · complete, committed
**Built**
- EARTH BRIGHT tokens in `app/globals.css`: every §4 value as a `:root` variable, wired through `@theme inline`; legacy aliases so the whole site moved palette at once; page gradient, glow, scrims, glass, warm shadows, leaf focus ring (2px / 3px offset).
- Surface primitives: `.es-glass` (solid on mobile), `.es-liquid-edge`, `.es-grain` / `.es-grain-strong`, `.es-glow` (26s drift, desktop only), `.es-scrim`, `.es-settle`, `.es-brass-sweep`.
- `MotionProvider` — GSAP + ScrollTrigger + Lenis after idle, synced per §5, `gsap.matchMedia()`, `data-reveal`. `LenisProvider` no longer used.
- §7.0 intro: the full-screen `IntroLoader` overlay is gone from the page. The header leaf now draws itself (stem → outline → fill, 900ms) with a terracotta line along the top, first visit per session, decided by an inline `<head>` script before first paint. Nothing covers the hero.
- CTA system: four levels in `TextRollButton`; primary CTAs and active tabs moved to terracotta (header, mobile menu, mobile sticky bar, stub pages, hero card, category + sticky nav underlines, Earth Invest scenarios, floating expert pill). Cursor dot is soil.
- `<CinematicVideo />` per §9.7. Hero now renders it only when `hero.media` exists → **the `/videos/hero.mp4` 404 is gone**; "Watch how it works" hides until its video exists.
- Forms: field parts, honeypot, DPDP consent block, shared validator, `POST /api/lead` stub.
- Flags wired: Stories behind `SHOW_REVIEWS`, AI assistant button + drawer behind `SHOW_AI_ASSISTANT`.
- `SampleTag` + dev-only `LegalReviewTag`.
- SEO: robots, sitemap, RealEstateAgent + FAQPage JSON-LD, `metadataBase`, `lang="en-IN"`, title template.
- Security headers in `next.config.ts`; `X-Powered-By` removed.
- `.env.example` (with `!.env.example` un-ignored); `.gitignore` adds `media/raw/`, `artifacts/`, Playwright output.
- `@playwright/test` (pinned exact) + Chromium; `scripts/screenshots.mjs`; `npm run shots`, `typecheck`, `lint` (`next lint` no longer exists in Next 16).
- Dev-only `/__styleguide` with tokens, type, CTA levels, surfaces, markers, focus ring and a live lead form posting to the stub.

**Fixed along the way**
- Comparison: inactive race cards faded to 0.5 opacity (10 contrast failures). Text now stays full contrast; inactive state is carried by the surface.
- Hero grid: mobile track grew to the search card's tab row → **+104px sideways scroll at 360px**. `grid-cols-1`.
- Comparison: tilted polaroid poked +13px past the edge at 360px. Section now `overflow-x-clip`.
- Footer wordmark 1.36:1 → brass; footer copyright 4.05:1 → espresso-muted; hero "coming soon" tab 2.55:1 → ink-muted.
- Two interim bands moved to `leaf-deep` so their white text stays AA after the remap.

**Verified**
- `tsc` clean, ESLint clean, production build clean.
- `/api/lead`: empty → 422 with field errors; bad mobile + no consent → 422; valid → 200 `{stored:false, stub:true}`; honeypot → 422; bad JSON → 400; 7 rapid requests from one IP → 5×422 then 2×429; GET → 405. Server log contains intent/city/type only — **zero** names or numbers.
- Headers present on `/`; robots + sitemap 200; `/__styleguide` 404 in production.
- Screenshot sheets at 7 widths: no overflow, no console errors. axe: 0 contrast violations at 5 widths.

**Cleanup (your Q13 picks)**
- `shadcn` → devDependencies (exact 4.23.0). Production audit now **0**.
- Deleted `components/layout/UtilityBar.tsx`, `components/sections/IntroLoader.tsx`, `components/layout/LenisProvider.tsx`, and `public/icons/{buy,commercial,home,invest,legal,loans,property-check,sell}.svg` — each confirmed unreferenced first.

**Not done in this phase (on purpose)**
- Section redesign, GSAP migration of sections, server-component conversion — Phase 4, act by act.
- Fontsource/fontaine — see Decisions.
- Firefox + WebKit — only Chromium is installed so far; the other two are installed for the Phase 5 three-browser pass.

### Phase 4, Act 1 — sections 0–4 · 2026-11-18 · complete, committed
**Built**
- **Header** (`components/layout/Header.tsx`, `MegaMenu.tsx`, `data/nav.ts`): six menus per §7.1, with Services holding Home loans, Property check, Legal & registration and NRI desk. Mega-menus with link columns plus a featured card on a tint; soft fade + 12px rise. Disclosure pattern: left/right between menus, down into a menu, up/down inside, Esc closes and returns focus; click outside and focus-out also close. City select (native) + search (a real GET form to `/buy`). Transparent with a soft top shade over the hero, then 64px frosted glass on scroll; hides on scroll down, returns on scroll up. Below 1024px a native `<dialog>` full-screen menu (focus trap, Esc, inert page, scroll lock) with `<details>` disclosures that work before hydration. No framer-motion. An explicit icon map replaces lucide's full `icons` import.
- **Hero** (`components/sections/Hero.tsx`) is now a **server component**: kicker, H1 with a CSS word-mask reveal under 800ms, subhead, qualifier on an espresso wash, and `<CinematicVideo />` + scrim + settle + desktop parallax ready for V1. Espresso + a low sunrise glow until the film exists.
- **Search card** (`HeroSearchCard.tsx`): warm glass + liquid edge, three equal tabs with a CSS sliding indicator and the ARIA tabs pattern (roving tabindex, arrows, Home/End). Sell is the full two-step lead flow; size and "Get my offer" share a row so the button is above the fold at 360x640.
- **Category strip** (`CategoryStrip.tsx`) is a **server component**: eight stickers on rotating peach/sage/butter tint cards, CSS marigold "24 hrs" badge, 6px lift on hover (fine pointers only), snap swipe row on mobile, 48px overlap.
- **Trust bar** (`TrustBar.tsx`, `data/trust.ts`): **server component**, hairline grid, 1.5px line icons, Sample on every value.
- `MotionProvider` gained `[data-parallax]` (desktop-only scrubbed depth). New CSS: `es-mega-in`, `es-mask`, `es-rise`, `es-lift`, `es-progress`, dialog entrance.
- Legacy colour aliases: **none left** in any Act 1 file.

**Verified**
- 42/42 interaction checks (Playwright, production build): hover and keyboard mega-menus, focus return, aria-expanded, 64px glass on scroll, hide and return on scroll, header fits at 1024 / 1100 / 1279 / 1280 / 1399 / 1400 / 1920, search icon opens and focuses a field, mobile dialog opens / Esc closes / scroll lock released, **H1 + subhead + "Get my offer" above the fold at 360x640**, step-1 errors, step-2 focus, consent required, `/api/lead` thank-you with the stub note, tabs by keyboard, Buy is a GET form. No console errors.
- Screenshot sheets at 7 widths: no overflow, no console errors. axe full page: 0 contrast violations.
- tsc, ESLint and build clean. Secrets scan: 0. Production `npm audit`: 0.
- Sheets: `artifacts/screenshots/act1-sheet-desktop-1440.png`, `act1-sheet-mobile-390.png`, `act1-top-1440.png`, `act1-top-390.png`, plus state shots in `artifacts/screenshots/act1/`.

**Known, deferred**
- Interim bands still from Phase 2: Check your value and Final CTA on leaf-deep; NRI and Conscious Commitment on espresso (four dark bands) until Acts 2–4.
- `CustomCursor`, `FloatingActions` and `MobileStickyCTA` still use framer-motion. They are page chrome, not Act 1 sections; migrated in Phase 5 if not earlier.

### Phase 4, Act 2 — sections 5–8 · 2026-11-18 → 19 · complete, committed
**Built**
- `lib/gsap.ts`: one shared GSAP + ScrollTrigger loader (same instances MotionProvider uses, so Lenis sync covers every scene) and a `useScrollScene` hook. **Pattern for every later act:** the section is a server component rendered in its *finished* state, which is also what no-JS and reduced-motion visitors get; a tiny client enhancer rewinds and replays it. MotionProvider gained `[data-draw]` self-drawing icons (CSS dash animation, gated on `.es-reveal-ready`).
- **§5 Sell the easy way** (`SellEasyWay.tsx` server + `StepSync.tsx`): rebuilt to the brief. Desktop: six steps scroll past a sticky phone that cross-fades between six real React screens; leaf progress line fills per step. Mobile: swipe snap stepper with dots, nothing pinned. StepSync only flips `data-on` attributes — no re-renders. The auto-advance timer is gone. CTA demoted to secondary ("See how pricing works").
- **§6 Comparison** (`Comparison.tsx` server + `RaceClock.tsx`): **your copy unchanged.** The race clock is now a ScrollTrigger writing day, status line, `data-on` and the free-time fill straight to the DOM. "We handle the hard parts" is a bento (two wide cards + four) with short descriptions and self-drawing icons. Fee card split into Fixed vs Variable, Sample. CTA demoted to secondary; Magnetic removed (primary-only).
- **§7 Our promises** (`TrustWhy.tsx` server + `AssuredBadge.tsx`): **moved after the comparison**. Your heading and intro kept; six cards in the brief's order (first card now carries the fee-waiver promise; escrow on sage; both with dev-only Legal review tags); self-drawing custom line icons; Earth Spaces Assured badge whose checklist opens on hover, tap or focus, closes on Esc or outside click.
- **§8 Check your value** (`CheckValueBand.tsx`): full-width sunset band, grain + glow, ink text; white card with the primary CTA; button morphs into a seedling loader; result unfolds (CSS grid-rows) with range in lakh/crore, tier, Sample tag, and three "Why this price?" rows each with a source + date placeholder and the estimate marker; secondary "Book a free inspection". No count-up (the brief allows it on real numbers only).
- Legacy colour aliases: none left in Act 2 files. framer-motion: none left in Act 2 files.

**Verified (production build)**
- **26/26 Act 2 interaction checks**: section order; steps 1/3/6 each live with their screen and the progress fill at 1/6, 1/2, 1; phone sticky mid-scroll; race rewinds to day 0 above the section, shows an intermediate day mid-scroll (day 81, status names the traditional step), completes at day 125 with all 12 timed elements on; bento icons draw; Assured hover-open / hover-out / click-pin / Esc / keyboard focus; six cards, escrow on sage; Check value errors → loader morph (48px, seedling) → result with range, 3 sourced rows, Sample, focus moved to the result; mobile phone not pinned and swiping to step 4 syncs screen + dot; reduced motion shows the finished race and never hides anything. No console errors.
- **Act 1 regression: 42/42.**
- No horizontal overflow at 7 widths; axe full page 0 contrast violations at 360 / 390 / 768 / 1024 / 1440.
- tsc, ESLint, build clean.
- Lighthouse (median of 6): **performance 66.5** (range 64–70), a11y / BP / SEO **100 / 100 / 100**, **LCP 1.38 s** (stable), CLS 0, TBT 5.1 s (range 2.1–7.3 — noisy machine). Initial JS **407 KB** (Act 1: 415).
- Why the score didn't move: the ~2.3 s main-thread chunk is **React DOM itself** (72 KB gz); that time is the hydration of every client component on the page. 14 framer-motion users remain (Acts 3–5 sections plus chrome: Footer, FloatingActions, MobileStickyCTA, CustomCursor, Magnetic, Reveal, WordReveal, CountUp). The score should climb as those convert.
- Screens: `artifacts/screenshots/act2/` (easy-step3, race-mid, promises-assured, check-value-result, easy-mobile).

**Fixed during verification**
- Assured checklist opened *under* the promise cards (the reveal transform made the intro its own stacking context) → intro raised to `z-20`.
- Mobile phone panel too tall to sit beside the step cards → 370px panel, 176px phone.

**Environment incident (2026-11-18)**
- The first Act 2 build died with "memory allocation failed": the machine had 30.4 of 30.4 GB committed (ArmouryCrate.Service held 6.6 GB). After it was freed (12.4 GB headroom) the build passed unchanged. `next.config.ts` gained an opt-in `NEXT_BUILD_CPUS` to cap build workers.

### Phase 4, Act 3 — sections 9–13 · 2026-11-19 · complete, committed
**Your decision this act:** the six-icon service row is removed; its three items found nowhere else (Property tax & dues, Home insurance, Bank auction properties) became Explore cards.

**Built**
- **§9 Explore** (`CardRows.tsx` server + `ScrollRow.tsx` + `TiltCards.tsx`): one card style on rotating tints; rows per the brief (Buy / Sell / Loans / Property check) plus the folded items. "Sell in 24 hrs" and "Commercial spaces" left the rows (they're top-level products, so they'd repeat the header). 3D tilt ≤6° with a moving specular highlight (fine pointers, no reduced motion), image zoom, "View" cursor, swipe rows with arrows and the "Drag" cursor. Clay renders slot in via `image`; until then a drawn line icon.
- **§10 Earth Invest** (`EarthInvest.tsx` server + `RoiTeaser.tsx`): exit-desk line per the brief; bento of the brief's six (growth corridors, pre-leased, bank auctions, pre-launch, fractional via SEBI-registered SM REIT partners, Platinum land banking & JD), each with one Sample listing, Earth Score ring and — for growth — a self-drawing sparkline with "Past growth does not guarantee future returns." Earth Score explainer with four growing bars and "How we score"; returns teaser with low/mid/high; portfolio preview kept; V2 strip slot. Legal review tags on the section, Earth Score and fractional. **Dropped:** the goal-tab carousels (2–4 sample cards per goal) — each goal is now one bento tile.
- **§11 Choose your space** (`TierCards.tsx` server + `TierStack.tsx`): CSS-sticky stacked cards; Silver/Gold white with hairlines; Platinum espresso + brass, slow brass sweep, "Private · Invite-only · Under NDA", brass premium CTA. A GSAP scene eases earlier cards back a few percent on desktop (scale only, no dimming). Ranges tagged Sample.
- **§12 Calculator suite** (new `CalculatorSuite.tsx`, new `data/rates.ts`; `CalculatorsCard.tsx` deleted): its own section now. Four ARIA tabs, every slider paired with an exact-value input, rAF number tweens, EMI donut on the validated pair with 2px gaps and direct values, "Rates used" with source + date on each tab, the CA/lawyer disclaimer on every result, partner-bank marquee of Sample placeholders.
- **§13 NRI desk** (`NRIBand.tsx` server + `NriClock.tsx`): **sage band**; IST beside the visitor's local time (`useSyncExternalStore`, no hydration mismatch); secondary CTA.
- Page order now: Explore → Earth Invest → Choose your space → Calculators → NRI desk.

**A real bug found and fixed (affects every act)**
- One-shot reveals and icon draws used ScrollTrigger, which measures positions once. The page keeps changing height after boot, so a stale trigger could leave a block **hidden for good**. They now run off IntersectionObserver (always correct); blocks already on screen at boot are never hidden; icons inside horizontal rows draw as a row. Scroll-scrubbed scenes (race clock, tier stack, parallax) re-measure whenever the page height changes and after fonts load.
- New check: jump straight to each of the 76 reveal/draw blocks in random order (as an anchor link or the End key would) — **76/76 show at 1440 and at 390**.

**Verified (production build)**
- **Act 3: 21/21**, **Act 2: 26/26**, **Act 1: 42/42** interaction checks. No console errors.
- No horizontal overflow at 7 widths; axe full page 0 contrast violations at 360 / 768 / 1024 / 1440.
- tsc, ESLint, build clean. Secrets 0. Production `npm audit` 0.
- Lighthouse (median of 6): **performance 70** (range 67–81 — first run above 80), a11y / BP / SEO **100 / 100 / 100**, **LCP 1.37 s**, CLS 0, **TBT 2.0 s** (Act 2: 5.1 s). React DOM's hydration chunk fell from ~2.3 s to ~1.4 s. Initial JS **393 KB** (Act 2: 407).
- Sheets: `artifacts/screenshots/act3-sheet-desktop-1440.png`, `act3-sheet-mobile-360.png`; states in `artifacts/screenshots/act3/`.

**Dark bands now:** Platinum card, Conscious Commitment (until Act 4), footer.

### Phase 4, Act 4 — sections 14–16 · 2026-11-19 · complete, committed
**Built**
- **§14 Meet our experts** (`Experts.tsx`, server; `data/experts.ts`): monogram placeholders on rotating tints, Sample tag on every card, RERA agent ID, cities + areas, languages, "Deals closed: [XX]" (real counts only; `dealsClosed` stays null until then), bio on hover/focus (desktop) or inline (mobile). `photo` takes a real team photo only. "Book a call" is a tertiary link per card — the brief allows one secondary per section.
- **§15 Earth Insights** (`Insights.tsx` server shell + `InsightsPanels.tsx` client; `data/insights.ts`): the brief's four cards — price trend, circle rate vs market rate, registered deals, **growth drivers** (replaces "asking price spread", which isn't in the brief). Source + date on every card. Hand-drawn SVG charts: the trend line draws on scroll, last value labelled directly, ≥10px hover targets with values, a screen-reader table; circle vs market on the validated leaf + sunset pair with direct values and a gap bracket. City tabs follow the ARIA tabs pattern. **recharts is no longer used anywhere.**
- **§16 Conscious Commitment** (`ConsciousCommitment.tsx` server + `ScrollLit.tsx`): **butter band** (the last of the extra dark bands is gone). Scroll-lit paragraph: words light from a dim `#8F8177` to soil `#5B3A29` via a ScrollTrigger scene; set as large text so the dim state still clears 3:1. Tree-per-deal, Green Property badge and soil/water points carry dev-only Legal review tags. CSS drifting leaves on desktop only, none under reduced motion. V3 film slot.
- **Customer stories** moved to Act 4's position, still hidden behind `SHOW_REVIEWS`, and converted off framer-motion so it stops shipping that code for a section no one sees.
- `MotionProvider` now also watches for `[data-draw]` blocks mounted after boot (a newly selected city's charts draw on switch).
- Security header fix: dropped `interest-cohort` from Permissions-Policy — Chrome no longer recognises it and logged a console warning.

**A regression caught and fixed before commit**
- The first version server-rendered all seven city panels. Lighthouse dropped to a median of 56 with LCP swinging to 4.8 s. Cause, measured: Insights alone was 1,325 of the page's 3,766 DOM nodes, and Next embeds every server-rendered node a second time as RSC data — the HTML grew to 749 KB. Now only the active city is in the DOM: **2,637 nodes total (Insights 203), HTML 534 KB.**

**Verified (production build)**
- **Act 4: 18/18**, Act 3: 21/21, Act 2: 26/26, Act 1: 42/42 — **107/107**. City switches draw 8/8 icons on Mumbai, Bangalore and Jaipur.
- Visibility sweep: 95/95 animated blocks show when jumped to, at 1440 and 390.
- No horizontal overflow at 7 widths; axe 0 contrast violations at 360 / 390 / 1024 / 1440.
- Dark surfaces are now exactly the brief's: hero (stand-in for the video scrim), Platinum card, footer.
- tsc, ESLint, build clean.
- **Initial JS 278 KB** (Act 3: 393 KB). Lighthouse is indicative only this act: a system process (`mc-sustainability`) held ~97% CPU with 0.6–0.8 GB RAM free. Three runs under that load: performance 63–67, a11y / BP / SEO 100 / 100 / 100, **LCP 1.40–1.78 s and stable** (the regressed build swung to 4.8 s). Re-measure on a quiet machine in Phase 5.
- Screens: `artifacts/screenshots/act4/` (experts, insights, commitment).

### Phase 4, Act 5 — sections 17–19 + always-on chrome · 2026-11-19 · complete, committed
**Built**
- **§17 Guides + FAQ** (`GuidesFaq.tsx`, server; replaces `GuidesNews.tsx` and `FAQ.tsx`, Q6): one two-column section. Left: three guide cards with named author + `<time>` date, clip-path image reveal on first view, tinted placeholders until real photography (`image: null`), Sample tag. Right: the seven FAQ answers in a **native `<details name="faq">` accordion** — one open at a time, keyboard and screen-reader native, zero JS; smooth height via `interpolate-size` + `::details-content` where supported, instant elsewhere. FAQPage JSON-LD unchanged.
- **§18 Final CTA** (`FinalCTA.tsx`, server): "Your next chapter starts today.", primary "Get my offer in 24 hrs" + secondary "Talk to an expert", **both magnetic**. Warm white with sunrise glow (no fourth dark band); with the V4 film it switches to video + scrim + white text. `id="final-cta"` lets the mobile bar step aside.
- **§19 Reveal footer** (`Footer.tsx` server + new `FooterReveal.tsx`): espresso + brass; menus, phone, email, WhatsApp, two office addresses, social links, RERA, grievance officer, privacy/terms, Sample note. Large brass "Rooted in trust." whose letters rise on view (CSS). Fixed-underneath reveal **from 768px only and never under reduced motion**; a normal footer on phones.
- **Floating help** (`FloatingActions.tsx`): the brief's **single help button** (warm glass, ≥768px) opening a glass menu: Talk to an expert · WhatsApp · AI property assistant (only when `SHOW_AI_ASSISTANT`). The demo AI drawer moved to `AssistantDrawer.tsx`, loaded via `next/dynamic` only if the flag is on, now carrying the brief's "AI assistant. Answers may be wrong. Our team confirms everything." label.
- **Mobile sticky bar** (`MobileStickyCTA.tsx`): appears after the hero, hides while the Final CTA is on screen (IntersectionObserver via `useChromeVisibility`).
- **Custom cursor** (`CustomCursor.tsx`): soil dot + ring, "View" / "Drag" labels, `mix-blend-mode: difference` over `[data-cursor-blend]` (for the films). One rAF loop; CSS owns the look.
- **Magnetic CTAs** (`MagneticEnhancer.tsx` in the layout): one delegated listener; `TextRollButton magnetic` / `data-magnetic` opt in. Applied to the header CTA, hero "Get my offer", Check value and both Final CTA buttons. ≤8px, fine pointers only, off under reduced motion.
- **framer-motion and recharts are no longer imported anywhere.** Removed superseded components: `GuidesNews.tsx`, `FAQ.tsx`, `Reveal.tsx`, `WordReveal.tsx`, `CountUp.tsx`, `Magnetic.tsx` (all recoverable from git).

**Caught during verification**
- Wordmark read "Rootedintrust.": a lone regular space inside an `inline-block` letter collapses. Now a non-breaking space; gaps measure 28px.
- An unlayered `[data-magnetic]` transition outranked Tailwind's utilities and would have killed the Check-value button's width morph; the rule now carries `width` too.

**Verified (production build)**
- **Act 5: 28/28**, Act 4: 18/18, Act 3: 21/21, Act 2: 26/26, Act 1: 42/42 — **135/135**. Includes: FAQ exclusive open + keyboard, guide clip reveal, magnetic pull 5.8px (≤8), View/Drag cursor, help menu + Esc focus return, mobile bar shows after hero and hides at the Final CTA, footer fixed on desktop / in-flow on mobile and under reduced motion, no cursor under reduced motion, **no console errors or warnings**, no framer-motion script loaded.
- Visibility sweep: 107/107 animated blocks show when viewed, at 1440 and 390.
- No horizontal overflow at 7 widths; axe 0 contrast violations at 360 / 768 / 1440.
- tsc, ESLint, build clean.
- **Initial JS 224 KB** (Act 4: 278; baseline: 620). Lighthouse, 4 runs while the machine ran 67% CPU with 0.65 GB RAM free: **performance 68–73**, a11y / BP / SEO **100 / 100 / 100**, LCP 1.53–1.77 s, CLS 0, TBT 1.4–2.8 s. React DOM's hydration chunk no longer appears among the top main-thread costs. A quiet-machine median is Phase 5's job.
- Screens: `artifacts/screenshots/act5/` (guides-faq, final-cta, footer @1440 and @390, help-menu).

### Phase 4 summary (Acts 1–5)
| | Baseline | After Phase 4 |
|---|---|---|
| Initial JS (gz) | 620 KB | **224 KB** |
| Lighthouse performance | 48 | ~70 (68–73, loaded machine) |
| LCP | 6.6 s | **1.5–1.8 s** |
| a11y / BP / SEO | 97 / 96 / 100 | **100 / 100 / 100** |
| Contrast violations (full page) | not measured | **0** |
| Interaction checks | — | **135/135** |
| Sections built to the brief | — | **20 / 20** |

### Phase 5 — Polish and verify · 2026-11-19 · complete, committed
**Fixed**
- **Motion timing.**
  - Button text-roll 200 ms → 300 ms, so it reads as a roll, not a flicker.
  - Mobile reveal travel 14 px → 24 px, to match desktop's feel at phone scale.
  - The Check-value seedling morph moved from `width` to `clip-path`. It is now compositor-friendly, and the button keeps its width, so nothing around it reflows.
  - The header's height shrink stays, because the brief asks for it.
- **Keyboard.**
  - Added a "Skip to content" link as the first focusable element on every page. It targets `<main id="main" tabIndex={-1}>` on the home page and the stub pages.
  - Its padding had been reset by `focus:not-sr-only`, so the padding is restated under `focus:`.
- **Target size (WCAG 2.5.8, ≥24 px).**
  - The calculator and ROI range inputs are now 24 px tall.
  - The text links ("See full insights", "See all guides", the footer grievance email and every `link` button) are now at least 24 px.
  - The header search input fills its pill.
- **WebKit on http.** The CSP's `upgrade-insecure-requests` made Safari/WebKit upgrade `http://localhost` and load **no scripts or CSS at all**. It is now sent only when `NEXT_PUBLIC_SITE_URL` is `https://`. HSTS still covers production.
- **Paint cost.**
  - Dropped `filter: blur(8px)` on the sunrise glow. Its gradients already fade to transparent, so the blur was invisible but repainted on every drift frame.
  - Dropped `background-attachment: fixed` on `body`, which forces a full repaint on every scroll frame on mobile. Every section paints its own background, so neither change is visible (screenshot sheets checked).

**Tried and reverted**
- `content-visibility: auto` on the 14 below-the-fold sections: Lighthouse median 68 against 67, within noise.
- It **broke anchor links.** Unrendered sections used a placeholder height, so jumps to `#tiers` or `#insights` missed by up to 3,800 px, and two hover tests hit the wrong spot.
- Removed. Anchors land at 0 px again.

**Verified (production build)**
- **Interaction suites:** Act 1 42/42, Act 2 26/26, Act 3 21/21, Act 4 18/18, Act 5 28/28, plus the Phase 5 a11y suite 14/14, for **149/149** in total.
  - The a11y suite covers: skip link, Tab walk to the footer, a visible focus ring on every stop, no focus inside closed menus or sheets, and all targets ≥ 24 px.
- **Reduced motion:** 7/7. Nothing is hidden, there are no leaves, no cursor or magnetic effect, and the footer stays in the flow.
- **Visibility sweep:** 107/107 animated blocks show when jumped to at random, at 1440 and 390.
- **Three browsers:** Chromium, Firefox and WebKit at **360 / 390 / 768 / 1024 / 1280 / 1440 / 1920**, all with no horizontal overflow and 0 console errors. The flow smoke in Firefox + WebKit is 18/18.
- **Contrast (axe, full page, reduced motion, after a scroll-through):** 0 violations at 360 / 390 / 768 / 1024 / 1440, and on `/sell` and `/nri`. **Over-video contrast is not testable yet** because there are no films; that check comes after Phase 3.
- **Security:**
  - Headers present: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors / X-Frame-Options.
  - `/api/lead` answers 422 (invalid) / 200 (valid) / 422 (honeypot) / 429 (rate limit), and stores nothing.
  - The secrets scan finds 0.
  - Public env vars: only `NEXT_PUBLIC_SITE_URL` and the empty `NEXT_PUBLIC_TURNSTILE_SITE_KEY` placeholder. A Turnstile site key is public by design; the secret is server-only.
  - Only `.env.example` is tracked.
- **npm audit:** production 0; all dependencies 4 moderate (dev tooling).
- tsc, ESLint and the build are clean. **Initial JS 224 KB gz**, unchanged from Act 5; HTML 544 KB.
- **Screens:** `artifacts/screenshots/phase5/` (`sheet-desktop.png`, `sheet-mobile.png`, plus the full-page PNGs).

**Lighthouse: the 90+ target is not met, and this machine can't settle it**
- Lighthouse 13.6.0, mobile preset. Across 8 runs of one build, the benchmark index swung from 684 to 1,707 while VS Code and other apps held 60–70% CPU. Performance followed it, from 43 to 69.
- **Runs at a benchmark of 1,100 or more: median 66** (61 / 66 / 67).
- a11y / BP / SEO are **100 / 100 / 100** on every run. **LCP 1.54 s, CLS 0**: both targets are met and stable.
- The whole gap is TBT. Under 4× simulated throttling the page is now **rendering-bound, not script-bound**. Main-thread breakdown: Style & Layout ~2.1 s, Rendering ~0.9 s, Script eval ~1.4 s, plus one long unattributed task.
- **What would move it, in order:**
  1. Measure on a quiet machine, or on PageSpeed Insights after deploy. Throttled TBT here is several times what a mid-range phone sees.
  2. Cut the DOM. There are 2,637 nodes, and each is also embedded as RSC data. Candidates: Explore's five rows, the Comparison race and the Insights cards.
  3. Defer hydration of below-the-fold islands.
  - Content-visibility would have been step 2's shortcut, but it breaks anchors (see above).
- INP was not measurable in the lab; interaction handlers are delegated and rAF-batched.

**Definition of done (brief §14)**
| | Item | State |
|---|---|---|
| ✅ | All 20 sections (0–19) in order, design system and style keywords | done |
| ✅ | CTA levels and no-repetition navigation | done (one primary per section, secondary/tertiary per §6) |
| ⏳ | Hero, Earth Invest, Conscious Commitment and Final CTA films with posters | **blocked on Q8**; each slot renders a designed fallback |
| ⏳ | 8 clay stickers + 6 property renders in one style | **blocked on Q8** (Phase 3) |
| ✅ | Lenis + GSAP smooth; reduced motion respected everywhere | done; 60 fps still to confirm on your iPhone |
| ◐ | WCAG AA text, including over video | AA everywhere today; over-video waits for the films |
| ✗ | Lighthouse mobile 90+ in all four | a11y/BP/SEO 100; performance ~66 on this loaded machine; see the plan above |
| ✅ | Forms: server validation, bot protection, rate limit, DPDP consent, no browser secrets | done; Turnstile turns on when you add keys |
| ✅ | Security headers | done |
| ✅ | No invented numbers, reviews, partners or press; placeholders tagged Sample; legal items tagged | done; legal sign-off is yours |
| ◐ | VIDEO_PLAN.md, CREDIT_LEDGER.md, PROGRESS.md up to date | PROGRESS yes; the media files are created at Gate A |
| ✅ | Final desktop and mobile screenshot tour | `artifacts/screenshots/phase5/` |

**Real-iPhone checklist (Safari, about 10 minutes)**
1. Open the site, scroll top to bottom at normal speed. Smooth? No jumps when the address bar hides or shows?
2. Hero: is the headline visible instantly, with nothing covering it on first paint?
3. Tap the menu: the sheet opens and closes, the page behind doesn't scroll, and the swipe-back gesture still works.
4. Sell in 24 hrs: fill city, type and size, then Get my offer. On the second step, the keyboard must not cover the field you're typing in. Both consent boxes should start unticked.
5. Swipe the Explore rows, the "How it works" steps and the experts. Rows swipe sideways without dragging the page; the step dots follow.
6. The orange "Get my offer" bar appears after the hero and disappears at "Your next chapter starts today."
7. Calculators: drag every slider with a thumb. Easy to grab? Do numbers update while you drag?
8. FAQ: one answer open at a time, opening smoothly.
9. Settings → Accessibility → Motion → Reduce Motion **on**, then reload. Everything is visible at once, with no floating leaves.
10. Rotate to landscape on two or three sections; nothing should spill sideways.
11. Settings → Display → Text Size at the largest, then reload. Text grows without overlapping.
12. Anything that felt slow or janky: note the section name and I'll trace it.

### Cleanup — unused libraries removed · 2026-11-19 · committed
- **You said "remove them".** `framer-motion` and `recharts` were uninstalled. Neither was imported anywhere outside `_legacy-vite/`, which keeps its own package.json. The lockfile dropped about 420 lines.
- **Re-verified on a fresh production build:**
  - tsc, ESLint and the build are clean.
  - All suites pass: Act 1 42/42, Act 2 26/26, Act 3 21/21, Act 4 18/18, Act 5 28/28, a11y 14/14, cross-browser 18/18, and visibility 107/107 at 1440 and 390.
  - npm audit: production 0, all dependencies 4 moderate (unchanged).
  - Act 1's lead submit failed once on a cold server. Its 800 ms wait can be shorter than the API route's first response; it passed on the re-run. That's a test timing flake, not a site bug.

### Design iteration (user-directed) · 2026-11-25 → 27 · complete, committed
Each item below was your explicit request; together they override parts of the brief.

| Commit | Change |
|---|---|
| `b9d0298` | §5 "Sell your property the easy way" rebuilt as Opendoor's one-screen stepper: auto-advancing step list (active step expands with a filling timer bar, clickable, pauses on hover/focus) beside a media panel that swaps per step. Family photo saved to `public/images/polaroid-family.jpg`. |
| `b9980ff` | Your 4 clips wired to steps 1–4 (`public/videos/sell/`); step 5 placeholder, step 6 the family photo. Active clip plays, others pause/rewind. |
| `b53443c` | Your hero film transcoded (HEVC 52 MB → H.264/VP9, ≤2 MB desktop, ≤1 MB mobile, 110 KB AVIF poster) and set as `hero.media`. `CinematicVideo` autoplay bug fixed. Comparison polaroid now shows the family photo. |
| `ea14a55` | Hero: pure full-bleed video — headline, kicker, subhead and search card removed (your pick); sr-only `<h1>` kept for SEO. |
| `92fcf57` | §6 "An offer today, not in months" condensed to one screen: race clock, "We handle the hard parts" bento, fee card, paragraphs and closing line removed; compact Earth Spaces vs Traditional card. |
| `c7c4ea9` | Category strip uses the clay sticker PNGs again (NRI borrows the house). |
| `11d07a0` | Whole-site background flat white. |
| `21ad7a9` | Trust bar removed from the page (component + data kept). |
| `eb4ba7c` | Mobile §5: the active step's clip plays inline under its text. |
| `a4cf26e` | On-brand polish (you chose this over a generic neon/gradient template): ripple on CTAs/tiles/cards/steps, hairline grid floor + cream wave band in the Final CTA, twinkling sparkle line under every main heading, all stopped under reduced motion. Short-viewport padding keeps §5/§6 one screen. |

**Standing constraint:** §5 and §6 must each be exactly one screen on desktop — verified at 1920×1080, 1440×900, 1280×800 and 1366×768. Re-measure after any edit to them.

**Not re-run this iteration:** the full act 1–5 interaction suites (they live in a wiped scratchpad and assert the old hero, race clock and trust bar, so they'd need rewriting), Lighthouse, and the over-video contrast pass. Each change was checked with tsc, ESLint, a production build and targeted Playwright checks (0 console errors).

**Superseded by this iteration:** the hero search card, `StepSync.tsx` (deleted), `RaceClock.tsx` (unused), `TrustBar.tsx` (unused), `HeroSearchCard.tsx` (unused).

### New page flow · 2026-11-27 · committed
Your order: Hero (+ sticker strip) → Everything around your property (`CardRows`) → Sell your property the easy way → An offer today, not in months → Ready to sell? (`CheckValueBand`) → Every property has its place (`TierCards`) → Selling from abroad (`NRIBand`) → Testimonials (`Stories`) → Research (`Insights`) → FAQ (`GuidesFaq`) → Footer.
- **Removed from the page:** `TrustWhy` ("…deserves an explanation"), `EarthInvest`, `CalculatorSuite`, `ConsciousCommitment`. Components kept in the repo.
- **Kept although not in your list (awaiting your call):** the sticker strip (overlaps the hero), "Meet our experts" (after testimonials), and the Final CTA (leads into the footer).
- **LAUNCH BLOCKER — testimonials:** `SHOW_REVIEWS` is now `true` but `data/stories.ts` still holds 3 SAMPLE quotes. Every card and the section carry a visible Sample tag. Replace them with real, consented stories, or set the flag back to `false`, before launch.

### Later on 2026-11-27 · committed
- **Hero:** Cars24-style split tried (`c267aaa`), then at your request back to the **pure film, uncropped** at its own aspect (16:9 / 9:16 phones), below the white header (`77397df`). The offer form (`HeroSearchCard`) is unused on the home page.
- **House:** "Where would you like to begin?" is drawn as a house (burgundy roof, chimney, leaf in the gable) with the heading in the gable on desktop (`08d0ff0`).
- **Explore:** Buy row = six full-photo cards split from your grid (`scripts/split-grid.mjs`, `bb26f6c`); Sell/Loans = Higgsfield clay renders; Property check = Pexels photos. Sources in `media/IMAGE_SOURCES.md`, spend in `media/CREDIT_LEDGER.md` (11.50 credits).
- **How it works:** each clip plays to its end, then 6 → 1 loops; pause button instead of hover-pause (`b3ba5f9`).
- **Premium motion (`2f72982`):** new **"The 24-hour promise"** section after the house — pinned 24-hour dial on desktop, plays once on phones — ending with the **only** donation line on the site ("Everything we earn from it goes to charity", Legal review). Site-wide word-by-word heading reveals (after window load), curtain photo reveals, a two-row text ribbon. No new dependencies.
- **Open for you:** confirm the donation wording (what "earn" covers, which charity); real testimonials still a launch blocker; rights/model releases for supplied photos.

### Motion pass + NRI redesign · 2026-11-27 · committed
Your pasted brief: premium motion **without changing the design** (resting state pixel-identical), section by section, one commit each. Plus, at your request, a real redesign of the NRI section.
- **System (`9fec2ef`):** one timing scale in `lib/motion.ts` — ease `cubic-bezier(0.22,1,0.36,1)` registered as GSAP CustomEase `earth`; micro 200ms, reveals 600–900ms, stagger 60–90ms; transform/opacity/clip-path only. `[data-stagger]` groups and `[data-words]` in MotionProvider; wrappers in `components/motion/primitives.tsx`; shared `CountUp`.
- **Per section:** cards stagger in, lift 6px (`translate`), tilt ≤5°, press 0.97, **mouse drag with momentum + snap** on every row (`c72309a`); category strip lift 4px + sticker tilt (`e50f6a8`); step pulse on the 24-hour clock and the stepper (`201b692`); staggers for comparison, check-value, testimonials, Insights, final CTA; tier stack dims while covered; FAQ smooth in Safari/Firefox (`FaqMotion`, Chromium keeps CSS); cursor steps aside over form fields.
- **NRI desk redesign (`a93655f`):** "two clocks, one team" — your live time and India time on two photo cards with day/night and the real gap ("India is 5h 30m ahead"), then four photo service cards. Pexels photos (sources in `media/IMAGE_SOURCES.md`). TDS line carries a Legal review tag.
- **Verified:** tsc/ESLint clean, production build, 0 console errors. Resting-state shots (`scripts/compare-shots.mjs`, reduced motion, 1440 + 390): every section identical to before except NRI (redesigned) and sub-pixel anti-aliasing below it. §5/§6 still exactly one screen. Reduced motion: every new effect off.
- **Lighthouse mobile, median of 3 (13.6.0):** before 58 / 97 / 100 / 100, LCP 4.4 s, TBT 1,060 ms, CLS 0 → after **61 / 100 / 100 / 100**, LCP 4.4 s, TBT 860 ms, CLS 0. a11y fix: the clock headline's dimmed words now start at 0.55 opacity (3.5:1). The brief's "≥ 90 performance" target is **not** met — that gap predates this pass (LCP from the hero film, TBT from hydration) and needs its own perf phase.
- **Skipped (would change the design):** hero headline/card motion (the hero is a pure film now); marigold sweep, blur or soft shadows (off-brand).
