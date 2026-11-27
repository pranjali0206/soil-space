/**
 * Earth Insights — REAL market data (no samples).
 *
 * Every figure below was checked against its original source on 2026-11-27:
 *  - Q3 2026 (Jul–Sep 2026) launches, sales, available inventory and average
 *    price: ANAROCK Research, "Residential Market Viewpoints, Pan-India Q3 2026",
 *    Table 1 (+ Tables 2–5 for year-on-year changes).
 *  - Q3 2025 average prices: ANAROCK, "Residential Market Viewpoints, Pan-India
 *    Q3 2025", capital values table.
 *  - Q3 2023 and Q3 2024 average prices: ANAROCK data as reported by PTI
 *    (Outlook Business, 29 Sep 2024).
 * Prices are ANAROCK's average base selling price in ₹ per sq ft. "Unsold" is
 * ANAROCK's available inventory (launched, not yet sold, any construction stage).
 * Update this file when ANAROCK publishes Q4 2026 (usually late December).
 */

export interface PricePoint {
  period: string
  value: number // ₹ per sq ft
}

export interface UnitStat {
  units: number
  /** year-on-year change as stated in the source, % */
  yoy: number
}

export interface Driver {
  name: string
  /** short, honest status as of the source date */
  status: string
  note: string
  sourceTitle: string
  sourceUrl: string
  date: string
}

export interface CityInsights {
  city: string
  photo: { src: string; alt: string; credit: string; creditUrl: string }
  price: PricePoint[]
  /** stated y-o-y change of the latest price, % */
  priceYoy: number
  sold: UnitStat
  launched: UnitStat
  unsold: UnitStat
  drivers: Driver[]
}

export const insightsSection = {
  eyebrow: 'Earth Insights',
  title: 'Decide with data, not guesswork.',
  paragraph:
    'Real figures for India’s seven biggest housing markets, from ANAROCK’s quarterly research. Every number shows where it comes from.',
  period: 'Jul–Sep 2026',
  bottomLink: (city: string) => `See full insights for ${city}`,
}

export const insightSources = {
  q3_2026: {
    title: 'ANAROCK, Residential Market Viewpoints, Pan-India Q3 2026',
    url: 'https://websitemedia.anarock.com/media/Q3_2026_Pan_India_Residential_Market_Viewpoints_9cf1a7e616.pdf',
    date: 'Sep 2026',
  },
  q3_2025: {
    title: 'ANAROCK, Residential Market Viewpoints, Pan-India Q3 2025',
    url: 'https://websitemedia.anarock.com/media/Q3_2025_PAN_India_Residential_Market_Viewpoints_5aec3baa0f.pdf',
    date: 'Sep 2025',
  },
  q3_2024: {
    title: 'ANAROCK data via PTI (Outlook Business)',
    url: 'https://www.outlookbusiness.com/corporate/housing-prices-in-delhi-ncr-bengaluru-jump-29-in-jul-sep-anarock',
    date: 'Sep 2024',
  },
}

