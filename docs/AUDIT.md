# Earth Spaces — Phase 1 Audit

Date: 2026-11-18 · Against `docs/REDESIGN_BRIEF.md` (v2) · **No code was changed in this phase.**

---

## 1. Stack detected

| Thing | Found |
|---|---|
| Framework | **Next.js 16.4.6**, App Router, Turbopack |
| Rendering | **Fully static (SSG)** — all 17 routes prerendered as `○ (Static)`. Not an SPA, so no prerendering question for Google. |
| React | 19.3.1 |
| Tailwind | **v4.3.5** — tokens live in an `@theme` block in `app/globals.css`. There is **no `tailwind.config`** file. |
| UI kit | shadcn/ui **built on Base UI** (`@base-ui/react` 1.9.0), not Radix. Triggers take `render={...}`, not `asChild`; Accordion takes `multiple={false}`, not `type="single"`. |
| Motion | `framer-motion` 14.14.0 — used heavily, including above the fold. `gsap` 3.15.1 is **installed but imported nowhere**. `lenis` 1.3.27 is wired up. |
| Other runtime deps | `recharts` 3.10.1, `embla-carousel-react` 8.6.0, `lucide-react` 1.74.0, `cn` 0.5.2, `shadcn` 4.23.0 |
| Fonts | `next/font/google` — Fraunces (opsz axis) + Manrope. **Not** self-hosted Fontsource, no fontaine fallbacks. |
| Hosting | **Unknown — needs an answer (Q7).** No `vercel.json`, no Dockerfile, no CI config. |
| Git | **This is not a git repository.** No `.git`, so there is no history, no secret-scanning baseline and no way to revert a bad phase. See Q10. |
| Legacy | `_legacy-vite/` holds the complete earlier Vite build, untouched. |

---

## 2. Baseline measurements

Production build (`next build`) + `next start` on :3100, Lighthouse 13.6.0, mobile form factor, simulated throttling, 1 run.

| Metric | Baseline | Brief target | Verdict |
|---|---|---|---|
| Performance | **48** | 90+ | ✗ |
| Accessibility | **97** | 90+ | ✓ (one failure, below) |
| Best practices | **96** | 90+ | ✓ |
| SEO | **100** | 90+ | ✓ |
| FCP | 1.2 s | — | ok |
| **LCP** | **6.6 s** | < 2.5 s | ✗ |
| **TBT** | **1,260 ms** | (INP < 200 ms) | ✗ |
| CLS | **0** | < 0.05 | ✓ |
| Speed Index | 5.3 s | — | ✗ |
| **Home-page initial JS (gzipped)** | **620 KB** across 14 scripts | ≤ 150 KB | ✗ — **4.1× over** |
| All static JS in `.next/static` (gzipped) | 629 KB | — | — |
| Home HTML | 239 KB | — | large, from SSR'd section markup |

**Root cause of the performance score.** ~25 section components are `'use client'` and nearly all of them use framer-motion scroll hooks (`useScroll`, `useTransform`, `whileInView`). Everything in `app/page.tsx` is server-rendered and then hydrated, so the browser parses ~620 KB of JS and runs 25 scroll-choreography components before the page settles. The `dynamic()` imports already in `page.tsx` split the code but do not reduce it, because all of it is still needed for the first interaction. CLS is already perfect, so this is purely a JS-weight and hydration problem — which is exactly what the brief's "GSAP + ScrollTrigger, loaded after the hero, framer-motion only for small component states" rule is designed to prevent. See Q3.

### Failures worth naming

- **`color-contrast` (10 nodes, the only a11y failure)** — `components/sections/Comparison.tsx:218` animates inactive timeline cards to `opacity: 0.5`, which drags the green-900 card titles and the white pills below 4.5:1 while they are inactive. Introduced by the comparison rework in the last session. Fix: raise the inactive state to ~0.72 and dim only the decorative layers, or hold text at full opacity and fade the card surface.
- **`errors-in-console`** — one 404. `Hero.tsx` points at `/videos/hero.mp4`, and `public/videos/` contains only `.gitkeep`. This resolves itself at the Higgsfield phase; until then it is the only console error.
- **`valid-source-maps`** — Turbopack production maps; cosmetic, ignore.

