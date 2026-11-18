export interface EarthScoreBreakdown {
  titleSafety: number
  growthDrivers: number
  liquidity: number
  rentYield: number
}

export interface InvestCard {
  title: string
  location: string
  ticket: string
  /** label + value of the key metric for this product type */
  metric: { label: string; value: string }
  /** sparkline series for growth products */
  sparkline?: number[]
  earthScore: number
  breakdown: EarthScoreBreakdown
}

export interface InvestGoalTab {
  id: string
  goal: string
  product: string
  /** Brief §7.10 bento tile name */
  bentoTitle: string
  bentoLine: string
  /** wide bento tile */
  wide?: boolean
  legalReview?: boolean
  cards: InvestCard[]
}

export interface InvestToolCard {
  id: 'roi' | 'portfolio' | 'exit'
  icon: string
  title: string
  description: string
  highlighted?: boolean
}

/** Brief §7.10 — Earth Invest. LEGAL REVIEW: the whole section, Earth Score, fractional, exit desk wording. */
export const investSection = {
  eyebrow: 'Earth Invest',
  heading: 'Invest with an exit plan.',
  sub: 'Land and property chosen on title, growth and liquidity, never on hype. We show the data; the decision is yours.',
  exitDesk: 'Sell any property you bought through Earth Spaces with the same 24-hour process.',
  exitCta: { label: 'Talk to the exit desk', href: '/sell' },
  /** V2 aerial strip (brief §9) — null until the Higgsfield phase */
  media: null as null | {
    desktopWebm: string
    desktopMp4: string
    mobileWebm: string
    mobileMp4: string
    posterAvif: string
    posterWebp: string
  },
  sampleListing: 'Sample listing',
}

/** Brief §7.10 — Earth Score explainer */
export const earthScoreExplainer = {
  title: 'Earth Score',
  sub: 'One number from 0 to 100, built from four things we check on every investment property.',
  link: { label: 'How we score', href: '/invest#earth-score' },
  note: 'Sample score — the method is illustrative until published.',
}

