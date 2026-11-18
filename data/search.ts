export interface SearchField {
  name: string
  label: string
  type: 'select' | 'text' | 'tel'
  options?: string[]
  inputMode?: 'numeric' | 'tel' | 'text'
}

export interface SearchTab {
  id: 'sell' | 'buy' | 'invest' | 'commercial' | 'rent'
  label: string
  comingSoon?: boolean
  fields: SearchField[]
  button: string
  href: string
}

export const searchCities = [
  'Delhi NCR',
  'Mumbai',
  'Pune',
  'Bangalore',
  'Hyderabad',
  'Lucknow',
  'Jaipur',
]

export const propertyTypes = [
  'Flat',
  'House',
  'Plot',
  'Commercial',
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

export const commercialTypes = [
  'Shop',
  'Office',
  'Warehouse',
  'Showroom',
  'Building',
]

/** §5.2 — hero search card */
export const searchTabs: SearchTab[] = [
  {
    id: 'sell',
    label: 'Sell in 24 hrs',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities },
      { name: 'type', label: 'Property type', type: 'select', options: propertyTypes },
      { name: 'area', label: 'Approx. area (sq ft)', type: 'text', inputMode: 'numeric' },
      { name: 'mobile', label: 'Mobile number', type: 'tel', inputMode: 'tel' },
    ],
    button: 'Get my price estimate',
    href: '/sell',
  },
  {
    id: 'buy',
    label: 'Buy',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities },
      { name: 'budget', label: 'Budget', type: 'select', options: buyBudgets },
      { name: 'type', label: 'Property type', type: 'select', options: propertyTypes },
    ],
    button: 'Explore verified homes',
    href: '/buy',
  },
  {
    id: 'invest',
    label: 'Invest',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities },
      { name: 'goal', label: 'Goal', type: 'select', options: investGoals },
      { name: 'budget', label: 'Budget', type: 'select', options: investBudgets },
    ],
    button: 'See investments',
    href: '/invest',
  },
  {
    id: 'commercial',
    label: 'Commercial',
    fields: [
      { name: 'city', label: 'City', type: 'select', options: searchCities },
      { name: 'type', label: 'Type', type: 'select', options: commercialTypes },
      { name: 'budget', label: 'Budget', type: 'select', options: buyBudgets },
    ],
    button: 'Explore commercial spaces',
    href: '/commercial',
  },
  {
    id: 'rent',
    label: 'Rent',
    comingSoon: true,
    fields: [],
    button: 'Notify me',
    href: '/contact',
  },
]

export const rentComingSoon = {
  pill: 'Coming soon',
  message: 'Leave your number to get notified.',
}

export const hero = {
  eyebrow: 'India’s 24-hour property platform',
  headline: 'Your land holds your story. We help you pass it on — in 24 hours.',
  sub: 'Verified offer and token money within 24 hours. Transparent price, legal checks done for you, zero running around.',
  watchLink: '▶ Watch how it works',
  /**
   * Background film (brief §9, video V1). Null until the Higgsfield phase
   * delivers it — the hero renders its espresso fallback instead of requesting
   * a file that does not exist (that request was the site's only console 404).
   * Shape: CinematicVideoSources from components/media/CinematicVideo.
   */
  media: null as null | {
    desktopWebm: string
    desktopMp4: string
    mobileWebm: string
    mobileMp4: string
    posterAvif: string
    posterWebp: string
  },
  /** "Watch how it works" explainer. The link hides until this exists. */
  howItWorksVideo: null as string | null,
  footnote:
    '*For document-ready properties: verified offer and token within 24 hours of inspection. Registration as per government process. Papers not ready? We fix them first.',
}
