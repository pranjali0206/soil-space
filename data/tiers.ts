export interface Tier {
  id: 'silver' | 'gold' | 'platinum'
  name: string
  tagline: string
  /** placeholder range — SAMPLE */
  range: string
  types: string
  service: string
  cta?: { label: string; href: string }
  /** Platinum only — brief §7.11 */
  privacyLine?: string
  /** atmosphere photo for the card (public/images/tiers) — never an actual listing */
  image: string
  imageAlt: string
  /** small visible note on the photo, e.g. "Illustrative image" / "AI-generated image" */
  imageNote: string
}

export const tiersSection = {
  eyebrow: 'Choose your space',
  heading: 'Every property has its place',
  sub: 'Three tiers, one standard of care. The tier sets who looks after you, not how carefully.',
}

// SAMPLE — ranges are placeholders, replace before launch
export const tiers: Tier[] = [
  {
    id: 'silver',
    name: 'Silver',
    tagline: 'Homes that begin new chapters',
    range: 'Up to ₹1 Cr',
    types: 'Flats, independent houses, small plots',
    service: 'Self-serve + dedicated expert',
    image: '/images/tiers/silver-family-clean.webp',
    imageAlt: 'A family picking guavas in the garden of an apartment community',
    imageNote: 'AI-generated image',
  },
  {
    id: 'gold',
    name: 'Gold',
    tagline: 'Spaces that grow with you',
    range: '₹1 Cr – ₹25 Cr',
    types: 'Villas, commercial units, larger land',
    service: 'Personal relationship manager',
    image: '/images/tiers/gold-balcony.webp',
    imageAlt: 'A furnished balcony looking out over a city skyline at dusk',
    imageNote: 'Illustrative image',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    tagline: 'Legacy land, handled with discretion',
    range: '₹25 Cr – ₹500 Cr+',
    types: 'Large land parcels, agricultural land, buildings',
    service: 'Private deal team, NDA, invite-only',
    cta: { label: 'Request private access', href: '/platinum' },
    image: '/images/tiers/platinum-estate.webp',
    imageAlt: 'A large villa with terracotta roofs and a wide lawn among coconut palms',
    imageNote: 'Illustrative image',
    privacyLine: 'Private · Invite-only · Under NDA',
  },
]
