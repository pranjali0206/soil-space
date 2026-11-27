# Image sources

Third-party images used on the site, with their licence. Keep this current.

## Explore → Property check row (added 2026-11-27)

Real stock photos from **Pexels**, under the [Pexels License](https://www.pexels.com/license/): free for commercial use, no attribution required, may be modified. Don't sell them unaltered or imply the people shown endorse Earth Spaces. Photographer credits are optional; they're on each photo page.

| Card | File | Source |
|---|---|---|
| Title report | `public/images/explore/pc-title-report.webp` | https://www.pexels.com/photo/a-man-signing-a-document-8292848/ |
| Encumbrance check | `public/images/explore/pc-encumbrance.webp` | https://www.pexels.com/photo/magnifying-glass-on-brown-paper-5370914/ |
| Land records / namantaran status | `public/images/explore/pc-land-records.webp` | https://www.pexels.com/photo/aerial-view-of-agricultural-fields-in-punjab-29277511/ |
| RERA project check | `public/images/explore/pc-rera.webp` | https://www.pexels.com/photo/high-rise-construction-site-with-tower-crane-34637957/ |
| Property tax & dues | `public/images/explore/pc-property-tax.webp` | https://www.pexels.com/photo/two-people-doing-paperwork-and-computing-taxes-6963053/ |

Each was cropped to 5:4 and exported as WebP; originals are in `media/raw/property-check/` (gitignored).

## Other images
- `public/images/explore/*` (Buy/Sell/Loans clay renders) and the Silver tier cleanup: generated with Higgsfield, see `media/CREDIT_LEDGER.md`.
- `public/images/tiers/*`, `public/images/polaroid-family.jpg`, the hero film and the step clips: supplied by you. Confirm you hold the rights / model releases before launch.

## Explore → Buy row (added 2026-11-27)

Supplied by you as one 2×3 grid (source kept in `media/raw/cards/buy-grid.png`, gitignored) and split with `node scripts/split-grid.mjs` (gutters detected automatically, white edges trimmed, WebP q82): `public/images/cards/buy-under-1cr.webp`, `buy-premium.webp`, `buy-luxury.webp`, `buy-new-projects.webp`, `buy-bank-auction.webp`, `buy-commercial.webp`. They show the same man (and a boy) in every frame. Confirm you hold the rights and a model release (or that they are AI-generated, in which case they must never be presented as a real customer or team member — brief §9.5) before launch.

The Buy row's earlier clay renders (`public/images/explore/homes-under-1cr.webp`, `premium-homes`, `luxury-platinum`, `new-projects`, `bank-auction`) are now unused but kept.