### npm audit

**20 vulnerabilities (18 high, 2 moderate).** *(Corrected in Phase 2 — the first version of this paragraph said all 20 were dev-only, which was wrong.)*

- **10 come through `shadcn`**, which is listed under runtime `dependencies`: `fast-glob`, `picomatch`, `micromatch`, `minimatch`, `ts-morph`, `@dotenvx/dotenvx` — glob-matching ReDoS / DoS issues inside the shadcn **CLI**. The app only uses one CSS file from that package at build time; nothing imports the CLI at request time and none of it reaches the browser. But because it is a runtime dependency, a production `npm install --omit=dev` would still install it on the server. Moving `shadcn` to `devDependencies` (Q13) removes all ten from production.
- **10 sit inside `eslint-config-next`'s dev tree** (`minimatch`, `tinyglobby`, `@typescript-eslint/*`). Dev-only.
- `npm audit fix --force` would pull breaking majors in both trees. Recommendation: move `shadcn` to devDependencies now (Q13), take the ESLint fix when `eslint-config-next` ships one.

### Dependency notes

- `gsap` is installed but unused — it becomes real in Phase 2.
- `cn` (0.5.2) is a real published package and `lib/utils.ts` is just `export { cn } from "cn"`. It works, but it is a 1-maintainer micro-package doing what `clsx` + `tailwind-merge` (both already installed) do. Worth replacing with the standard 4-line `cn` during Foundation; no new dependency, one fewer supply-chain surface.
- `shadcn` is listed as a **runtime** dependency because `globals.css` does `@import "shadcn/tailwind.css"`. That import is build-time only; the package belongs in `devDependencies`.
- Versions use `^` ranges throughout. The brief says pin exact versions.

---

## 3. The 20 sections vs the brief

Current home-page order (`app/page.tsx`): Hero · CategoryStrip · TrustWhy · SellEasyWay · Comparison · CheckValueBand · CardRows · ServiceIconRow · TierCards · EarthInvest · NRIBand · Experts · Insights · ConsciousCommitment · GuidesNews · FAQ · Stories · FinalCTA, wrapped in `FooterReveal`, with IntroLoader / ScrollProgress / Header / StickyCategoryNav / FloatingActions / MobileStickyCTA / CustomCursor outside `<main>`.