// SAMPLE — replace before launch. All cards, scores and metrics are illustrative.
export const investTabs: InvestGoalTab[] = [
  {
    id: 'growth',
    bentoTitle: 'Plots & land in growth corridors',
    bentoLine: 'Approved plots where new roads and jobs are arriving.',
    wide: true,
    goal: 'Growth',
    product: 'Plots & land',
    cards: [
      {
        title: 'Approved residential plot',
        location: 'Sector XX, Greater Noida',
        ticket: '₹XX lakh',
        metric: { label: 'Area trend', value: 'Rising' },
        sparkline: [10, 12, 13, 16, 18, 22, 25, 29],
        earthScore: 82,
        breakdown: { titleSafety: 90, growthDrivers: 84, liquidity: 70, rentYield: 20 },
      },
      {
        title: 'Corner plot near expressway',
        location: '[Locality], Jaipur',
        ticket: '₹XX lakh',
        metric: { label: 'Area trend', value: 'Rising' },
        sparkline: [8, 9, 11, 12, 15, 17, 21, 24],
        earthScore: 76,
        breakdown: { titleSafety: 88, growthDrivers: 78, liquidity: 62, rentYield: 15 },
      },
      {
        title: 'Farm land parcel',
        location: '[Locality], Lucknow outskirts',
        ticket: '₹XX lakh',
        metric: { label: 'Area trend', value: 'Steady' },
        sparkline: [10, 10, 11, 12, 12, 14, 15, 17],
        earthScore: 68,
        breakdown: { titleSafety: 82, growthDrivers: 64, liquidity: 50, rentYield: 10 },
      },
      {
        title: 'Plot in approved layout',
        location: '[Locality], Pune',
        ticket: '₹XX lakh',
        metric: { label: 'Area trend', value: 'Rising' },
        sparkline: [12, 13, 15, 18, 19, 23, 26, 30],
        earthScore: 80,
        breakdown: { titleSafety: 92, growthDrivers: 80, liquidity: 66, rentYield: 18 },
      },
    ],
  },
  {
    id: 'rental',
    bentoTitle: 'Pre-leased commercial',
    bentoLine: 'Spaces already earning rent from a tenant.',
    goal: 'Rental income',
    product: 'Pre-leased',
    cards: [
      {
        title: 'Pre-leased bank branch',
        location: '[Locality], Delhi NCR',
        ticket: '₹X.X Cr',
        metric: { label: 'Rent yield', value: 'X.X% p.a.' },
        earthScore: 85,
        breakdown: { titleSafety: 92, growthDrivers: 70, liquidity: 75, rentYield: 88 },
      },
      {
        title: 'Leased retail space',
        location: '[Locality], Hyderabad',
        ticket: '₹XX lakh',
        metric: { label: 'Rent yield', value: 'X.X% p.a.' },
        earthScore: 79,
        breakdown: { titleSafety: 86, growthDrivers: 68, liquidity: 70, rentYield: 84 },
      },
      {
        title: 'Office floor with tenant',
        location: '[Locality], Bangalore',
        ticket: '₹X.X Cr',
        metric: { label: 'Rent yield', value: 'X.X% p.a.' },
        earthScore: 81,
        breakdown: { titleSafety: 88, growthDrivers: 76, liquidity: 72, rentYield: 80 },
      },
    ],
  },
  {
    id: 'below-market',
    bentoTitle: 'Bank auction properties',
    bentoLine: 'Bank-listed assets, title-checked before you bid.',
    goal: 'Below market',
    product: 'Bank auctions',
    cards: [
      {
        title: 'Bank auction flat',
        location: '[Locality], Mumbai',
        ticket: 'Reserve ₹XX lakh',
        metric: { label: 'Reserve vs market', value: 'XX% below' },
        earthScore: 72,
        breakdown: { titleSafety: 74, growthDrivers: 70, liquidity: 68, rentYield: 40 },
      },
      {
        title: 'Auction commercial unit',
        location: '[Locality], Delhi NCR',
        ticket: 'Reserve ₹X.X Cr',
        metric: { label: 'Reserve vs market', value: 'XX% below' },
        earthScore: 70,
        breakdown: { titleSafety: 72, growthDrivers: 66, liquidity: 64, rentYield: 55 },
      },
      {
        title: 'Auction plot',
        location: '[Locality], Jaipur',
        ticket: 'Reserve ₹XX lakh',
        metric: { label: 'Reserve vs market', value: 'XX% below' },
        earthScore: 69,
        breakdown: { titleSafety: 70, growthDrivers: 68, liquidity: 58, rentYield: 12 },
      },
    ],
  },
  {
    id: 'early',
    bentoTitle: 'Pre-launch projects',
    bentoLine: 'Early allotment in RERA-registered projects.',
    goal: 'Early access',
    product: 'Pre-launch',
    cards: [
      {
        title: 'Pre-launch tower units',
        location: '[Project], Pune',
        ticket: 'From ₹XX lakh',
        metric: { label: 'Launch window', value: 'QX 20XX' },
        earthScore: 66,
        breakdown: { titleSafety: 78, growthDrivers: 82, liquidity: 45, rentYield: 30 },
      },
      {
        title: 'Early plot allotment',
        location: '[Project], Lucknow',
        ticket: 'From ₹XX lakh',
        metric: { label: 'Launch window', value: 'QX 20XX' },
        earthScore: 64,
        breakdown: { titleSafety: 74, growthDrivers: 80, liquidity: 42, rentYield: 10 },
      },
      {
        title: 'Pre-launch villas',
        location: '[Project], Hyderabad',
        ticket: 'From ₹X.X Cr',
        metric: { label: 'Launch window', value: 'QX 20XX' },
        earthScore: 67,
        breakdown: { titleSafety: 76, growthDrivers: 84, liquidity: 48, rentYield: 28 },
      },
    ],
  },
  {
    id: 'fractional',
    bentoTitle: 'Fractional ownership',
    bentoLine: 'Only through SEBI-registered SM REIT partners.',
    legalReview: true,
    goal: 'From ₹10 lakh',
    product: 'Fractional*',
    cards: [
      {
        title: 'Grade-A office fraction',
        location: '[Locality], Bangalore',
        ticket: 'From ₹10 lakh',
        metric: { label: 'Target yield', value: 'X.X% p.a.' },
        earthScore: 74,
        breakdown: { titleSafety: 85, growthDrivers: 72, liquidity: 60, rentYield: 78 },
      },
      {
        title: 'Warehouse fraction',
        location: '[Locality], Delhi NCR',
        ticket: 'From ₹10 lakh',
        metric: { label: 'Target yield', value: 'X.X% p.a.' },
        earthScore: 71,
        breakdown: { titleSafety: 82, growthDrivers: 70, liquidity: 58, rentYield: 76 },
      },
    ],
  },
  {
    id: 'platinum',
    bentoTitle: 'Platinum land banking & joint development',
    bentoLine: 'Large parcels and JD deals, handled privately.',
    wide: true,
    goal: 'Platinum',
    product: 'Land banking',
    cards: [
      {
        title: 'Large land parcel',
        location: '[District], NCR belt',
        ticket: '₹XX Cr+',
        metric: { label: 'Access', value: 'Invite-only' },
        earthScore: 77,
        breakdown: { titleSafety: 90, growthDrivers: 80, liquidity: 40, rentYield: 5 },
      },
      {
        title: 'Agricultural land bank',
        location: '[District], Maharashtra',
        ticket: '₹XX Cr+',
        metric: { label: 'Access', value: 'Invite-only' },
        earthScore: 73,
        breakdown: { titleSafety: 86, growthDrivers: 74, liquidity: 36, rentYield: 8 },
      },
    ],
  },
]

export const earthScoreBars: { key: keyof EarthScoreBreakdown; label: string }[] = [
  { key: 'titleSafety', label: 'Title safety' },
  { key: 'growthDrivers', label: 'Growth drivers' },
  { key: 'liquidity', label: 'Liquidity' },
  { key: 'rentYield', label: 'Rent yield' },
]

export const investTools: InvestToolCard[] = [
  {
    id: 'roi',
    icon: 'Calculator',
    title: 'ROI calculator',
    description:
      'Price plus stamp duty, rent, low/mid/high scenarios, tax and exit cost — see your net return.',
  },
  {
    id: 'portfolio',
    icon: 'LayoutDashboard',
    title: 'Portfolio dashboard',
    description:
      'Track every property you hold through Earth Spaces in one place.',
  },
  {
    id: 'exit',
    icon: 'DoorOpen',
    title: 'Exit desk',
    description: 'Sell any property bought here, in 24 hours.',
    highlighted: true,
  },
]

export const investDisclaimers = [
  '*Fractional ownership offered only through SEBI-registered SM REIT partners.',
  'Past growth does not guarantee future returns.',
  'Scenarios are illustrations, not promises.',
  'Earth Spaces shows data, not investment advice.',
]
