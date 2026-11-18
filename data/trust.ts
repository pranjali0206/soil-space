export interface TrustBarItem {
  id: string
  /** lucide icon name, drawn at 1.5px stroke */
  icon: 'BadgeCheck' | 'Scale' | 'Lock' | 'Landmark' | 'MapPin'
  label: string
  value: string
  /**
   * false → renders a visible "Sample" tag and never animates.
   * Only confirmed numbers may count up (brief §7.4).
   */
  confirmed: boolean
  /** set only when `value` is a real number that may count up */
  count?: number
}

export interface WhyColumn {
  icon: string
  title: string
  description: string
  /** sage "trust mode" card (brief §3) */
  sage?: boolean
  /** shows a dev-only Legal review tag until signed off (brief §10) */
  legalReview?: boolean
}

/** Brief §7.4 — thin trust bar. No fake counts. */
export const trustBarHeading = 'Registered, checked and accountable'

// SAMPLE — replace before launch. TODO: REAL DATA for every value below.
export const trustBarItems: TrustBarItem[] = [
  { id: 'rera', icon: 'BadgeCheck', label: 'RERA registration', value: 'No. [XXXX]', confirmed: false },
  { id: 'legal', icon: 'Scale', label: 'Legal partner', value: '[Firm name]', confirmed: false },
  { id: 'escrow', icon: 'Lock', label: 'Escrow bank', value: '[Bank name]', confirmed: false },
  { id: 'banks', icon: 'Landmark', label: 'Partner banks', value: '[XX] banks', confirmed: false },
  { id: 'cities', icon: 'MapPin', label: 'Cities covered', value: '[XX] cities', confirmed: false },
]

/** Brief §7.7 — "Our promises", six cards in the brief's order. Titles and lines are yours, reworded only where the brief sets the promise. */
export const whyColumns: WhyColumn[] = [
  {
    icon: 'Clock',
    title: 'Offer within 24 hours of inspection',
    description: 'Or the service fee is waived. For document-ready properties.',
    legalReview: true,
  },
  {
    icon: 'Lock',
    title: 'Token protected in escrow',
    description: 'Held safely until the agreement is signed.',
    sage: true,
    legalReview: true,
  },
  {
    icon: 'ShieldCheck',
    title: 'Every title verified',
    description: 'Our legal team checks the full chain of documents.',
  },
  {
    icon: 'LineChart',
    title: 'Transparent price with proof',
    description: 'See circle rate, nearby deals and market prices behind every offer.',
  },
  {
    icon: 'Users',
    title: 'One team, offer to namantaran',
    description: 'The same people from your first call to the updated land record.',
  },
  {
    icon: 'Gem',
    title: 'Private Platinum desk',
    description: 'Discreet handling for ₹25 Cr+ deals.',
  },
]

/** Brief §7.7 — the Earth Spaces Assured badge and what it stands for */
export const assured = {
  label: 'Earth Spaces Assured',
  toggle: 'What does this mean?',
  intro: 'Every property we put an offer on has passed all of these:',
  checks: [
    'Title and ownership chain verified by our legal team',
    'Encumbrance, tax and society dues checked',
    'Price backed by circle rate, registered deals and asking prices',
    'Token held in escrow until the agreement is signed',
    'Fees shown upfront, with no hidden charges',
  ],
}

/** Your heading + intro for the promises (moved to brief §7.7's position) */
export const whyStatement = {
  eyebrow: 'Why Earth Spaces',
  heading: 'A promise this big deserves an explanation.',
  sub: 'Selling a home or a piece of land in a single day sounds impossible — and done the old way, it is. What changed is the order of the work. Here is exactly what gets checked, who holds your money, and who stays with you until the deed is registered.',
}
