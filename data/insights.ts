export interface PriceTrendPoint {
  quarter: string
  rate: number // ₹/sq ft
}

export interface RateComparison {
  circleRate: number
  marketRate: number
}

export interface PriceBand {
  band: string
  listings: number
}

export interface DealStat {
  icon: string
  label: string
  value: string
}

export interface GrowthDriver {
  icon: string
  label: string
  status: string
}

export interface CityInsights {
  priceTrend: PriceTrendPoint[]
  rateComparison: RateComparison
  priceSpread: PriceBand[]
  dealStats: DealStat[]
  growthDrivers?: GrowthDriver[]
}

/** Brief §7.15 — Earth Insights */
export const insightsSection = {
  eyebrow: 'Earth Insights',
  title: 'Decide with data, not guesswork.',
  paragraph: 'City-wise trends, registered deals and growth drivers, each with its source and date.',
  sampleLabel: 'Sample data',
  bottomLink: (city: string) => `See full insights for ${city}`,
  tableCaption: (title: string, city: string) => `${title} in ${city} (sample data)`,
}

export const insightCities = [
  'Delhi NCR',
  'Mumbai',
  'Pune',
  'Bangalore',
  'Hyderabad',
  'Lucknow',
  'Jaipur',
]

export interface InsightCardMeta {
  id: 'trend' | 'rates' | 'deals' | 'drivers'
  title: string
  icon: string
  insight: string
  // SAMPLE — TODO: REAL DATA
  source: string
  asOf: string
}

/** The brief's four cards: price trend, circle vs market, registered deals, growth drivers */
export const insightCards: InsightCardMeta[] = [
  {
    id: 'trend',
    title: 'Price trend',
    icon: 'TrendingUp',
    insight: 'Rates have moved steadily over the last eight quarters.',
    source: '[Registered transactions, sub-registrar data]',
    asOf: '[Quarter YYYY]',
  },
  {
    id: 'rates',
    title: 'Circle rate vs market rate',
    icon: 'Scale',
    insight: 'The gap between the official and market rate shapes your stamp duty.',
    source: '[State circle-rate notification; registered deals]',
    asOf: '[Month YYYY]',
  },
  {
    id: 'deals',
    title: 'Registered deals',
    icon: 'FileCheck',
    insight: 'Registered values are the ground truth behind every estimate.',
    source: '[Sub-registrar office records]',
    asOf: '[Quarter YYYY]',
  },
  {
    id: 'drivers',
    title: 'Growth drivers',
    icon: 'Lightbulb',
    insight: 'What is changing nearby: transport, jobs and approvals.',
    source: '[Government project notifications]',
    asOf: '[Month YYYY]',
  },
]

/** Sample growth drivers; cities without their own list use these. */
// SAMPLE — replace before launch.
export const defaultGrowthDrivers: GrowthDriver[] = [
  { icon: 'TrainFront', label: '[Metro line extension]', status: 'Under construction' },
  { icon: 'Route', label: '[Expressway link]', status: 'Approved' },
  { icon: 'Building2', label: '[Business park]', status: 'Announced' },
]

// SAMPLE — replace before launch. All figures below are illustrative.
export const cityInsights: Record<string, CityInsights> = {
  'Delhi NCR': {
    priceTrend: [
      { quarter: 'Q1 24', rate: 8200 },
      { quarter: 'Q2 24', rate: 8350 },
      { quarter: 'Q3 24', rate: 8600 },
      { quarter: 'Q4 24', rate: 8750 },
      { quarter: 'Q1 25', rate: 9050 },
      { quarter: 'Q2 25', rate: 9300 },
      { quarter: 'Q3 25', rate: 9480 },
      { quarter: 'Q4 25', rate: 9700 },
    ],
    rateComparison: { circleRate: 7200, marketRate: 9700 },
    priceSpread: [
      { band: '< ₹50 L', listings: 24 },
      { band: '₹50 L – 1 Cr', listings: 46 },
      { band: '₹1 – 2 Cr', listings: 38 },
      { band: '₹2 – 5 Cr', listings: 21 },
      { band: '₹5 Cr+', listings: 9 },
    ],
    dealStats: [
      { icon: 'FileCheck', label: 'Deals registered', value: 'X,XXX' },
      { icon: 'Banknote', label: 'Gross value', value: '₹XXX Cr' },
      { icon: 'LineChart', label: 'Avg. registered rate', value: '₹X,XXX/sq ft' },
    ],
  },
  Mumbai: {
    priceTrend: [
      { quarter: 'Q1 24', rate: 18200 },
      { quarter: 'Q2 24', rate: 18500 },
      { quarter: 'Q3 24', rate: 18900 },
      { quarter: 'Q4 24', rate: 19100 },
      { quarter: 'Q1 25', rate: 19600 },
      { quarter: 'Q2 25', rate: 19900 },
      { quarter: 'Q3 25', rate: 20400 },
      { quarter: 'Q4 25', rate: 20800 },
    ],
    rateComparison: { circleRate: 15400, marketRate: 20800 },
    priceSpread: [
      { band: '< ₹1 Cr', listings: 14 },
      { band: '₹1 – 2 Cr', listings: 42 },
      { band: '₹2 – 5 Cr', listings: 48 },
      { band: '₹5 – 10 Cr', listings: 22 },
      { band: '₹10 Cr+', listings: 11 },
    ],
    dealStats: [
      { icon: 'FileCheck', label: 'Deals registered', value: 'X,XXX' },
      { icon: 'Banknote', label: 'Gross value', value: '₹XXX Cr' },
      { icon: 'LineChart', label: 'Avg. registered rate', value: '₹XX,XXX/sq ft' },
    ],
  },
  Pune: {
    priceTrend: [
      { quarter: 'Q1 24', rate: 6800 },
      { quarter: 'Q2 24', rate: 6950 },
      { quarter: 'Q3 24', rate: 7150 },
      { quarter: 'Q4 24', rate: 7300 },
      { quarter: 'Q1 25', rate: 7550 },
      { quarter: 'Q2 25', rate: 7700 },
      { quarter: 'Q3 25', rate: 7950 },
      { quarter: 'Q4 25', rate: 8150 },
    ],
    rateComparison: { circleRate: 6100, marketRate: 8150 },
    priceSpread: [
      { band: '< ₹50 L', listings: 31 },
      { band: '₹50 L – 1 Cr', listings: 52 },
      { band: '₹1 – 2 Cr', listings: 29 },
      { band: '₹2 – 5 Cr', listings: 12 },
      { band: '₹5 Cr+', listings: 4 },
    ],
    dealStats: [
      { icon: 'FileCheck', label: 'Deals registered', value: 'X,XXX' },
      { icon: 'Banknote', label: 'Gross value', value: '₹XXX Cr' },
      { icon: 'LineChart', label: 'Avg. registered rate', value: '₹X,XXX/sq ft' },
    ],
  },
}

/** fallback for cities without dedicated sample data */
export const defaultCityInsights: CityInsights = cityInsights['Delhi NCR']

export function getCityInsights(city: string): CityInsights {
  return cityInsights[city] ?? defaultCityInsights
}
