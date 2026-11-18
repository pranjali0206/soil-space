# Earth Spaces — PROGRESS

> Read `docs/REDESIGN_BRIEF.md` and this file at the start of every session.
> Update this file at the end of every phase.

## Current phase

**Phase 1 (Audit) — complete. No code changed.** Findings in `docs/AUDIT.md`.

**Blocked on you:** questions Q1–Q13 in `docs/AUDIT.md` §7. Phase 2 (Foundation) cannot start until Q1 (palette), Q3 (motion engine) and Q10 (git) are answered; the rest can be answered as we go.

**Exact next step:** answer Q1, Q3, Q10 (one line each), then I begin Phase 2 — Foundation, starting with the EARTH BRIGHT token repaint in `app/globals.css`.

---

## Project facts

- **Stack:** Next.js 16.4.6 App Router + Turbopack, React 19.3.1, TypeScript ~5.9 (pinned — TS 7 breaks typescript-eslint), Tailwind **v4** (`@theme` in `app/globals.css`, no `tailwind.config`).
- **Rendering:** fully static, all 17 routes prerendered. Not an SPA — no prerendering question.
- **shadcn/ui here wraps Base UI, not Radix.** Triggers take `render={...}` not `asChild`; Accordion takes `multiple={false}` not `type="single" collapsible`.
- **Motion:** framer-motion 14 used in ~25 client components including above the fold. `gsap` installed but unused. `lenis` wired in `components/layout/LenisProvider.tsx` (eager, in the root layout).
- **Fonts:** `next/font/google` Fraunces (opsz) + Manrope. Not Fontsource yet.
- **Not a git repository.** No history, no revert, no secrets baseline.
- **Palette today:** white / mist / linen + green + soil + marigold, with **green-700 `#2F6B45` as the action colour** — different from the brief's terracotta-led EARTH BRIGHT.
- **Chart rule (validated, keep it):** green-700 `#2F6B45` + marigold `#E8A33D` with **mandatory direct value labels**. green-700 + soil-500 `#8A5A3C` **fails** CVD (protan ΔE 1.6).
- `_legacy-vite/` holds the complete earlier Vite build, untouched. The brief's named old tokens (cream/sand/navy/old terracotta) exist only there.
- Dev server: `npm run dev` → :3000. Production check: `npm run build && npx next start -p 3100`.

### Baseline (Lighthouse 13.6.0, mobile, simulated, 1 run, production build)

| | Baseline | Target |
|---|---|---|
| Performance | **48** | 90+ |
| Accessibility | **97** | 90+ |
| Best practices | **96** | 90+ |
| SEO | **100** | 90+ |
| LCP | **6.6 s** | < 2.5 s |
| TBT | **1,260 ms** | — |
| CLS | **0** | < 0.05 |
| Home initial JS, gzipped | **620 KB** | ≤ 150 KB |

Known failures: `color-contrast` ×10 (inactive cards at `opacity: 0.5`, `components/sections/Comparison.tsx:218`); one console 404 (`/videos/hero.mp4` does not exist); `valid-source-maps` (cosmetic).

`npm audit`: 20 vulns (18 high, 2 moderate), **all** in `eslint-config-next`'s dev tree (minimatch / tinyglobby / @typescript-eslint). Nothing in the runtime bundle. Leaving it; re-check each phase.

---

## Decisions made

- **2026-11-18** — Brief v2 saved verbatim to `docs/REDESIGN_BRIEF.md`. Phase 1 audit run with no code changes, per §12.
- **Earlier sessions (yours):** utility strip above the navbar removed; all headings bold; the 8 category icons are your supplied 3D sticker PNGs (normalised with sharp, 192×192, 97 KB total); a heading + intro added above the sticker tiles; the §4 trust-credentials bar removed and replaced with a "Why Earth Spaces" heading + intro above the 6 columns; §6 comparison rewritten with a scroll-driven race clock.
- **Earlier session (mine, with your sign-off):** performance parked at ~45 rather than chased further — the brief now reopens it as Q3.

