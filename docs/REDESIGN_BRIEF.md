EARTH SPACES — REDESIGN PROMPT FOR CLAUDE CODE (v2)
Award-winning premium redesign of the existing site + Higgsfield cinematic video pipeline
0. FIRST THING TO DO (before anything else)
Save this entire message, unchanged, as docs/REDESIGN_BRIEF.md in this project.
Create docs/PROGRESS.md with these headings: Current phase · Project facts · Decisions made · Waiting on me · Higgsfield budget and gates · Phase log.
Then start Phase 1 (Audit) from section 12.

Memory rule: this is a long project and your context will reset between sessions. At the start of every session, read docs/REDESIGN_BRIEF.md and docs/PROGRESS.md. At the end of every phase, update docs/PROGRESS.md (what's done, decisions, open questions, exact next step) and give me a 5-line summary: what changed, what's left, decisions needed, risks, next step. When I say "continue", do the next phase listed in PROGRESS.md.

1. YOUR ROLE AND THE GOAL

You are a senior creative developer and award-winning digital art director, working at the level of studios that win Awwwards Site of the Day, FWA of the Day and CSS Design Awards. You combine pixel-perfect front-end engineering, cinematic art direction and calm, nature-inspired motion design.

Take the existing Earth Spaces website in this project and redesign it to Awwwards Site-of-the-Day quality. It should look and feel like a national premium brand, on the level of Sotheby's International Realty, Isprava, Aman Residences and Apple product pages, while keeping Earth Spaces' own earthy, warm, honest, rooted-in-trust identity.

Do not rebuild from scratch. Audit what exists, keep the working flow and content, and upgrade design, motion, media, performance, security and polish section by section.

The test: if an Awwwards juror opened this site, they should feel calm, trust and craft within 3 seconds, and understand the main promise without scrolling.

2. THE BRAND IN ONE PARAGRAPH

Earth Spaces helps people in India sell property fast. Motto: "Sell your property in 24 hours." Brand line: "Rooted in trust." A document-ready seller gets a verified offer and token money within 24 hours of inspection, with registration and full payout in 3–15 days. Offers come from a verified buyer and investor network, not Earth Spaces' own money, so copy always says "verified offer", never "we buy your home". One team handles the title check, documents, bank NOC, registration and namantaran. The brand is rooted in the earth: honest, calm, respectful of land, with a tree planted for every deal. Audience: sellers first, then buyers, investors, NRIs and Platinum clients (₹25 Cr+).

Tone of voice: business-clear first, emotional second. Short sentences in warm, respectful Indian English. Sentence case everywhere. Never write "No.1", "best ever", "guaranteed returns", or any invented number, review, partner, award or press mention. "Cars24 for property" is an internal description only: never put it in UI copy, metadata, alt text or code.

3. MASTER STYLE KEYWORDS (the aesthetic DNA — apply everywhere)

Overall direction Awwwards Site of the Day · FWA-level craft · award-winning premium real estate website · biophilic editorial minimalism · warm quiet luxury · luxury editorial layout · cinematic storytelling · scroll-driven narrative (scrollytelling) · Apple-style product storytelling · Sotheby's / Isprava restraint · "luxury through restraint" · national premium brand feel · nature-inspired, calm, grounded, honest · rooted, earthy, warm, human

Surfaces and morphology

Warm glassmorphism: bright white frosted glass with a faint warm tint, a 1px white inner highlight border and a soft warm shadow. Use it only on the hero search card, the frosted sticky header and the floating help menu. Never cold blue glass. (Exact values are in section 4.)
Liquid glass accents: a subtle refractive edge highlight and specular sheen on the hero search card and the outer edge of primary pill buttons (never behind button text).
Soft claymorphism / tactile 3D: the 8 category stickers and the cut-out property renders (soft rounded volumes, matte clay finish, gentle ambient occlusion, warm key light).
Bento grid layouts for Explore, "We handle the hard parts" and Earth Invest.
Soft grain / film-grain noise overlay (1.5–3% opacity, lighter on white) on warm-white sections and the sunset band, for a tactile, printed feel. Grain is added in CSS only, never baked into videos.
Sunrise glow: soft, blurred peach, sage and butter radial blobs behind key sections.
Organic blob image masks, soft leaf-curve section dividers, rounded 24–32px card radii.
Sage trust mode: sage-tinted cards with leaf-deep icons for escrow, legal, loans and NRI.
Two dark moments only: the Platinum card and the reveal footer, in espresso and brass.
Duotone imagery for small editorial thumbnails; cinematic full-bleed photography everywhere else.

Layout 12-column grid with intentional grid-breaking · asymmetrical editorial composition · generous negative space · full-bleed imagery · split-screen sections · overlapping layered depth · sticky pinned sections (at most 2 pinned on mobile) · horizontal swipe rows · 8pt spacing system · max content width 1320px · section padding 120–160px desktop / 72–96px mobile.

Typography Oversized editorial typography · display serif headlines · serif + grotesk pairing · tight display tracking (−0.02em) · strong type-scale contrast · kinetic split-text reveals · line-by-line mask reveals · tabular figures for prices · outlined or italic serif accent words used sparingly.

Motion Calm, nature-like motion · slow growth and soft settling, never bouncy · Lenis smooth scrolling · GSAP ScrollTrigger choreography · scroll-lit text · parallax depth layers · clip-path image reveals · text-mask reveals · magnetic buttons · text-roll buttons · custom cursor with "View" / "Drag" labels · 3D card tilt · leaf-burst micro-interaction · count-up numbers · reveal footer · 60fps · prefers-reduced-motion fully respected.

Quality bar Pixel-perfect · design-token driven · fully responsive and mobile-first · WCAG 2.2 AA · semantic HTML and SEO-ready · Lighthouse mobile 90+ · CLS < 0.05 · LCP < 2.5s · no layout shift from fonts or video · zero console errors.

4. DESIGN SYSTEM — COLOUR THEME "EARTH BRIGHT"

A bright, airy, white-based theme with a soft warm-white gradient, earthy accents and glowing pastel tints. It should feel like morning sunlight on fresh land: clean, open, optimistic and premium, never clinical and never loud.

Define every token as a CSS variable in :root, then connect it to Tailwind: v3 through theme.extend in tailwind.config, v4 through an @theme block in CSS. Check which version the project uses first. Replace any old tokens (cream
#F6EFE4, sand
#EADBC8, navy
#1F2E45, old terracotta
#C8693B /
#A9532B). All contrast ratios below were calculated and pass WCAG 2.2 AA.

Backgrounds and surfaces (~60%)

Token	Hex	Use
--bg
#FFFFFF	Page background, cards
--bg-warm
#FFF8F1	Alternate sections, input fields
--hairline
#EFE7DD	Decorative card borders and dividers only (1.2:1, never the only edge of a control)
--input-border
#93847A	Borders of inputs, selects, checkboxes, sliders (3.4:1 or better)
--tint-peach
#FDEBDD	Sticker cards, glow blobs, chips
--tint-sage
#E6F2EA	Sticker cards, trust cards, NRI band, glow blobs
--tint-butter
#FFF4DC	Sticker cards, Conscious Commitment band, glow blobs

Text (~30%)

Token	Hex	Use	Contrast
--ink
#1F1A17	All body text	17.2:1
--ink-muted
#6B5E55	Captions, labels	6.3:1 white, 5.9:1 warm white
--soil
#5B3A29	Headings, line icons, outline buttons	10.1:1

Accents (~8%) and signals (~2%)

Token	Hex	Use	Rule
--terracotta
#C2552A	The one action colour: primary buttons, active tab	White text 4.54:1 (no headroom)
--terracotta-hover
#A8461F	Hover and pressed state of primary buttons	White text 5.9:1. Buttons only ever get darker on hover, never lighter
--terracotta-text
#B24A22	Small terracotta text and links	5.4:1
--sunset
#E2733A	Check-your-value band, large accents	Ink text only (5.5:1). Never white or muted text
--leaf
#2F7D4F	Verified badges, success, focus rings	White text 5.0:1
--leaf-deep
#266B44	Small green text	6.4:1 white, 5.6:1 sage
--marigold
#F2A93B	Only the "24 hrs" badge and tiny highlights	Ink text 8.6:1. Never text on white

The two dark moments

Token	Hex	Use
--espresso
#3A2618	Platinum card, reveal footer, video scrim (warm-white text 13.6:1)
--brass
#C9A46A	Platinum details, footer wordmark (6.1:1 on espresso)
--espresso-muted
#D8CABB	Secondary text on espresso (8.9:1)

Gradients, glows and text over video

css
:root {
  --page-gradient: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 35%, #FFF8F1 100%);
  --glow:
    radial-gradient(40% 50% at 15% 20%, rgba(253,235,221,.7), transparent 70%),
    radial-gradient(35% 45% at 85% 30%, rgba(230,242,234,.6), transparent 70%),
    radial-gradient(30% 40% at 50% 90%, rgba(255,244,220,.6), transparent 70%);
  /* Text over video. These values pass on the brightest frame: */
  --scrim-desktop: linear-gradient(90deg, rgba(58,38,24,.72) 0%, rgba(58,38,24,.72) 40%, rgba(58,38,24,0) 75%); /* 5.9:1 */
  --scrim-mobile:  linear-gradient(0deg,  rgba(58,38,24,.75) 0%, rgba(58,38,24,.72) 45%, rgba(58,38,24,0) 80%); /* 6.5:1 */
  --glass: rgba(255,255,255,.90); /* + backdrop-filter: blur(24px) saturate(160%) — muted text 5.2:1 over dark video */
}
body { background: var(--page-gradient); color: var(--ink); }
The sunrise glow sits behind the hero's bottom edge, Check your value, Earth Invest and the Final CTA. It drifts slowly (20–30s) on desktop only.
On mobile, glass becomes a solid rgba(255,255,255,.96) with no blur (for speed).
Never use colourful multi-stop gradients on buttons, text or cards.

Colour usage rules (these make it premium)

One accent per screen. Terracotta is the only action colour.
Neutral sections alternate white and warm white.
Tinted bands only for: Check your value (sunset), NRI desk (sage) and Conscious Commitment (butter), never two next to each other. Other trust items use sage cards inside neutral sections.
Every category sticker sits on its own soft tint (peach, sage, butter, rotating).
The photography and video carry the colour. The UI stays quiet around them.
Cards: white, 1px hairline border, 24–32px radius, warm shadow.

Typography

Headlines: Fraunces (variable) 500–600. Hero 64–80px desktop and 38–42px mobile, line height 1.02–1.08, fluid clamp(). Use the default weight file; the SOFT axis only if a Latin subset stays under 45 KB.
Body and UI: Manrope 400/500/600, 16–18px, line height 1.6. Prices use tabular-nums.
Eyebrows: Manrope 600, 12–13px, uppercase, letter-spacing 0.14em.
Self-host both fonts (@fontsource-variable/fraunces, @fontsource-variable/manrope) as Latin subsets. Preload at most 2 files, use font-display: swap, and generate fallbacks with fontaine so nothing shifts.

Motion tokens Easing ease-earth: cubic-bezier(0.22, 1, 0.36, 1) · reveals 600–900ms, stagger 60–90ms, travel 24–40px, never overshoot · image settle 1.08 → 1.0 over 1.4s · hover 250–350ms · animate only transform, opacity and clip-path.

Elevation and icons Warm, soil-tinted shadows only, e.g. 0 1px 2px rgba(91,58,41,.05), 0 16px 48px -16px rgba(91,58,41,.14). No grey or black shadows. Line icons at 1.5px stroke with rounded caps, in soil or leaf-deep. Focus ring: 2px --leaf outline, 3px offset.

5. TECH RULES
First detect: framework (Next.js, Vite or other), rendering mode (SSR, SSG or client-only SPA), React and Tailwind versions, router and hosting.
Keep the stack: React + Tailwind + shadcn/ui. GSAP + ScrollTrigger + Lenis for scroll choreography. Framer Motion only if it's already installed, only for small component states, and never on the first screen's code.
Sync Lenis and ScrollTrigger: lenis.on('scroll', ScrollTrigger.update), with the GSAP ticker driving Lenis.
Load GSAP and Lenis after the hero has appeared (dynamic import when idle). The hero's own entrance uses CSS only.
gsap.matchMedia() turns heavy effects off on mobile and under prefers-reduced-motion: reduce.
Custom cursor, magnetic buttons and 3D tilt run only under @media (hover: hover) and (pointer: fine).
Lazy-load every section below the fold; code-split the calculators, charts and Earth Invest.
Images: AVIF + WebP with srcset/sizes, explicit width and height, loading="lazy" except the hero poster (fetchpriority="high").
Placeholder data shows a visible "Sample" tag and a // TODO: REAL DATA comment.
Flags, both default false: SHOW_REVIEWS, SHOW_AI_ASSISTANT.
Pre-approved tools (no need to ask): dev only: playwright (Chromium, Firefox, WebKit), lighthouse, sharp, fontaine, ffmpeg (system), rembg in a Python venv outside the repo. Runtime: gsap, lenis, the two Fontsource packages, and zod only if no validator exists. Anything else: ask me. Pin exact versions.
6. CTA RULES AND NAVIGATION
Level	Style	Where
Primary	Filled terracotta pill, magnetic, text-roll	Header "Sell in 24 hrs", hero "Get my offer", Check your value, Final CTA, mobile sticky bar
Premium	Brass outline on espresso	Platinum "Request private access" only
Secondary	Soil outline pill, at most one per section	"Book a free inspection", "Talk to the NRI desk", "Book a call"
Tertiary	Terracotta text link with an arrow	Cards, guides, calculators

The page pauses for a decision at exactly 4 sections: the hero, Check your value, Platinum and the Final CTA.

Navigation without repetition: the header has the 6 menus. The category strip is the only place stickers appear. The hero card has 3 tabs (Sell in 24 hrs · Buy · Invest); Commercial is a property type inside them, and Rent is hidden until launch. Explore shows sub-products only.

7. THE PAGE FLOW (20 sections, numbered 0–19 — keep this exact order)

The page answers the visitor's questions in order: What is this? → Can I trust it? → How does it work? → What will I get? → What else? → Who's behind it? → Act.

ACT 1 — THE HOOK

0. Intro moment (non-blocking). The hero is visible from the first paint, always. On the first visit per session, a seedling line drawing grows inside the header logo (SVG stroke-dashoffset, at most 900ms), with a thin terracotta line along the top. Nothing covers the hero. Skipped under reduced motion.

1. Header. Logo · city selector · search · 6 menus with mega-menus: Sell in 24 hrs · Buy · Invest · Commercial · Services · Insights · Login · "Sell in 24 hrs" primary button. Services contains Home loans, Property check, Legal & registration and NRI desk.

Over the hero: transparent with white text over a soft top shade.
On scroll: shrinks to 64px and becomes bright white frosted glass with ink text. Hides on scroll down and returns on scroll up.
At 1024–1279px, search becomes an icon and the city becomes a chip. Below 1024px, everything moves into a full-screen menu.
Mega-menus open with a soft fade and 12px rise, with a featured image card on the right. They work by keyboard (arrow keys, Escape).

2. Cinematic hero (Higgsfield video V1).

Full-bleed golden-hour cinematic video of an Indian home wrapped in greenery. The poster image is the LCP element; the video fades in after it can play.
Desktop scrim on the left; bottom scrim on mobile.
H1 (Fraunces): "Sell your property in 24 hours." (or the version I approve at the legal check). It sits in the HTML and is visible on first paint, with a quick word-by-word mask reveal (at most 800ms).
Subhead directly under it, in body size: "A verified offer and token money within 24 hours of inspection. Registration in 3–15 days."
Kicker in small italic serif: "Your land holds your story."
Right side: warm glassmorphism search card with tabs Sell in 24 hrs (default) · Buy · Invest and a sliding indicator. Sell asks only city, property type and size, then "Get my offer".
Small line under the card (readable, at least 4.5:1): "Offer timing applies to document-ready properties after inspection. Registration and full payout take 3–15 days."
The image settles from 1.08× to 1.0×. Slow parallax on desktop only. A visible pause video button.
At 360px wide, the H1, subhead and "Get my offer" button are all visible without scrolling.

3. Category strip (rises from the hero's bottom edge, overlapping it by 48px). 8 soft clay 3D stickers, each on its own tint card: Sell in 24 hrs (with a marigold "24 hrs" badge made in CSS) · Buy · Invest · Commercial · Home loans · Property check · Legal & registration · NRI desk. They lift 6px on hover. On mobile they become a horizontal swipe row with scroll-snap.

4. Trust bar. RERA number · legal partner · escrow bank · partner banks · cities covered. Hairline dividers and line icons. Count-up on real numbers only; anything unconfirmed shows "Sample" and doesn't animate.

ACT 2 — THE PROMISE

5. Sell the easy way. Pinned section: a sticky phone mockup on the right, 6 steps scrolling on the left: Estimate → Show us your property → Legal check → Final offer → Token → Registration. The phone screen cross-fades to the matching UI, built as real React components (not images). A vertical progress line fills in leaf green. On mobile it's a swipeable stepper that isn't pinned.

6. Earth Spaces vs traditional + "We handle the hard parts". Two columns of timeline bars that grow on scroll. Earth Spaces: offer and token within 24 hrs of inspection, registration on days 3–15. Traditional: broker, visits, haggling, paperwork, labelled "typically months". Then a "We take over from here" divider. Below: a bento grid (buyer search, title check, documents, bank NOC, registration, namantaran) with self-drawing line icons, plus an open fee card (fixed fees vs variable costs, Sample until real).

7. Our promises. Six cards: Offer within 24 hours of inspection, or the service fee is waived · Token protected in escrow (sage card) · Every title verified · Transparent price with proof · One team from offer to namantaran · Private Platinum desk. Staggered fade-up. Earth Spaces Assured badge with a checklist that opens on hover and on tap or focus.

8. Check your value. A wide sunset band (ink text) with soft grain and sunrise glow. Three fields: city, type, size. On submit the button morphs into a seedling loader, then a result card unfolds: price range, tier, and "Why this price?" (circle rate, recent registered deals, asking prices, and a marker showing where the estimate sits), each with source and date. Sample until real data exists. Secondary CTA: "Book a free inspection".

ACT 3 — EXPLORE

9. Explore cards. Swipeable rows of sub-products with clay cut-out 3D renders and "New" badges.

Buy: Homes under ₹1 Cr · Premium homes · Luxury & Platinum · New projects
Sell: Check value · Fix my papers · Sell & upgrade
Loans: Home loan · Loan against property · Balance transfer · Credit score
Property check: Title report · Encumbrance check · Land records / namantaran status · RERA project check

Cards get 3D tilt, image zoom and a "View" cursor.

10. Earth Invest — "Invest with an exit plan" (video V2 strip).

Exit desk: "Sell any property you bought through Earth Spaces with the same 24-hour process."
Bento grid of six: Plots & land in growth corridors · Pre-leased commercial · Bank auction properties · Pre-launch projects · Fractional ownership (only via SEBI-registered SM REIT partners) · Platinum land banking & joint development.
Earth Score (0–100) with four bars (title safety, growth drivers, liquidity, rent yield) and a "How we score" link.
ROI calculator teaser with low, mid and high scenarios. Sparklines draw on scroll.
"Past growth does not guarantee future returns" on every chart. Never promise returns; never tell anyone what to buy.

11. Choose your space. Silver · Gold · Platinum sticky stacked cards. Silver and Gold are white with hairlines. Platinum is espresso with brass details and a slow brass light sweep, "Private · Invite-only · Under NDA", and "Request private access".

12. Calculator suite. One card, four tabs: EMI · Stamp duty & registration · Capital gains · What I get in hand.

Sliders with matching number inputs; numbers tween smoothly; EMI donut chart.
All rates live in one config file with source and date, Sample until verified. Every result says "Estimate only. Please confirm with a chartered accountant or your lawyer."
Partner-bank logo marquee (signed partners only, otherwise Sample).

13. NRI desk. A sage band: "Selling from abroad? We handle it here." Power of attorney help, video inspection, TDS and repatriation guidance, calls in your time zone. "Talk to the NRI desk". A time-zone clock showing IST next to the visitor's local time.

ACT 4 — PEOPLE AND PROOF

14. Meet our experts. Real team photos only, never AI or stock faces. Name, RERA agent ID, city and areas, languages, deals closed (real), "Book a call". Until real photos arrive: elegant monogram placeholders marked "Sample".

15. Earth Insights. City tabs. Cards for price trend, circle rate vs market rate, registered deals and growth drivers, each showing its source and date. Charts draw on scroll.

16. Conscious Commitment (video V3, butter band). "We don't just sell land. We honour it." Scroll-lit text: words light up from muted to soil brown as you scroll. Tree per deal, Green Property badge, soil and water data. Slow drifting-leaf particles (desktop only).

— Customer stories: built, but hidden behind SHOW_REVIEWS=false until real reviews exist.

ACT 5 — THE CLOSE

17. Guides + FAQ. Left: 3 guide cards with named authors and dates, with a clip-path image reveal. Right: 7 honest FAQ answers (what 24 hours covers, documents needed, how pricing works, fees, sada chitthi, home loans, Platinum) in a smooth accordion. FAQPage JSON-LD.

18. Final CTA (video V4). "Your next chapter starts today." Two magnetic buttons: Get my offer in 24 hrs and Talk to an expert.

19. Reveal footer. The page lifts to uncover an espresso footer: menus, office addresses, phone, RERA number, social links, privacy policy, terms, grievance contact, and a large brass Fraunces "Rooted in trust." On mobile it's a normal footer.

Always on screen

One floating help button (bottom right) that opens Talk to an expert · WhatsApp · AI property assistant (the last only when SHOW_AI_ASSISTANT=true).
Mobile: a sticky "Get my offer in 24 hrs" bar appears after the hero and hides when the Final CTA is in view.
8. MICRO-INTERACTIONS CHECKLIST
Magnetic primary CTAs (max 8px pull) with text-roll hover
Custom cursor: a small soil dot plus a ring that shows "View" over cards and "Drag" over swipe rows; mix-blend-mode: difference over video
3D tilt on property cards (max 6°) with a moving specular highlight
Leaf-burst on "Save property" (6–8 leaves, 600ms)
Count-up numbers (real data only)
Smooth accordion with height animation
Visible focus rings on everything
All of it off under reduced motion and on touch devices where it doesn't apply
9. HIGGSFIELD VIDEO PIPELINE
9.1 Connect (stop and ask me first)

Ask me three things: route (A or B below; recommend A), whether my plan has unlimited image generations on higgsfield.ai (generations through the CLI or MCP always use credits, so I may make keyframes on the website myself), and my credit budget as a number.

Route A — official CLI (recommended):
Check Node 18+. If npm install -g would need sudo, stop and ask.
Get the latest version with npm view @higgsfield/cli version, then install that exact version: npm install -g @higgsfield/cli@<version>.
Stop and ask me to run higgsfield auth login in my terminal and sign in.
Ask before running npx skills add higgsfield-ai/skills (it downloads and runs code). Afterwards, ask me to start a new Claude Code session so the skills load.
Route B — hosted MCP:
Run claude mcp add --transport http --scope user higgsfield https://mcp.higgsfield.ai/mcp.
Stop: ask me to restart Claude Code, type /mcp, sign in to Higgsfield, and tell you "connected".
Learn the real commands from higgsfield --help and the skill files. Never guess commands or model names.
Never use the paid developer API or unofficial MCP servers. Never write tokens into the project.
Once connected, show me a table of image and image-to-video models with credits per generation, plus my balance. If prices aren't shown, ask me; don't generate anything to find out.
9.2 One spending order, four approval gates
Plan → write media/VIDEO_PLAN.md (every shot, model, prompts, estimated credits, total plus a 20% reserve). Generate nothing. Gate A: I approve.
Keyframes (still images, cheapest image model, at most 2 tries each). Gate B: I approve the stills.
Model test: animate the approved hero still with the two cheapest image-to-video models at the shortest length and lowest resolution. Gate C: I pick one.
Animate the other approved stills (at most 2 tries each; ask if both fail). Gate D: I approve the clips.
Post-process with ffmpeg (free).

Log every generation in media/CREDIT_LEDGER.md (model, settings, credits, file, kept or not, running total). Warn me at 80% of budget and stop at 100%. No audio.

9.3 Prompts: short and in two parts
Still image prompt (60–80 words): subject and place · time and light · framing and lens · colour grade · mood · a few quality words (photorealistic, premium real-estate photography, warm golden-hour light, soft haze, earthy palette of terracotta, marigold, leaf green, soil brown and warm white). Use at most one camera or film reference. No film grain (CSS adds it). Describe the empty area where text will sit.
Motion prompt (at most 40 words): camera move · what moves · what must stay still ("the house stays completely still and unchanged").
Negative prompt (only if the model has that field): text, logos, watermark, warping, morphing architecture, flicker, extra windows, distorted geometry, faces, crowds, fast camera, cold blue tones, CGI look.
9.4 Shot list (all designed to loop cleanly)

A dolly-in can't loop, and playing a clip in reverse makes birds fly backwards, so the looping shots below are near-still with gentle natural movement.

#	Section	Shot	Generate	Loop
V1	Hero	Contemporary Indian villa in warm sandstone and terracotta, mango and neem trees, open farmland behind, golden hour. Option A (recommended): camera almost still with a very slow drift; leaves sway, light flickers, distant birds. Option B: slow drone dolly-in that plays once and rests on its last frame. Keep the left 45% calm for the headline. I choose at Gate A	16:9 and a separate 9:16 (house in the upper half, calm lower part for text on mobile)	A: crossfade. B: none
V2	Earth Invest	Slow aerial glide over plotted land with saplings in a green growth corridor, a new highway in the distance, golden haze. No vehicles, birds or people	16:9, cropped to 21:9	Ping-pong
V3	Conscious Commitment	Macro of a young sapling in rich dark soil with dew, two hands resting gently at the frame's edges, morning light slowly shifting. No faces	16:9	Crossfade
V4	Final CTA	Warm Indian home interior at dusk, lamp light, a wooden door already open onto a green courtyard, curtains moving in the breeze. No people	16:9	Crossfade
V5	Commercial (optional)	Golden-hour shopfront street in an Indian city, gentle ambient motion	16:9	Only if budget allows
V6	Buy previews (later)	Six-room tour	—	Ask me first

Still images only (no video):

Hero posters (frame 0 of the final loops).
All 8 clay stickers in ONE image, as a 4×2 grid, so the style matches: soft matte clay 3D, rounded forms, warm studio light, plain warm-white background, earthy palette, isometric 3/4 view, no text or numbers. Subjects: house with a blank tag, house with a key, plot with a sapling, shop, coin stack on a home, magnifier over a document, stamp on a deed, globe with a house. Slice with sharp, remove backgrounds with rembg, export WebP/AVIF.
All 6 property renders in ONE image as a 3×2 grid in the same style: home, villa, apartment block, shop, warehouse, plot with sapling.
9.5 Honesty rules for AI media
AI footage and renders are atmosphere only: never shown as an actual listing, a sold home, a real project or a customer's property.
Never use AI people as experts, team members, founders or customers.
No AI logos, certificates, RERA documents or press badges.
9.6 Post-processing (ffmpeg)
Optional 0.8× slow-down with frame blending, only for gentle motion: setpts=1.25*PTS,minterpolate=fps=24:mi_mode=blend.
Crossfade loop: blend the last 0.8s into the first 0.8s using xfade. Ping-pong only for V2.
Shared grade plus light denoise: hqdn3d=1.5:1.5:6:6,curves=all='0/0.03 1/1',colorbalance=rh=0.03:gh=0.01:bh=-0.03,eq=saturation=1.03.
Mobile V3 and V4: crop to 9:16 and only shrink, never enlarge (crop=trunc(ih*9/32)*2:ih,scale=540:960). The mobile hero uses its own 9:16 clip at 720×1280.
Two-pass encodes to a bitrate target, no audio (-an), -movflags +faststart:
File	H.264 MP4	VP9 WebM	Max size
Hero desktop 1920×1080	1500k	1000k	2.5 MB
Other desktop	1100k	800k	1.5 MB
Hero mobile	700k	500k	1.2 MB
Other mobile	500k	400k	0.8 MB
Posters: AVIF + WebP, ≤ 120 KB desktop and ≤ 60 KB mobile.
Files go in public/media/video/{hero,invest,commitment,cta}/ as desktop.mp4, desktop.webm, mobile.mp4, mobile.webm and the poster files. Keep raw files in media/raw/ (gitignored).
9.7 <CinematicVideo /> component
The poster is a real <picture> (AVIF/WebP) under the video, so it counts as the LCP image. The hero poster is preloaded with fetchpriority="high".
Pick the mobile or desktop file in JavaScript with matchMedia. Order: WebM, then MP4.
muted playsInline loop. Start with play() in code and catch failures (stay on the poster). preload="metadata" for the hero, preload="none" for the rest.
IntersectionObserver: load near the viewport, play when visible, pause when off-screen.
Fade in over 600ms on the playing event (not canplaythrough).
Show only the poster when reduced motion is on, navigator.connection.saveData is true, the connection is 2G, or the visitor paused it earlier.
aria-hidden="true" on decorative videos, plus a visible, keyboard-accessible pause button on the hero.
10. FORMS, PRIVACY, SECURITY AND LEGAL

Lead forms (Get my offer, Check your value, Book inspection, Talk to an expert, NRI, Book a call, Platinum):

Collect only what's needed: city, type, size first; then name, mobile and optional email. Never Aadhaar, PAN or documents.
An unticked consent checkbox with a short notice (what, why, how long, how to withdraw, grievance contact) under India's DPDP Act 2023. Marketing messages need a separate, unticked checkbox. Privacy text is Sample until my lawyer provides it.
Validation in the browser and on the server, honeypot, Cloudflare Turnstile checked on the server, rate limits, and OTP before booking (ask me which OTP service).
Ask me where leads should go. Until then, build POST /api/lead as a stub that validates and stores nothing, marked TODO: CONNECT BACKEND.
No personal data in logs or analytics.

Secrets: never put keys in VITE_, NEXT_PUBLIC_ or REACT_APP_ variables (visitors can see those). .env files stay out of git; commit only .env.example. Scan for leaked keys at the end of each phase.

AI property assistant: stays hidden (SHOW_AI_ASSISTANT=false) until it runs through a server proxy with rate limits. Its rules: no price quotes, no legal, tax or investment advice, hand off to a human, and the label "AI assistant. Answers may be wrong. Our team confirms everything."

Security headers (ask me which host): Content-Security-Policy, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors 'none'. JSON-LD only from static data, with < escaped.

Dependencies: pinned versions, npm audit every phase, and nothing that runs remote code without asking me.

Legal review (build these, but show a "Legal review" tag in development and ask me before launch):

the hero headline (offer me: keep it; "Get a verified offer in 24 hours."; or "A verified offer within 24 hours of inspection.")
the fee-waiver promise
the escrow claim (only once the escrow bank is confirmed)
the Earth Invest section and Earth Score
fractional ownership
the "Exit desk" wording
tree-per-deal and green claims (need proof)
the calculators
the privacy text
11. PERFORMANCE, ACCESSIBILITY AND SEO

Targets:

Lighthouse mobile 90+ in all four categories (median of 3 runs)
LCP < 2.5s (the hero poster)
CLS < 0.05
INP < 200ms
Initial JavaScript ≤ 150 KB gzipped

Rules:

Nothing covers the hero on first paint. Animation libraries load after the hero.
Every interactive element is keyboard-reachable with a visible focus ring. Mega-menus, tabs and accordions follow the ARIA patterns. Hover content also works on tap and focus. Touch targets are at least 24px (44px for main buttons).
Text over video is checked on its brightest frame: extract 12 frames and measure contrast behind each text block. At least 4.5:1 for normal text, 3:1 for large headings.
One H1, logical headings, semantic landmarks, alt text. Meta title and description, Open Graph image, Organization / RealEstateAgent JSON-LD (real details only), FAQPage JSON-LD, robots.txt, sitemap.xml.
If the site is a client-only SPA, ask me about prerendering the home page so Google sees the content.
Test widths: 360, 390, 768, 1024, 1280, 1440, 1920. Test in Playwright Chromium, Firefox and WebKit (WebKit stands in for Safari). Give me a short checklist to test on a real iPhone.
12. HOW TO WORK (phases — one phase per session)
Audit (no code changes).
Detect the stack.
Compare all 20 sections with this brief in a table: exists, matches, missing, conflicts.
List old colour tokens with file paths.
Check forms, secrets and .gitignore.
Run npm audit and a baseline build size plus Lighthouse score.
Write docs/AUDIT.md and a short plan. Ask me every question you need answered, each with options and your recommendation. Wait for my OK.
Foundation.
Tokens, fonts, grain and glow.
Lenis + GSAP (loaded after the hero).
Cursor and the button system.
<CinematicVideo />.
Form parts, consent block and the /api/lead stub.
.gitignore and .env.example.
A Playwright screenshot script and a dev-only /__styleguide page.
Show me screenshots of it.
Higgsfield. Connect (9.1), then Gates A → B → C → D (9.2), then post-processing (9.6). Stop at every gate.
Sections, one act per session (Act 1 → Act 5). After each act, send me desktop and mobile screenshot sheets, the JavaScript size, and a quick Lighthouse check.
Polish and verify.
Motion timing pass.
Reduced-motion pass.
Contrast pass, including over video.
Keyboard pass.
Lighthouse.
Three-browser test.
Security headers, secrets scan and npm audit.
Final screenshot tour.
The definition-of-done checklist.
13. WHEN TO STOP AND ASK ME

When you ask, give me the options and your recommendation so I can answer in one line.

Any login, or when Claude Code needs a restart
The Higgsfield route, plan and budget; every approval gate; spending that would pass the budget; a shot that fails twice
Real business data: RERA number, legal partner, escrow bank, partner banks, cities, tier prices, fees, team photos, addresses, phone, WhatsApp number, grievance officer. Until then, use "Sample".
Lead storage, the OTP service, the hosting provider, prerendering
Any legal review item, including the hero headline
Existing code that conflicts with this brief
Adding or removing any library not pre-approved in section 5
Anything needing sudo, deleting files or changing git history
14. DEFINITION OF DONE
[ ] All 20 sections (0–19) in order, matching the design system and every style keyword in section 3
[ ] CTA levels and the no-repetition navigation followed
[ ] Hero, Earth Invest, Conscious Commitment and Final CTA have approved Higgsfield videos within size limits, with desktop and mobile posters
[ ] 8 clay stickers and 6 property renders in one matching style
[ ] Lenis + GSAP smooth at 60fps; everything respects reduced motion
[ ] All text passes WCAG AA, including text over video
[ ] Lighthouse mobile 90+ in all four categories
[ ] Forms validated on the server, protected against bots and rate-limited, with DPDP consent; no secrets in the browser
[ ] Security headers set
[ ] No invented numbers, reviews, partners or press; every placeholder tagged "Sample"; every legal item reviewed or still tagged
[ ] VIDEO_PLAN.md, CREDIT_LEDGER.md and PROGRESS.md up to date
[ ] Final desktop and mobile screenshot tour delivered to me

Start now with step 0, then Phase 1.
