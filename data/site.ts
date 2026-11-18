export interface FooterColumn {
  heading: string
  links: { label: string; href: string }[]
}

export interface CardRowCard {
  title: string
  pill?: string
  image: string
  href: string
}

export interface CardRow {
  id: string
  title: string
  pill?: string
  /** A = product card (bold title, cut-out image bottom) · B = person card (image overflows top, label below) · C = service card (title inside, image right/bottom) */
  style: 'A' | 'B' | 'C'
  cards: CardRowCard[]
}

export const site = {
  brand: 'Earth Spaces',
  tagline: 'Rooted in trust.',
  /** Public origin, used for canonical URLs, sitemap and Open Graph. Not a secret. */
  // TODO: REAL DATA — set NEXT_PUBLIC_SITE_URL to the production domain at deploy
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  description:
    'A verified offer and token money within 24 hours of inspection, for document-ready properties. Registration and full payout in 3–15 days. One team handles the title check, documents, registration and namantaran.',
  // SAMPLE — replace before launch
  phone: '+91 XXXXX XXXXX',
  email: 'hello@earthspaces.example',
  whatsapp: '#',
  address: '[Office address placeholder]',
  rera: 'RERA Registration No: [XXXX]',
}

/** §5.17 — footer columns */
export const footerColumns: FooterColumn[] = [
  {
    heading: 'Sell',
    links: [
      { label: 'Sell in 24 hrs', href: '/sell' },
      { label: 'Check property value', href: '/sell#check-value' },
      { label: 'Fix my papers', href: '/property-check#fix-papers' },
      { label: 'NRI selling', href: '/nri' },
    ],
  },
  {
    heading: 'Buy',
    links: [
      { label: 'All verified homes', href: '/buy' },
      { label: 'New projects', href: '/buy#new-projects' },
      { label: 'Luxury & Platinum', href: '/platinum' },
      { label: 'Commercial', href: '/commercial' },
    ],
  },
  {
    heading: 'Invest',
    links: [
      { label: 'Plots & land', href: '/invest#plots' },
      { label: 'Pre-leased commercial', href: '/invest#pre-leased' },
      { label: 'Bank auctions', href: '/invest#auctions' },
      { label: 'ROI calculator', href: '/invest#roi' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Home loans', href: '/loans' },
      { label: 'Property check', href: '/property-check' },
      { label: 'Legal & registration', href: '/legal' },
      { label: 'Insights', href: '/insights' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Experts', href: '/experts' },
      { label: 'Careers', href: '/about#careers' },
      { label: 'Partners & brokers', href: '/about#partners' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms', href: '/legal#terms' },
      { label: 'Privacy', href: '/legal#privacy' },
      { label: 'Disclaimer', href: '/legal#disclaimer' },
    ],
  },
]

/** §5.11 — NRI desk band */
export const nriDesk = {
  heading: 'Selling or investing from abroad? We handle it here.',
  items: [
    { icon: 'FileSignature', label: 'Power of attorney help' },
    { icon: 'Video', label: 'Video inspection' },
    { icon: 'Percent', label: 'TDS & repatriation guidance' },
    { icon: 'Clock', label: 'Calls in your time zone' },
  ],
  cta: { label: 'Talk to the NRI desk', href: '/nri' },
  clocks: [
    { label: 'IST', timeZone: 'Asia/Kolkata' },
    { label: 'Dubai', timeZone: 'Asia/Dubai' },
    { label: 'London', timeZone: 'Europe/London' },
    { label: 'New York', timeZone: 'America/New_York' },
  ],
}

/** §5.14 — conscious commitment */
export const consciousCommitment = {
  heading: 'We don’t just sell land. We honour it.',
  paragraph:
    'Every property is part of the earth that feeds and shelters us. That’s why every deal closed on Earth Spaces plants trees, and every eco-friendly home gets the recognition it deserves.',
  points: [
    { icon: 'TreePine', label: 'A tree planted for every deal' },
    {
      icon: 'Award',
      label: 'Green Property badge for solar, rainwater harvesting and green cover',
    },
    { icon: 'Droplets', label: 'Soil and water details on every land listing' },
  ],
}

/** §5.16 — final CTA */
export const finalCta = {
  heading: 'Your next chapter starts today.',
  sub: 'Get your verified offer in 24 hours.',
  primary: { label: 'Sell my property', href: '/sell' },
  secondary: { label: 'Talk to an expert', href: '/contact' },
}

/** §5.7 — check your value band */
/** Brief §7.8 — Check your value (sunset band) */
// SAMPLE — replace before launch. TODO: REAL DATA: rates, sources and dates.
export const checkValueBand = {
  eyebrow: 'Check your value',
  heading: 'Ready to sell? See what your property is worth.',
  sub: 'Three details. A price range, and the proof behind it.',
  button: 'Check value',
  checking: 'Checking your value',
  resultFor: 'Estimated range for a {type} in {city}',
  tierSuffix: 'tier',
  breakdownTitle: 'Why this price?',
  rows: [
    {
      id: 'circle',
      label: 'Circle rate',
      value: '₹X,XXX / sq ft',
      source: '[State stamp & registration dept.]',
      date: '[Month YYYY]',
      bar: { left: 8, width: 22 },
    },
    {
      id: 'deals',
      label: 'Recent registered deals nearby',
      value: '₹X,XXX – ₹X,XXX / sq ft',
      source: '[Registered sale deeds, sub-registrar office]',
      date: '[Month YYYY]',
      bar: { left: 30, width: 34 },
    },
    {
      id: 'asking',
      label: 'Current asking prices',
      value: '₹X,XXX – ₹X,XXX / sq ft',
      source: '[Listings snapshot]',
      date: '[Month YYYY]',
      bar: { left: 48, width: 40 },
    },
  ],
  marker: { label: 'Your estimate', left: 58 },
  /** illustrative maths only, never shown as a real valuation */
  sampleRatePerSqft: 7450,
  sampleNote: 'Sample estimate. The live version uses current circle rates and registered deals, with every source and date shown.',
  secondaryCta: { label: 'Book a free inspection', href: '/sell#inspection' },
  errors: {
    city: 'Please choose your city.',
    type: 'Please choose a property type.',
    size: 'Please enter the size in sq ft.',
  },
}

/** §5.8 — "Everything in one place" card rows */
export const cardRows: CardRow[] = [
  {
    id: 'buy',
    title: 'Buy property',
    pill: 'Every listing verified',
    style: 'A',
    cards: [
      { title: 'Homes under ₹1 Cr', image: '/images/row-under-1cr.png', href: '/buy#under-1cr' },
      { title: 'Premium homes', image: '/images/row-premium.png', href: '/buy#premium' },
      { title: 'Luxury & Platinum', pill: 'Private', image: '/images/row-luxury.png', href: '/platinum' },
      { title: 'New projects', pill: 'New', image: '/images/row-new-projects.png', href: '/buy#new-projects' },
      { title: 'Commercial spaces', image: '/images/row-commercial.png', href: '/commercial' },
    ],
  },
  {
    id: 'sell',
    title: 'Sell your property',
    style: 'B',
    cards: [
      { title: 'Sell in 24 hrs', image: '/images/row-sell-24.png', href: '/sell' },
      { title: 'Check property value', image: '/images/row-check-value.png', href: '/sell#check-value' },
      { title: 'Fix my papers', image: '/images/row-fix-papers.png', href: '/property-check#fix-papers' },
      { title: 'Sell & upgrade', image: '/images/row-upgrade.png', href: '/sell#upgrade' },
    ],
  },
  {
    id: 'loans',
    title: 'Get loans',
    style: 'C',
    cards: [
      { title: 'Home loan', image: '/images/row-home-loan.png', href: '/loans' },
      { title: 'Loan against property', image: '/images/row-lap.png', href: '/loans#lap' },
      { title: 'Balance transfer', image: '/images/row-balance-transfer.png', href: '/loans#balance-transfer' },
      { title: 'Check credit score', image: '/images/row-credit-score.png', href: '/loans#credit-score' },
    ],
  },
  {
    id: 'check',
    title: 'Property check services',
    style: 'B',
    cards: [
      { title: 'Title report', image: '/images/row-title-report.png', href: '/property-check#title' },
      { title: 'Encumbrance check', image: '/images/row-encumbrance.png', href: '/property-check#encumbrance' },
      { title: 'Land records / namantaran', image: '/images/row-land-records.png', href: '/property-check#land-records' },
      { title: 'RERA project check', image: '/images/row-rera-check.png', href: '/property-check#rera' },
    ],
  },
]

export const calculatorsCard = {
  title: 'Calculators',
  note: 'Estimates only',
  tabs: [
    'EMI',
    'Stamp duty & registration',
    'Capital gains',
    'What you get in hand',
  ],
}

/** §5.8 — NoBroker-style service icon row */
export const serviceIconRow = [
  { icon: 'Globe', label: 'NRI desk', pill: 'New', href: '/nri' },
  { icon: 'ArrowUpRight', label: 'Sell & upgrade', href: '/sell#upgrade' },
  { icon: 'FileCheck', label: 'Fix my papers', pill: 'Popular', href: '/property-check#fix-papers' },
  { icon: 'Receipt', label: 'Property tax & dues', href: '/legal' },
  { icon: 'Shield', label: 'Home insurance', href: '/loans' },
  { icon: 'Landmark', label: 'Bank auctions', href: '/invest#auctions' },
]