---

## Waiting on me (you)

| # | Question | My recommendation |
|---|---|---|
| Q1 | Palette — repaint to EARTH BRIGHT? | **Full repaint** |
| Q2 | Fonts — Fontsource + fontaine? | **Yes, self-host** |
| Q3 | Motion engine — migrate to GSAP to hit 90+? | **Yes, full migration** |
| Q4 | Trust bar (§4) — rebuild it? You deleted it. | **Rebuild with "Sample" tags** |
| Q5 | Keep your category-strip heading? | **Keep it** |
| Q6 | Five section moves (order, calculators, guides+FAQ, stories, band colours) | **Do all five** |
| Q7 | Hosting, for security headers | **Vercel** |
| Q8 | Higgsfield route + unlimited images? + credit budget | **CLI route**; need your budget number |
| Q9 | Lead storage + OTP service | **Stub now, connect later** |
| Q10 | `git init` for a revertable baseline? | **Yes** |
| Q11 | Hero headline (legal) | **Keep "Sell your property in 24 hours."** |
| Q12 | Real business data (RERA, escrow bank, fees, team, addresses…) | Send when confirmed; "Sample" until then |
| Q13 | Cleanup: delete `_legacy-vite/`, unused SVGs, `UtilityBar.tsx`; replace `cn`; pin versions | **Yes to all** — no deletions without your word |

Full wording, with options, in `docs/AUDIT.md` §7.

---

## Higgsfield budget and gates

- **Route:** not chosen (Q8). The Higgsfield connectors in this session are **not authorised** — sign in via claude.ai connector settings, or we use the official CLI.
- **Unlimited image generations on your plan?** Unknown (Q8).
- **Credit budget:** not set (Q8). Nothing will be generated before you give a number.
- **Spend to date: 0 credits.** `media/VIDEO_PLAN.md` and `media/CREDIT_LEDGER.md` do not exist yet — they are created at Gate A.

| Gate | What it approves | State |
|---|---|---|
| A | `media/VIDEO_PLAN.md` — every shot, model, prompt, estimated credits + 20% reserve | not reached |
| B | The still keyframes | not reached |
| C | Image-to-video model pick (two cheapest, shortest, lowest res) | not reached |
| D | The final clips | not reached |

Shots: V1 hero (16:9 + 9:16), V2 Earth Invest, V3 Conscious Commitment, V4 Final CTA, V5 commercial (optional), V6 room tour (later, ask first). Plus stills: hero posters, 8 clay stickers as one 4×2 grid, 6 property renders as one 3×2 grid.

---

## Phase log

### Phase 1 — Audit · 2026-11-18 · complete
- Saved brief v2 verbatim to `docs/REDESIGN_BRIEF.md`; created this file.
- Detected the stack (Next 16 / React 19 / Tailwind v4 / Base-UI shadcn / static SSG).
- Compared all 20 brief sections against the code — **18 of 20 exist in some form**; §4 absent by your instruction, §12 exists but is nested inside §9. Table in `docs/AUDIT.md` §3.
- Traced old colour tokens: the brief's named ones exist **only** in `_legacy-vite/`; the live conflict is green-700 vs terracotta as the action colour, declared in one file (`app/globals.css`).
- Audited forms, secrets and `.gitignore`: no API routes, no DPDP consent anywhere, no bot protection, **no secrets in code**, `.gitignore` correct, `.env.example` missing, both feature flags missing so `Stories` and the AI assistant render live.
- Ran `npm audit`, a production build, bundle measurement and a Lighthouse mobile baseline. Numbers above.
- Wrote `docs/AUDIT.md` with a 5-phase plan and 13 questions.
- **No source file was modified.**

### Phase 2 — Foundation · not started
Blocked on Q1, Q3, Q10. Plan in `docs/AUDIT.md` §6.
