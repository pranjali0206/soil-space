export interface SearchField {
  name: string
  label: string
  type: 'select' | 'text'
  options?: string[]
  placeholder?: string
  inputMode?: 'numeric' | 'text'
}

export interface SearchTab {
  id: 'sell' | 'buy' | 'invest'
  label: string
  fields: SearchField[]
  button: string
  /** Buy and Invest are plain GET searches; Sell opens the lead step instead */
  action: string
}

// SAMPLE — TODO: REAL DATA — cities actually served
export const searchCities = [
  'Delhi NCR',
  'Mumbai',
  'Pune',
  'Bengaluru',
  'Hyderabad',
  'Lucknow',
  'Jaipur',
]

export const propertyTypes = [
  'Flat',
  'House / villa',
  'Plot',
  'Shop or office',
  'Warehouse',
  'Agricultural land',
]

export const buyBudgets = [
  'Under ₹50 lakh',
  '₹50 lakh – ₹1 Cr',
  '₹1 – 2 Cr',
  '₹2 – 5 Cr',
  '₹5 Cr+',
]

export const investGoals = [
  'Growth',
  'Rental income',
  'Below market',
  'Early access',
]

export const investBudgets = [
  '₹10 – 25 lakh',
  '₹25 lakh – ₹1 Cr',
  '₹1 – 5 Cr',
  '₹5 Cr+',
]

/**
 * Brief §7.2 — three tabs only: Sell in 24 hrs (default) · Buy · Invest.
 * Commercial is a property type inside them; Rent stays hidden until launch.
 */
export const searchTabs: SearchTab[] = [
  {
    id: 'sell',
    label: 'Sell in 24 hrs',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities, placeholder: 'Select' },
      { name: 'propertyType', label: 'Property type', type: 'select', options: propertyTypes, placeholder: 'Select' },
      { name: 'size', label: 'Size (sq ft)', type: 'text', inputMode: 'numeric', placeholder: 'e.g. 1,200' },
    ],
    button: 'Get my offer',
    action: '/sell',
  },
  {
    id: 'buy',
    label: 'Buy',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities, placeholder: 'Select' },
      { name: 'budget', label: 'Budget', type: 'select', options: buyBudgets, placeholder: 'Any budget' },
      { name: 'type', label: 'Property type', type: 'select', options: propertyTypes, placeholder: 'Any type' },
    ],
    button: 'Explore homes',
    action: '/buy',
  },
  {
    id: 'invest',
    label: 'Invest',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities, placeholder: 'Select' },
      { name: 'goal', label: 'Goal', type: 'select', options: investGoals, placeholder: 'Any goal' },
      { name: 'budget', label: 'Budget', type: 'select', options: investBudgets, placeholder: 'Any budget' },
    ],
    button: 'See options',
    action: '/invest',
  },
]

/** Sell, step 2 — only after city, type and size (brief §10) */
export const sellLeadStep = {
  title: 'Who should our team call?',
  sub: 'An expert calls to book your free inspection. Your verified offer follows within 24 hours of it.',
  name: 'Your name',
  mobile: 'Mobile number',
  email: 'Email (optional)',
  back: 'Back',
  submit: 'Request my offer',
  sending: 'Sending…',
  doneTitle: 'Thank you.',
  done: 'An expert will call you shortly to book the inspection.',
  /** shown while /api/lead is the stub that stores nothing */
  donePreview: 'Preview build — your details were checked but not stored.',
  startOver: 'Start again',
}

/** Brief §7.2 — hero copy */
export const hero = {
  /** Kicker, small italic serif */
  kicker: 'Your land holds your story.',
  /** LEGAL REVIEW (brief §10): the hero headline is signed off before launch. */
  headline: 'Sell your property in 24 hours.',
  sub: 'A verified offer and token money within 24 hours of inspection. Registration in 3–15 days.',
  /** The small line under the card — must stay readable (≥4.5:1) */
  qualifier:
    'Offer timing applies to document-ready properties after inspection. Registration and full payout take 3–15 days.',
  /**
   * Background film (brief §9, video V1). Null until the Higgsfield phase
   * delivers it — until then the hero shows its white → ivory fallback rather than
   * requesting a file that does not exist.
   */
  media: {
    desktopWebm: '/media/video/hero/desktop.webm',
    desktopMp4: '/media/video/hero/desktop.mp4',
    mobileWebm: '/media/video/hero/mobile.webm',
    mobileMp4: '/media/video/hero/mobile.mp4',
    posterAvif: '/media/video/hero/poster.avif',
    posterWebp: '/media/video/hero/poster.webp',
  } as null | {
    desktopWebm: string
    desktopMp4: string
    mobileWebm: string
    mobileMp4: string
    posterAvif: string
    posterWebp: string
  },
}
