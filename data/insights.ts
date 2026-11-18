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

export interface CityInsights {
  priceTrend: PriceTrendPoint[]
  rateComparison: RateComparison
  priceSpread: PriceBand[]
  dealStats: DealStat[]
}

export const insightsSection = {
  title: 'Property price insights',
  paragraph:
    'City-wise trends, registered deals and growth drivers — so every decision is made with clarity.',
  sampleLabel: 'Sample data',
  cardFootnote: 'Source: [placeholder] · Period: [placeholder]',
  bottomLink: (city: string) => `See full insights for ${city} →`,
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
  id: 'trend' | 'rates' | 'spread' | 'deals'
  title: string
  icon: string
  /** tinted header background token */
  tint: 'green-50' | 'linen' | 'soil-50' | 'mist'
  insight: string
}

export const insightCards: InsightCardMeta[] = [
  {
    id: 'trend',
    title: 'Price trend',
    icon: 'TrendingUp',
    tint: 'green-50',
    insight: 'Rates have moved steadily over the last eight quarters.',
  },
  {
    id: 'rates',
    title: 'Circle rate vs market rate',
    icon: 'Scale',
    tint: 'linen',
    insight: 'The gap between official and market rates affects your stamp duty.',
  },
  {
    id: 'spread',
    title: 'Asking price spread',
    icon: 'BarChart3',
    tint: 'soil-50',
    insight: 'Most listings sit in the middle bands — price yours with proof.',
  },
  {
    id: 'deals',
    title: 'Registered deals',
    icon: 'FileCheck',
    tint: 'mist',
    insight: 'Registered values are the ground truth behind every estimate.',
  },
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