const P = (v23: number, v24: number, v25: number, v26: number): PricePoint[] => [
  { period: 'Q3 2023', value: v23 },
  { period: 'Q3 2024', value: v24 },
  { period: 'Q3 2025', value: v25 },
  { period: 'Q3 2026', value: v26 },
]
const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`

export const cityInsights: CityInsights[] = [
  {
    city: 'Delhi NCR',
    photo: { src: '/images/insights/delhi-ncr.webp', alt: 'A Mughal pavilion in Delhi silhouetted against an orange sunset, birds in flight', credit: 'Ashutosh Anand / Pexels', creditUrl: pexels(29849577) },
    price: P(5570, 7200, 8900, 9980),
    priceYoy: 12,
    sold: { units: 13750, yoy: -1 },
    launched: { units: 10900, yoy: -14 },
    unsold: { units: 86200, yoy: -2 },
    drivers: [
      { name: 'Noida International Airport, Jewar', status: 'Operational', note: 'Commercial flights began on 15 June 2026.', sourceTitle: 'News On AIR', sourceUrl: 'https://newsonair.gov.in/noida-international-airport-in-jewar-begins-commercial-flight-operations-this-morning/', date: 'Jun 2026' },
      { name: 'Dwarka Expressway (Delhi section) & UER-II', status: 'Operational', note: 'Opened 17 August 2025; faster links to IGI Airport.', sourceTitle: 'Business Today', sourceUrl: 'https://www.businesstoday.in/india/story/rs11000-cr-expressways-launched-in-delhi-faster-igi-access-smoother-ncr-connectivity-check-details-489729-2025-08-17', date: 'Aug 2025' },
    ],
  },
  {
    city: 'Mumbai MMR',
    photo: { src: '/images/insights/mumbai.webp', alt: 'The Mumbai skyline across the sea under a cloudy sky', credit: 'Abhishek Biradar / Pexels', creditUrl: pexels(39969973) },
    price: P(13150, 16300, 17230, 17950),
    priceYoy: 4,
    sold: { units: 31750, yoy: 5 },
    launched: { units: 37500, yoy: 27 },
    unsold: { units: 198050, yoy: 12 },
    drivers: [
      { name: 'Navi Mumbai International Airport', status: 'Operational', note: 'Commercial operations since 25 December 2025.', sourceTitle: 'Business Today', sourceUrl: 'https://www.businesstoday.in/india/story/navi-mumbai-international-airport-starts-operations-with-15-domestic-flights-indigo-flies-first-arrival-508118-2025-12-25', date: 'Dec 2025' },
      { name: 'Metro Line 3 (Aqua Line), Aarey–Cuffe Parade', status: 'Operational', note: 'Fully open since 8 October 2025; 33.5 km underground.', sourceTitle: 'JICA', sourceUrl: 'https://www.jica.go.jp/english/overseas/india/information/press/2025/1574477_59609.html', date: 'Oct 2025' },
    ],
  },
  {
    city: 'Bengaluru',
    photo: { src: '/images/insights/bengaluru.webp', alt: 'Vidhana Soudha in Bengaluru under a vivid sunset sky', credit: 'Vivek Chugh / Pexels', creditUrl: pexels(739987) },
    price: P(6275, 8100, 8870, 9600),
    priceYoy: 8,
    sold: { units: 16650, yoy: 12 },
    launched: { units: 17700, yoy: 16 },
    unsold: { units: 80200, yoy: 35 },
    drivers: [
      { name: 'Namma Metro Yellow Line', status: 'Operational', note: '19.15 km via Silk Board to Electronics City; since August 2025.', sourceTitle: 'The Hans India', sourceUrl: 'https://www.thehansindia.com/news/national/modi-launches-yellow-line-of-namma-metro-995632', date: 'Aug 2025' },
      { name: 'Namma Metro Pink Line (elevated section)', status: 'Operational', note: '7.5 km Kalena Agrahara–Tavarekere opened 13 November 2026; underground section still being built.', sourceTitle: 'OneIndia', sourceUrl: 'https://www.oneindia.com/bengaluru/bengaluru-pink-line-metro-pm-modi-to-flag-off-7-5-km-kalena-agrahara-tavarekere-stretch-at-12-45-pm-8258445.html', date: 'Nov 2026' },
    ],
  },
  {
    city: 'Pune',
    photo: { src: '/images/insights/pune.webp', alt: 'The Aga Khan Palace in Pune on a bright day', credit: 'Charlie Heng / Pexels', creditUrl: pexels(15623165) },
    price: P(6550, 7600, 7935, 8420),
    priceYoy: 6,
    sold: { units: 15700, yoy: -5 },
    launched: { units: 18750, yoy: -3 },
    unsold: { units: 86900, yoy: 5 },
    drivers: [
      { name: 'Metro Line 3, Hinjewadi–Shivajinagar', status: 'Operational', note: 'Passenger service since 4 November 2026 (17 of 23 stations open).', sourceTitle: 'Open Magazine', sourceUrl: 'https://openthemagazine.com/india/pm-modi-inaugurates-pune-metros-pink-line-lays-foundation-for-rs-13500-crore-phase-ii', date: 'Nov 2026' },
      { name: 'Metro Phase II (Lines 2A, 2B, 4, 4A)', status: 'Approved', note: 'Foundation stone laid 3 November 2026; about ₹13,500 crore.', sourceTitle: 'Open Magazine', sourceUrl: 'https://openthemagazine.com/india/pm-modi-inaugurates-pune-metros-pink-line-lays-foundation-for-rs-13500-crore-phase-ii', date: 'Nov 2026' },
    ],
  },
  {
    city: 'Hyderabad',
    photo: { src: '/images/insights/hyderabad.webp', alt: 'Durgam Cheruvu lake and its cable-stayed bridge near HITEC City, Hyderabad', credit: 'Jansher Chakkittammal / Pexels', creditUrl: pexels(16573687) },
    price: P(5400, 7150, 7750, 8200),
    priceYoy: 6,
    sold: { units: 12950, yoy: 15 },
    launched: { units: 18950, yoy: 120 },
    unsold: { units: 114700, yoy: 20 },
    drivers: [
      { name: 'Regional Ring Road, northern section', status: 'Pre-construction', note: '161 km; bidding delayed again in August 2026.', sourceTitle: 'Telangana Today', sourceUrl: 'https://telanganatoday.com/regional-ring-road-project-faces-fresh-delay-as-nhai-extends-bid-deadline-for-sixth-time', date: 'Aug 2026' },
      { name: 'Hyderabad Metro Phase II', status: 'Awaiting approval', note: 'Expansion proposals still pending with the Centre.', sourceTitle: 'Telangana Today', sourceUrl: 'https://telanganatoday.com/hyderabad-metro-expansion-stalled-while-centre-clears-vizag-vijayawada-dprs', date: 'Aug 2026' },
    ],
  },
  {
    city: 'Chennai',
    photo: { src: '/images/insights/chennai.webp', alt: 'Aerial view of Chennai’s buildings with Marina Beach behind', credit: 'MARI PANDY / Pexels', creditUrl: pexels(8572308) },
    price: P(5770, 6680, 7010, 7345),
    priceYoy: 5,
    sold: { units: 5400, yoy: -10 },
    launched: { units: 5850, yoy: -9 },
    unsold: { units: 34150, yoy: 5 },
    drivers: [
      { name: 'Metro Phase II, Poonamallee–Vadapalani', status: 'Operational', note: 'First Phase II stretch, open since October 2026; rest under construction.', sourceTitle: 'DT Next', sourceUrl: 'https://www.dtnext.in/news/chennai/over-25000-passengers-take-ride-on-first-day-of-new-yellow-line-of-chennai-metro', date: 'Oct 2026' },
      { name: 'Chennai Peripheral Ring Road', status: 'Under contract', note: '~133 km Ennore–Mamallapuram; final stretch tendered November 2025.', sourceTitle: 'Swarajya', sourceUrl: 'https://swarajyamag.com/amp/story/infrastructure/chennai-peripheral-ring-road-project-tenders-floated-for-final-30-km-stretch', date: 'Nov 2025' },
    ],
  },
  {
    city: 'Kolkata',
    photo: { src: '/images/insights/kolkata.webp', alt: 'Howrah Bridge lit up at night over traffic light trails, Kolkata', credit: 'Kuntal Biswas / Pexels', creditUrl: pexels(28737040) },
    price: P(5000, 5700, 6060, 6500),
    priceYoy: 7,
    sold: { units: 4000, yoy: -4 },
    launched: { units: 4650, yoy: -5 },
    unsold: { units: 30400, yoy: 9 },
    drivers: [
      { name: 'Three new metro sections incl. airport link', status: 'Operational', note: 'Opened 22 August 2025 on the Yellow, Green and Orange lines.', sourceTitle: 'The Tribune', sourceUrl: 'https://www.tribuneindia.com/news/india/pm-flags-off-3-new-metro-routes-in-kolkata-expected-to-ease-congestion-on-choked-roads', date: 'Aug 2025' },
      { name: 'Orange Line to IT Centre, Sector V', status: 'Trial runs', note: 'Commercial service targeted for December 2026.', sourceTitle: 'Construction World', sourceUrl: 'https://www.constructionworld.in/amp/transport-infrastructure/metro-rail-and-railways-infrastructure/kolkata-metros-4.5-km-beleghata-it-centre-corridor-eyes-december-opening/99669', date: 'Nov 2026' },
    ],
  },
]