| # | Brief section | Exists? | Matches | Missing | Conflicts |
|---|---|---|---|---|---|
| 0 | Intro moment (non-blocking) | `IntroLoader.tsx` | once per session, ≤1.4 s, skipped under reduced motion | seedling drawn **inside the header logo**; thin terracotta top line | **Yes — it is a full-screen `fixed inset-0 z-[100]` white overlay that covers the hero.** The brief forbids anything covering the hero on first paint. |
| 1 | Header + 6 mega-menus | `Header.tsx`, `MegaMenu.tsx` | transparent→frosted, 72→64 px, hides on scroll down, search input, mega-menus with keyboard support | city selector; "Commercial" as its own menu; 1024–1279 px search-icon/city-chip state | Utility bar was deleted at your request (`UtilityBar.tsx` is now dead code). Menu set is Home/Buy/Sell/Invest/Services/Insights — needs reconciling with the brief's six. |
| 2 | Cinematic hero (V1) | `Hero.tsx`, `HeroSearchCard.tsx` | H1 in HTML, CSS word reveal pre-hydration, 3-tab glass card, qualifier line, 360 px fits | **the video itself (404)**, `<picture>` poster as LCP, scrim tokens, 1.08→1.0 settle, pause button, mobile 9:16 | LCP is 6.6 s because the LCP element is text behind 620 KB of JS, not a preloaded poster. |
| 3 | Category strip | `CategoryStrip.tsx` | 8 clay PNG stickers, marigold "24 hrs" CSS badge, mobile snap row, `id="category-strip"` | per-sticker tint cards (peach/sage/butter rotating); 48 px overlap (currently −128 px mobile / −120 px desktop); NRI desk as the 8th tile (currently "Home") | **You added a heading + intro paragraph above the tiles** (`categoryStripIntro`). The brief describes a bare strip. See Q5. |
| 4 | Trust bar | **No** | `trustBarItems` still sits in `data/trust.ts`, unused | the whole bar | **You explicitly told me to remove this.** The brief re-adds it. See Q4. |
| 5 | Sell the easy way | `SellEasyWay.tsx` | pinned sticky phone, 6 steps, real React screens, leaf progress line, mobile stepper | — | Pinning is framer-motion scroll-driven, not `gsap.matchMedia()`. |
| 6 | vs traditional + hard parts | `Comparison.tsx` (608 ln) + `ServiceIconRow.tsx` | two growing columns, scroll-driven race clock, status lines, "We handle the hard parts", open fee card | self-drawing line icons on the bento; bento *is* a 6-item grid but reads as an icon row | Earth work cards are content-sized, not day-proportional (deliberate, reported last session). Contrast bug at :218. |
| 7 | Our promises (6 cards) | **Partly** — `TrustWhy.tsx` | 6 columns with self-drawing line icons, staggered reveal | **the fee-waiver promise**, sage card for escrow, **Earth Spaces Assured badge + hover/tap checklist** | Current copy is "Why Earth Spaces" explanatory columns (your text), not the brief's six promises. Overlaps with §4's removal. |
| 8 | Check your value | `CheckValueBand.tsx` | 3 fields, submit → result card, price range, tier | **sunset band** (it is white/green-50 today), grain, sunrise glow, seedling loader morph, "Why this price?" with source + date per row, marker | Band colour and the whole "proof" block are missing. |
| 9 | Explore cards | `CardRows.tsx` | swipeable rows, "New" badges, 3D tilt, 4 row groups | clay cut-out renders (placeholder art today), "View" cursor label on these cards | **It also renders `CalculatorsCard` inside itself** — §12 is nested in §9 instead of standing alone. |
| 10 | Earth Invest (V2) | `EarthInvest.tsx` | bento of six, Earth Score + 4 bars, ROI teaser with 3 scenarios, sparklines on scroll, past-growth disclaimer | V2 video strip, "How we score" link, exit-desk line placement | Sits **after** TierCards; brief puts Invest at 10 and tiers at 11. |
| 11 | Choose your space | `TierCards.tsx` | Silver/Gold/Platinum sticky stack, dark Platinum, "Request private access" | brass light sweep, "Private · Invite-only · Under NDA" line | Platinum is `soil-900`, not espresso + brass. Order swapped with §10. |
| 12 | Calculator suite | `CalculatorsCard.tsx` | 4 tabs, sliders + number inputs, tweened numbers, donut | **one rates config file with source + date**, "Estimate only…" line on every result, partner-bank marquee | Not a section — it is a card inside `CardRows`. |
| 13 | NRI desk | `NRIBand.tsx` | PoA, video inspection, TDS/repatriation, CTA | **IST + visitor-local time-zone clock** | **It is `bg-green-900` (dark).** The brief wants a light **sage** band, and allows only two dark moments (Platinum, footer). |
| 14 | Meet our experts | `Experts.tsx` | monogram placeholders, name/city/languages/CTA | RERA agent ID field, "Sample" tag visible in the UI | No AI faces — correct. |
| 15 | Earth Insights | `Insights.tsx` | city tabs, 4 card types, charts draw on scroll, recharts | source + date on **every** card | Chart palette is green-700 + marigold with direct value labels — keep this, it passed CVD validation. green-700 + soil-500 **fails** protan. |
| 16 | Conscious Commitment (V3) | `ConsciousCommitment.tsx` | scroll-lit words, tree per deal, soil/water data | V3 video, drifting-leaf particles, **butter band** | **It is `bg-green-900` (dark)** — a third dark moment the brief does not allow. |
| 17 | Guides + FAQ | `GuidesNews.tsx` + `FAQ.tsx` | 3 guide cards with authors/dates, 7-item accordion | clip-path image reveal, **FAQPage JSON-LD** | They are **two separate stacked sections**; the brief wants one two-column section. |
| 18 | Final CTA (V4) | `FinalCTA.tsx` | heading, two magnetic buttons | V4 video, sunrise glow | — |
| 19 | Reveal footer | `Footer.tsx` + `FooterReveal` | page lifts, menus, huge Fraunces "Rooted in trust.", normal footer on mobile | office addresses, grievance contact (real data pending) | `bg-soil-900` + marigold, not **espresso + brass**. |
| — | Customer stories | `Stories.tsx` | built, placeholder content | **`SHOW_REVIEWS` flag — it does not exist, so this renders live** | Sits between FAQ and FinalCTA; brief puts it in Act 4 and hides it. |
| — | Floating help | `FloatingActions.tsx` | bottom-right, expert/WhatsApp/AI drawer, z-[70] | **`SHOW_AI_ASSISTANT` flag — does not exist, so the AI drawer is live**, and its form has no consent block, no server, no rate limit | Brief requires the assistant hidden until it runs behind a server proxy. |
| — | Mobile sticky CTA | `MobileStickyCTA.tsx` | appears after hero, hides at Final CTA | — | — |

