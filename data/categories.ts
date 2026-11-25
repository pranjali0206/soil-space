export interface CategoryTab {
  id: string
  label: string
  /** lucide icon name, mapped in CategoryStrip */
  icon: string
  href: string
  /** CSS badge (brief §7.3: the "24 hrs" badge on Sell) */
  badge?: string
  tone: 'burgundy' | 'olive' | 'brown'
}

/**
 * Brief §7.3 — the eight tiles, in this order. Solid tones rotate burgundy →
 * olive → brown. The earlier multi-colour stickers stay in public/icons, unused.
 */
export const categoryTabs: CategoryTab[] = [
  { id: 'sell', label: 'Sell in 24 hrs', icon: 'HandCoins', href: '/sell', badge: '24 hrs', tone: 'burgundy' },
  { id: 'buy', label: 'Buy', icon: 'Home', href: '/buy', tone: 'olive' },
  { id: 'invest', label: 'Invest', icon: 'TrendingUp', href: '/invest', tone: 'brown' },
  { id: 'commercial', label: 'Commercial', icon: 'Building2', href: '/commercial', tone: 'burgundy' },
  { id: 'loans', label: 'Home loans', icon: 'Landmark', href: '/loans', tone: 'olive' },
  { id: 'property-check', label: 'Property check', icon: 'FileSearch', href: '/property-check', tone: 'brown' },
  { id: 'legal', label: 'Legal & registration', icon: 'Stamp', href: '/legal', tone: 'burgundy' },
  { id: 'nri', label: 'NRI desk', icon: 'Globe', href: '/nri', tone: 'olive' },
]

/** Your heading + intro above the stickers (kept at your request, Q5) */
export const categoryStripIntro = {
  heading: 'Where would you like to begin?',
  sub: 'Sell, buy, invest, or simply get your papers checked. Every path runs on the same verified process — with one team beside you from the first call to the day the deed is registered.',
}
