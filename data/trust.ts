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

/** §5.4 — "Why Earth Spaces", 6 columns */
export const whyColumns: WhyColumn[] = [
  {
    icon: 'Clock',
    title: 'Offer in 24 hours',
    description: 'For document-ready properties, after inspection.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Every title verified',
    description: 'Our legal team checks the full chain of documents.',
  },
  {
    icon: 'LineChart',
    title: 'Price with proof',
    description:
      'See circle rate, nearby deals and market prices behind every offer.',
  },
  {
    icon: 'Users',
    title: 'One team, start to finish',
    description: 'From offer to registration and namantaran.',
  },
  {
    icon: 'Lock',
    title: 'Token protected in escrow',
    description: 'Held safely until the agreement is signed.',
  },
  {
    icon: 'Gem',
    title: 'Private Platinum desk',
    description: 'Discreet handling for ₹25 Cr+ deals.',
  },
]


/** §5.4 — heading + small text introducing the six columns */
export const whyStatement = {
  eyebrow: 'Why Earth Spaces',
  heading: 'A promise this big deserves an explanation.',
  sub: 'Selling a home or a piece of land in a single day sounds impossible — and done the old way, it is. What changed is the order of the work. Here is exactly what gets checked, who holds your money, and who stays with you until the deed is registered.',
}