**Score: 18 of 20 sections exist in some form.** §4 (trust bar) is absent by your instruction; §12 exists but is nested. Nothing needs to be built from zero except the video layer, the two flags, the forms backend and the SEO files.

---

## 4. Old colour tokens

The brief's named old tokens — cream `#F6EFE4`, sand `#EADBC8`, navy `#1F2E45`, terracotta `#C8693B` / `#A9532B` — **do not appear anywhere in the live app.** They survive only in the frozen Vite build: `_legacy-vite/src/index.css`, `_legacy-vite/src/components/IntroLoader.tsx`, `InvestLand.tsx`, `Services.tsx`, `_legacy-vite/public/favicon.svg`.

The real conflict is that the live app runs a **different** palette from the brief's: white / mist / linen + green + soil + marigold, with **green-700 `#2F6B45` as the single action colour**. The brief's EARTH BRIGHT makes **terracotta `#C2552A` the one action colour**, adds peach/sage/butter tints, and reserves green for verified/success states only.

Tokens are declared in exactly one place — `app/globals.css`, the `@theme` block (lines 6–21) plus the `:root` shadcn mapping (lines 71–89). Usage is spread across the app as Tailwind utility classes:

| Token | Files using it | Token | Files using it |
|---|---|---|---|
| `ink` | 38 | `soil-900` | 21 |
| `green-700` | 28 | `green-50` | 18 |
| `muted` | 28 | `green-900` | 17 |
| `soil-200` | 23 | `green-100` | 16 |
| `mist` | 14 | `marigold` | 13 |
| `soil-50` | 10 | `linen` | 8 |
| `soil-500` | 7 | `green-500` | 7 |
| `soil-700` | 6 | — | — |

Because every one of those is a `@theme` variable, the repaint is mostly a **token remap in one file** plus a targeted pass to move CTAs from green to terracotta and re-tint the four bands (§8 sunset, §13 sage, §16 butter, §11/§19 espresso). It is not a 38-file rewrite. See Q1.

---

## 5. Forms, privacy, secrets

| Check | State |
|---|---|
| Lead forms present | `CheckValueBand` (city/type/size), `HeroSearchCard` (tabs + fields), `FloatingActions` AI drawer, `Header` search, `CalculatorsCard` / `EarthInvest` sliders |
| Where they post | **Nowhere.** All `onSubmit` handlers are client-only `preventDefault` + local state. No `app/api/` directory at all. |
| `POST /api/lead` stub | Missing |
| DPDP consent checkbox | **Missing everywhere.** No consent, notice, purpose, retention or withdrawal text anywhere in the app. |
| Honeypot / Turnstile / rate limit / OTP | None |
| Server-side validation | None (no server to validate on). No `zod`. |
| Personal data collected | Only city/type/size today — no name, mobile, Aadhaar or PAN anywhere. Nothing is stored or logged. |
| Secrets in code | **Clean.** Grep for `api_key`/`secret`/`sk-…`/long literal tokens across `app`, `components`, `data`, `lib` returns nothing. No `NEXT_PUBLIC_*` variables exist. |
| `.env` files | None present |
| `.gitignore` | Exists and is correct: `node_modules/`, `.next/`, `out/`, `dist/`, `*.log`, `.env*`, `.DS_Store`, `next-env.d.ts` |
| `.env.example` | Missing |
| `SHOW_REVIEWS` / `SHOW_AI_ASSISTANT` | **Neither flag exists.** Both features render live. |
| Security headers | None — `next.config.ts` is an empty object |
| JSON-LD | None (no Organization, RealEstateAgent or FAQPage) |
| `robots.txt` / `sitemap.xml` | Neither exists (SEO still scores 100 because Lighthouse does not require them) |
| "Sample" tags | 16 `// SAMPLE — replace before launch` comments in `data/*.ts`, and placeholders like `[XXXX]`, `XX` are in the copy — but **no visible "Sample" chip renders in the UI**, which the brief requires |

