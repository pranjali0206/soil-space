export interface FooterColumn {
  heading: string
  links: { label: string; href: string }[]
}

export interface CardRowCard {
  title: string
  pill?: string
  /** clay cut-out render (public/images/explore/*.webp, transparent) — null shows the line icon */
  image: string | null
  /** true for a real photo (shown as a rounded tile) rather than a transparent clay render */
  photo?: boolean
  /** line icon drawn as placeholder art while `image` is null */
  icon: string
  href: string
}

export interface CardRow {
  id: string
  title: string
  pill?: string
  tone: 'burgundy' | 'olive' | 'brown'
  /** 'photo': full-photo 16:10 cards (title label, pill, arrow button) instead of art + icon cards */
  layout?: 'photo'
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
  // SAMPLE — TODO: REAL DATA (brief §7.19)
  offices: [
    { city: '[City]', address: '[Office address, line 1], [PIN]' },
    { city: '[City]', address: '[Office address, line 1], [PIN]' },
  ],
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  grievance: { label: 'Grievance officer', name: '[Name]', email: '[grievance@domain]' },
  footerNote: 'Contact details, offices and registration numbers are samples until confirmed.',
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

/**
 * Brief §7.13 — NRI desk: "two clocks, one team". Your side (abroad) and our
 * desk (India) as two live-time photo cards, then four photo service cards.
 * Photos: Pexels License, see media/IMAGE_SOURCES.md.
 */
export const nriDesk = {
  eyebrow: 'NRI desk',
  heading: 'Selling from abroad? We handle it here.',
  sub: 'One team in India does the running around, on your hours.',
  items: [
    {
      icon: 'FileSignature',
      label: 'Power of attorney help',
      text: 'We help you set up a power of attorney for someone you trust, and guide its attestation abroad and registration in India.',
      photo: '/images/nri/poa.webp',
      alt: 'A person signing a document in a folder',
    },
    {
      icon: 'Video',
      label: 'Video inspection',
      text: 'Our team walks your property on a live video call, so you see it as it stands today.',
      photo: '/images/nri/video-inspection.webp',
      alt: 'A phone filming a living room during a video walk-through',
    },
    {
      icon: 'Percent',
      label: 'TDS & repatriation guidance',
      text: 'Buyers must deduct TDS when buying from an NRI. We explain what applies to you and the steps to move the money abroad.',
      photo: '/images/nri/tds.webp',
      alt: 'Indian 500-rupee notes with a stack of coins',
      legalReview: true,
    },
    {
      icon: 'Clock',
      label: 'Calls in your time zone',
      text: 'We set calls for hours that suit you, wherever you live.',
      photo: '/images/nri/time-zone.webp',
      alt: 'A man on a phone call checking his watch by an office window',
    },
  ],
  cta: { label: 'Talk to the NRI desk', href: '/nri' },
  clock: { indiaLabel: 'Our desk · India', localLabel: 'You · abroad', indiaZone: 'Asia/Kolkata' },
  pair: {
    you: { photo: '/images/nri/abroad.webp', alt: 'A woman on a video call from her laptop at home' },
    india: { photo: '/images/nri/india-desk.webp', alt: 'Apartment towers with green balconies in Ahmedabad, India' },
    bridge: 'One team',
  },
}

/** §5.14 — conscious commitment */
/** Brief §7.16 — Conscious Commitment (ivory band). LEGAL REVIEW: tree-per-deal and green claims need proof. */
export const consciousCommitment = {
  eyebrow: 'Conscious Commitment',
  heading: 'We don’t just sell land. We honour it.',
  paragraph:
    'Every property is part of the earth that feeds and shelters us. That’s why every deal closed on Earth Spaces plants trees, and every eco-friendly home gets the recognition it deserves.',
  points: [
    { icon: 'TreePine', label: 'A tree planted for every deal' },
    { icon: 'Award', label: 'Green Property badge for solar, rainwater harvesting and green cover' },
    { icon: 'Droplets', label: 'Soil and water details on every land listing' },
  ],
  /** V3 film (brief §9) — null until the Higgsfield phase */
  media: null as null | {
    desktopWebm: string
    desktopMp4: string
    mobileWebm: string
    mobileMp4: string
    posterAvif: string
    posterWebp: string
  },
}

/** §5.16 — final CTA */
/** Brief §7.18 — Final CTA (one of the four decision points) */
export const finalCta = {
  eyebrow: 'Ready when you are',
  heading: 'Your next chapter starts today.',
  sub: 'A verified offer within 24 hours of inspection, for document-ready properties.',
  primary: { label: 'Get my offer in 24 hrs', href: '/sell' },
  secondary: { label: 'Talk to an expert', href: '/contact' },
  /** V4 film (brief §9) — null until the Higgsfield phase */
  media: null as null | {
    desktopWebm: string
    desktopMp4: string
    mobileWebm: string
    mobileMp4: string
    posterAvif: string
    posterWebp: string
  },
}

/** §5.7 — check your value band */
/** Brief §7.8 — Check your value (solid olive panel) */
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

/** Brief §7.9 — Explore: sub-products only. Includes the three items folded in from the old service row. */
export const exploreSection = {
  eyebrow: 'Explore',
  heading: 'Everything around your property, in one place.',
}

export const cardRows: CardRow[] = [
  {
    id: 'buy',
    title: 'Buy',
    pill: 'Every listing verified',
    tone: 'olive',
    layout: 'photo',
    cards: [
      { title: 'Homes under ₹1 Cr', image: '/images/explore/buy-under-1cr.webp', photo: true, icon: 'Home', href: '/buy#under-1cr' },
      { title: 'Premium homes', image: '/images/explore/buy-premium.webp', photo: true, icon: 'Building2', href: '/buy#premium' },
      { title: 'Luxury & Platinum', pill: 'Private', image: '/images/explore/buy-luxury.webp', photo: true, icon: 'Gem', href: '/platinum' },
      { title: 'New projects', pill: 'New', image: '/images/explore/buy-new-projects.webp', photo: true, icon: 'Sparkles', href: '/buy#new-projects' },
      { title: 'Bank auction properties', image: '/images/explore/buy-auction.webp', photo: true, icon: 'Landmark', href: '/invest#auctions' },
    ],
  },
  {
    id: 'sell',
    title: 'Sell',
    tone: 'burgundy',
    layout: 'photo',
    cards: [
      { title: 'Check value', image: '/images/explore/sell-check-value.webp', photo: true, icon: 'Calculator', href: '/sell#check-value' },
      { title: 'Fix my papers', pill: 'Popular', image: '/images/explore/sell-fix-papers.webp', photo: true, icon: 'FileCheck', href: '/property-check#fix-papers' },
      { title: 'Sell & upgrade', image: '/images/explore/sell-upgrade-photo.webp', photo: true, icon: 'ArrowUpRight', href: '/sell#upgrade' },
    ],
  },
  {
    id: 'loans',
    title: 'Loans',
    tone: 'brown',
    layout: 'photo',
    cards: [
      { title: 'Home loan', image: '/images/explore/loan-home.webp', photo: true, icon: 'Home', href: '/loans' },
      { title: 'Loan against property', image: '/images/explore/loan-lap.webp', photo: true, icon: 'Landmark', href: '/loans#lap' },
      { title: 'Balance transfer', image: '/images/explore/loan-balance.webp', photo: true, icon: 'ArrowLeftRight', href: '/loans#balance-transfer' },
      { title: 'Credit score', image: '/images/explore/loan-credit.webp', photo: true, icon: 'Gauge', href: '/loans#credit-score' },
      { title: 'Home insurance', image: '/images/explore/loan-insurance.webp', photo: true, icon: 'Shield', href: '/loans#insurance' },
    ],
  },
  {
    id: 'check',
    title: 'Property check',
    tone: 'olive',
    layout: 'photo',
    cards: [
      { title: 'Title report', image: '/images/explore/pc-title-report.webp', photo: true, icon: 'FileSearch', href: '/property-check#title' },
      { title: 'Encumbrance check', image: '/images/explore/pc-encumbrance.webp', photo: true, icon: 'ShieldCheck', href: '/property-check#encumbrance' },
      { title: 'Land records / namantaran status', image: '/images/explore/pc-land-records.webp', photo: true, icon: 'ScrollText', href: '/property-check#land-records' },
      { title: 'RERA project check', pill: 'New', image: '/images/explore/pc-rera.webp', photo: true, icon: 'BadgeCheck', href: '/property-check#rera' },
      { title: 'Property tax & dues', image: '/images/explore/pc-property-tax.webp', photo: true, icon: 'Receipt', href: '/legal#dues' },
    ],
  },
]
