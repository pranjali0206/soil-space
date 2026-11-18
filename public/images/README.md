# Earth Spaces — image & video asset slots

Every slot below is currently rendered in-code as a neutral placeholder (soft green/soil box
with a small label). Drop the real asset at the listed path with the listed size and it will
be picked up without code changes (or with a one-line path swap where noted).

Rules for all assets: original or properly licensed only. No copyrighted or competitor
images (no Cars24 / Opendoor / NoBroker / Housing.com / Square Yards / Sotheby's material),
no photos of real public figures, no real customer photos until consent is on file.

## Video

| Path | Content | Spec |
|---|---|---|
| `/videos/hero.mp4` | Cinematic loop: Indian land/homes at golden hour — drone over farmland, hands in soil, family at a doorway. Calm, slow cuts. | 1920×1080, H.264, 15–30s seamless loop, ≤8 MB, no audio. Until it exists the hero stays a plain black block (intended). |

## Section 5.5 — "Sell the easy way"

| Path | Content | Spec |
|---|---|---|
| `/images/sell-easy-main.jpg` | Warm photo of a home or land parcel (golden light, greenery) — backdrop for the phone mockup. | 1280×1440 (2x of 640×720 card) |
| `/images/phone/step-1-estimate.png` … `step-6-registration.png` | 6 phone-screen UI shots: estimate card · guided photo-tour camera · legal checklist with ticks · offer card · "Token received" success · registration timeline. Currently drawn as in-code mock UI; real screenshots can replace them. | 390×844 each, PNG |

## Section 5.6 — Earth Spaces vs traditional

| Path | Content | Spec |
|---|---|---|
| `/images/polaroid-family.jpg` | Candid family-in-new-home moment (models with release, faces optional/turned). | 800×800 |

## Section 5.8 — card rows (Cars24-style)

| Path | Content | Spec |
|---|---|---|
| `/images/renders/home-under-1cr.png`, `premium-home.png`, `luxury-platinum.png`, `new-project.png`, `commercial-space.png` | 3D property render cut-outs (transparent background) sitting bottom-centre of style-A cards. | ~400×300 PNG, transparent |
| `/images/people/sell-24.png`, `check-value.png`, `fix-papers.png`, `sell-upgrade.png` | Person cut-outs (waist-up, friendly, pointing/holding phone) overflowing style-B card tops. | ~360×420 PNG, transparent |
| `/images/people/home-loan.png`, `lap.png`, `balance-transfer.png`, `credit-score.png` | Person/object cut-outs for style-C service cards. | ~320×360 PNG, transparent |
| `/images/people/title-report.png`, `encumbrance.png`, `land-records.png`, `rera-check.png` | Person/object cut-outs for property-check row. | ~360×420 PNG, transparent |

## Section 5.10 — Earth Invest

| Path | Content | Spec |
|---|---|---|
| `/images/invest/plot-1.jpg` … | Plots, pre-leased commercial interiors, auction buildings, project sites — one per sample investment card (see `data/invest.ts` for ids). | 640×400 each |

## Section 5.12 — experts

| Path | Content | Spec |
|---|---|---|
| `/images/experts/expert-1.jpg` … `expert-5.jpg` | Portraits of real Earth Spaces experts (consent on file), soft neutral background. | 640×800 portrait |

## Section 5.14 — conscious commitment

| Path | Content | Spec |
|---|---|---|
| `/images/nature-soil.jpg` | Calm macro/mid shot: soil, saplings, hands holding earth. Will sit under a green-900 overlay — choose an image that survives darkening. | 1920×900 |

## Section 5.15 — articles

| Path | Content | Spec |
|---|---|---|
| `/images/articles/documents-to-sell.jpg` | Stack of property documents / signing moment. | 800×500 |
| `/images/articles/namantaran.jpg` | Land records office / record book detail. | 800×500 |
| `/images/articles/sada-chitthi.jpg` | Old handwritten agreement papers. | 800×500 |

## Icons

`/public/icons/*.svg` (home, buy, sell, invest, commercial, loans, property-check, legal) are
original placeholder 3D-style SVGs. They will be swapped later for rendered 3D icons —
**keep the same file names** so no code changes are needed.