The good news: there is no privacy exposure today because nothing leaves the browser. The gap is that none of the compliance scaffolding exists yet, and it all lands in Phase 2.

---

## 6. Plan

**Phase 2 — Foundation** (one session, no section redesign)
1. Repaint `globals.css` to EARTH BRIGHT: `:root` CSS variables + `@theme` mapping, page gradient, `--glow`, scrim and glass tokens, warm shadows, leaf focus ring. Then a mechanical pass moving CTAs green→terracotta and re-tinting the four bands.
2. Fonts: swap `next/font/google` for `@fontsource-variable/fraunces` + `@fontsource-variable/manrope` Latin subsets, preload 2 files, `font-display: swap`, fontaine fallbacks.
3. Grain overlay + sunrise glow as reusable primitives.
4. GSAP + ScrollTrigger + Lenis: one provider, `lenis.on('scroll', ScrollTrigger.update)` with the GSAP ticker driving Lenis, dynamically imported on idle **after** the hero paints; `gsap.matchMedia()` gating. Begin moving scroll choreography off framer-motion (see Q3).
5. Replace `IntroLoader`'s full-screen overlay with the in-logo seedling + terracotta top line.
6. Button system (primary/premium/secondary/tertiary), magnetic + text-roll, cursor labels, all behind `(hover: hover) and (pointer: fine)`.
7. `<CinematicVideo />` exactly as §9.7, with the poster as a real `<picture>`.
8. Form parts + DPDP consent block + `POST /api/lead` stub (validate, store nothing, `TODO: CONNECT BACKEND`), honeypot, Turnstile placeholder.
9. `SHOW_REVIEWS` / `SHOW_AI_ASSISTANT` flags, both false. Visible "Sample" chip component.
10. `.env.example`, `robots.txt`, `sitemap.xml`, JSON-LD from static data, security headers in `next.config.ts` once the host is known.
11. Playwright screenshot script (7 widths × 3 engines) + dev-only `/__styleguide`.
12. Fix the `Comparison.tsx:218` contrast bug and gate the hero `<video>` so the 404 stops.

**Phase 3 — Higgsfield.** Connect per §9.1, then Gates A→B→C→D, then ffmpeg post. Blocked on Q8.

**Phase 4 — Sections, one act per session.** Act 1 (0–4) → Act 2 (5–8) → Act 3 (9–13) → Act 4 (14–16) → Act 5 (17–19). Screenshot sheet + JS size + Lighthouse after each act.

**Phase 5 — Polish and verify.** The full §12 checklist.

**Biggest risk:** the 620 KB → 150 KB JS reduction. Everything else on the brief is additive craft work; that one is a structural change to how 25 components animate, and Lighthouse 90+ is unreachable without it. It is the subject of Q3 and I would rather settle it before Phase 2 than discover it in Phase 5.

---

## 7. Questions

Each has options and my recommendation; one line back is enough.

**Q1 — Palette.** The brief replaces the live green/soil palette with EARTH BRIGHT (terracotta the one action colour). You previously told me to ask before changing colours.
 (a) **Full repaint to EARTH BRIGHT — recommended.** It is the brief's own design system and the tokens live in one file.
 (b) Keep green/soil as-is, take only the new tints and the espresso/brass dark moments.
 (c) Hybrid: terracotta for CTAs only, green stays for trust/verified/success.

