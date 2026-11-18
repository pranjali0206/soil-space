# Earth Spaces — PROGRESS

> Read `docs/REDESIGN_BRIEF.md` and this file at the start of every session.
> Update this file at the end of every phase.

## Current phase

**Phase 2 (Foundation) — complete and committed.**

**You chose to run Act 1 before Higgsfield.** Phase 3 (video) is deferred until you answer Q8; the hero keeps its espresso fallback and `<CinematicVideo />` takes the film later with no layout change.

**Exact next step:** on "continue", start **Phase 4 — Act 1** (sections 0–4: intro, header, hero, category strip, trust bar). Migrate those sections from framer-motion to GSAP/CSS and to server components where possible; retire the legacy colour aliases they use. Open Act 1 questions Q4, Q5, Q11 will be built on my recommended defaults unless you answer first: rebuild the trust bar with "Sample" tags, keep your category-strip heading, keep the "Sell your property in 24 hours." headline with a Legal-review tag. End with desktop + mobile sheets, JS size and a Lighthouse check, then commit.

---

## Project facts

- **Stack:** Next.js 16.4.6 App Router + Turbopack, React 19.3.1, TypeScript ~5.9 (pinned — TS 7 breaks typescript-eslint), Tailwind **v4** (`@theme` in `app/globals.css`, no `tailwind.config`).
- **Rendering:** static SSG for every page; `/api/lead` is the only dynamic route.
- **shadcn/ui here wraps Base UI, not Radix.** Triggers take `render={...}` not `asChild`; Accordion takes `multiple={false}` not `type="single" collapsible`.
- **Git:** initialised. Baseline `c11d499`. **Commit at the end of every phase** (your standing instruction); local only, never pushed.
- **Tokens:** EARTH BRIGHT lives in `app/globals.css` — `:root` CSS variables, then `@theme inline`. Canonical Tailwind names: `bg`, `bg-warm`, `hairline`, `input-border`, `tint-peach|sage|butter`, `ink`, `ink-muted`, `soil`, `terracotta`, `terracotta-hover`, `terracotta-text`, `sunset`, `leaf`, `leaf-deep`, `marigold`, `espresso`, `brass`, `espresso-muted`.
- **Legacy aliases:** the v1 names (`green-*`, `soil-*`, `mist`, `linen`, `muted`) still compile and resolve to their nearest EARTH BRIGHT value. **`green-700` → `leaf-deep`** (it is mostly small text; `leaf` would be 4.4:1 on sage). Each act retires the aliases it touches; the block goes at the end of Phase 4.
- **Motion:** `components/motion/MotionProvider.tsx` dynamic-imports GSAP + ScrollTrigger + Lenis on the first idle callback. GSAP's ticker drives Lenis; `lenis.on('scroll', ScrollTrigger.update)`; `gsap.matchMedia()` splits desktop/mobile; reduced motion skips it entirely. Any element with `data-reveal` (optional `data-reveal-delay`, `data-reveal-y`) gets a one-time rise. framer-motion is still used by the v1 sections until each act migrates them.
- **CTA system:** `components/motion/TextRollButton.tsx` — `solid` (primary, terracotta), `brass` (premium, Platinum only), `outline-soil` (secondary), `link` (tertiary), plus `white` / `outline-white` for over-video. `outline-green` is a deprecated alias of `outline-soil`.
- **Video:** `components/media/CinematicVideo.tsx` per §9.7. Hero media is `hero.media` in `data/search.ts` — `null` until Phase 3.
- **Forms:** `components/forms/FormParts.tsx` (TextField, SelectField, Honeypot), `components/forms/ConsentBlock.tsx` (DPDP, two unticked boxes), `lib/lead.ts` (one validator for browser + server), `app/api/lead/route.ts` (stub: validates, honeypot, Turnstile when configured, 5/min/IP rate limit, **stores nothing**, logs no personal data). Consent copy: `data/legal.ts` (Sample).
- **Flags:** `lib/flags.ts` — `SHOW_REVIEWS = false`, `SHOW_AI_ASSISTANT = false`. Both are wired.
- **Markers:** `components/ui/SampleTag.tsx` — `<SampleTag />` (visible everywhere) and `<LegalReviewTag />` (dev builds only).
- **SEO:** `app/robots.ts`, `app/sitemap.ts`, `components/seo/JsonLd.tsx` (escapes `<`). RealEstateAgent JSON-LD in the layout (real fields only), FAQPage JSON-LD on the home page. Origin from `NEXT_PUBLIC_SITE_URL` (not a secret).
- **Security headers:** `next.config.ts` — CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors 'none' + X-Frame-Options, `poweredByHeader: false`. CSP needs `'unsafe-inline'` for scripts (Next's own bootstrap + the intro script).
- **Fonts:** kept on `next/font/google` — see Decisions.
- **Chart rule (validated, keep it):** green `#2F6B45`-family + marigold with **mandatory direct value labels**. Green vs soil-brown **fails** CVD (protan ΔE 1.6).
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
- **2026-11-18 — Footer wordmark** is now brass on espresso (was white at 10% — 1.36:1, failing). The brief specifies brass, so this was applied ahead of Act 5.

---

## Waiting on me (you)

| # | Question | My recommendation | State |
|---|---|---|---|
| Q1 | Palette | Full repaint | ✅ answered |
| Q2 | Fonts — Fontsource + fontaine? | **Keep next/font** (see Decisions) | proceeded on next/font — say if you want Fontsource anyway |
| Q3 | Motion engine | Full migration | ✅ answered |
| Q4 | Trust bar (§4) — rebuild it? You deleted it. | **Rebuild with "Sample" tags** | open — needed at Act 1 |
| Q5 | Keep your category-strip heading? | **Keep it** | open — needed at Act 1 |
| Q6 | Five section moves (order, calculators, guides+FAQ, stories, band colours) | **Do all five** | open — needed at Acts 3–5 |
| Q7 | Hosting | **Vercel** | proceeded assuming a Next-served host |
| Q8 | Higgsfield route + unlimited images? + credit budget | **CLI route**; need a number | open — **blocks Phase 3** |
| Q9 | Lead storage + OTP service | Stub now, connect later | stub built; destination still open |
| Q10 | git | Yes | ✅ done, `c11d499` |
| Q11 | Hero headline (legal) | **Keep "Sell your property in 24 hours."** | open — needed at Act 1 |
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
