export interface SellStep {
  id: string
  /** id of the phone mockup screen shown for this step */
  screen:
    | 'estimate'
    | 'photo-tour'
    | 'legal-checklist'
    | 'offer'
    | 'token-success'
    | 'registration-timeline'
  icon: string
  title: string
  description: string
}

/** §5.5 — "Sell your property the easy way" (Opendoor pattern) */
export const sellSectionTitle = 'Sell your property the easy way'

export const sellSteps: SellStep[] = [
  {
    id: 'estimate',
    screen: 'estimate',
    icon: 'Calculator',
    title: 'Get your instant estimate',
    description:
      'Answer a few questions and see your price range and tier in minutes.',
  },
  {
    id: 'show',
    screen: 'photo-tour',
    icon: 'Camera',
    title: 'Show us your property',
    description:
      'Take a guided photo tour in our app, or our expert visits you.',
  },
  {
    id: 'legal',
    screen: 'legal-checklist',
    icon: 'ShieldCheck',
    title: 'Legal & title check',
    description:
      'Our legal team verifies your documents, usually within 12 hours.',
  },
  {
    id: 'offer',
    screen: 'offer',
    icon: 'FileText',
    title: 'Get your final offer',
    description:
      "A verified buyer's offer, price locked, with the proof behind it.",
  },
  {
    id: 'token',
    screen: 'token-success',
    icon: 'Wallet',
    title: 'Accept & receive token money',
    description:
      'Sign the agreement and get your token, protected in escrow.',
  },
  {
    id: 'registration',
    screen: 'registration-timeline',
    icon: 'Stamp',
    title: 'Registration & full payout',
    description:
      'We handle registration and namantaran; full payment on registration day (3–15 days).',
  },
]

export const sellStepsCta = { label: 'Get my price estimate', href: '/sell' }

/** auto-advance interval per step, ms */
export const stepAdvanceMs = 4500