**Q2 — Fonts.** (a) **Self-host via Fontsource + fontaine — recommended** (no third-party connection, no shift). (b) Keep `next/font/google`, which already self-hosts at build time and works fine.

**Q3 — Motion engine / performance.** 620 KB of JS vs a 150 KB target, LCP 6.6 s vs 2.5 s, TBT 1,260 ms.
 (a) **Migrate all scroll choreography to GSAP ScrollTrigger, strip framer-motion from everything above the fold, and convert the static sections to server components — recommended.** It is the only route to Lighthouse 90+, and it is roughly a day of work across ~25 files.
 (b) Keep framer-motion everywhere and accept performance in the high 40s / low 50s.
 (c) Middle path: strip the first screen only, leave below-fold sections on framer-motion — probably lands around 65–75.

**Q4 — Trust bar (§4).** You told me to delete this; the brief re-adds it. (a) **Rebuild it with "Sample" tags where data is unconfirmed — recommended**, since the brief makes it the Act 1 trust beat. (b) Leave it out and let §7's promises carry the trust load.

**Q5 — Category strip heading.** You added "Where would you like to begin?" plus an intro paragraph; the brief describes a bare strip. (a) **Keep your heading — recommended**, it is your copy and it helps the section stand alone. (b) Drop it for the brief's bare strip.

**Q6 — Section order and placement.** The brief implies five moves: swap EarthInvest (10) before TierCards (11); lift `CalculatorsCard` out of `CardRows` into its own §12; merge `GuidesNews` + `FAQ` into one two-column §17; move `Stories` into Act 4 behind `SHOW_REVIEWS`; re-tint `NRIBand` sage and `ConsciousCommitment` butter so Platinum and the footer are the only dark moments. (a) **Do all five — recommended.** (b) Tell me which to skip.

**Q7 — Hosting.** Needed before I can write security headers. (a) **Vercel — recommended** for a Next 16 static app. (b) Netlify. (c) Cloudflare Pages. (d) Self-hosted Node.

**Q8 — Higgsfield.** Three things, per §9.1: route — (a) **official CLI, recommended** / (b) hosted MCP; whether your higgsfield.ai plan has unlimited **image** generations (if so, you make the keyframes on the website and we spend credits only on video); and your credit budget as a number. Note: the Higgsfield connectors in this session are not authorised yet — you would need to sign in via your claude.ai connector settings, or we use the CLI route.

**Q9 — Lead storage + OTP.** (a) **Build the `/api/lead` stub now and connect later — recommended.** (b) Name the destination now (Google Sheet / CRM / email / webhook) and I wire it. Also: which OTP service, or defer?

**Q10 — Git.** This project has no git repository, so there is no history, no revert and no secrets baseline. (a) **Let me run `git init` and make one commit as the pre-redesign baseline — recommended**, so each phase is revertable. (b) Leave it untracked. I will not touch git without your yes.

**Q11 — Hero headline (legal review).** The brief asks me to offer three: (a) keep **"Sell your property in 24 hours."** — recommended, strongest, and the qualifier line directly under it carries the condition; (b) "Get a verified offer in 24 hours."; (c) "A verified offer within 24 hours of inspection." — safest, weakest.

**Q12 — Real business data.** Still "Sample": RERA number, legal partner, escrow bank, partner banks, cities covered, tier prices, fees, team photos + RERA agent IDs, office addresses, phone, WhatsApp number, grievance officer. Send whatever is confirmed whenever you have it; everything renders with a visible "Sample" chip until then.

**Q13 — Cleanup, awaiting your word from earlier sessions.** Delete `_legacy-vite/`? Delete the 8 now-unused placeholder SVGs in `public/icons/`? Delete the dead `components/layout/UtilityBar.tsx`? Replace the `cn` micro-package with the standard `clsx` + `tailwind-merge` helper? Move `shadcn` to devDependencies and pin all versions exactly? My recommendation: yes to all of them, but no deletions happen without your go-ahead.
