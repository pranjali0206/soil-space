export interface CategoryTab {
  id: string
  label: string
  /** path under /public */
  icon: string
  href: string
  /** CSS badge (brief §7.3: the marigold "24 hrs" on Sell) */
  badge?: string
  /** small overlay icon while a sticker is borrowed from another tile */
  overlay?: 'globe'
  tint: 'peach' | 'sage' | 'butter'
}

/**
 * Brief §7.3 — the eight stickers, in this order. The only place stickers
 * appear on the page. Tints rotate peach → sage → butter.
 * TODO: REAL DATA — clay sticker set from the Higgsfield phase (one 4×2 sheet).
 * NRI desk borrows the house sticker with a globe badge until its own exists.
 */
export const categoryTabs: CategoryTab[] = [
  { id: 'sell', label: 'Sell in 24 hrs', icon: '/icons/sell.png', href: '/sell', badge: '24 hrs', tint: 'peach' },
  { id: 'buy', label: 'Buy', icon: '/icons/buy.png', href: '/buy', tint: 'sage' },
  { id: 'invest', label: 'Invest', icon: '/icons/invest.png', href: '/invest', tint: 'butter' },
  { id: 'commercial', label: 'Commercial', icon: '/icons/commercial.png', href: '/commercial', tint: 'peach' },
  { id: 'loans', label: 'Home loans', icon: '/icons/loans.png', href: '/loans', tint: 'sage' },
  { id: 'property-check', label: 'Property check', icon: '/icons/property-check.png', href: '/property-check', tint: 'butter' },
  { id: 'legal', label: 'Legal & registration', icon: '/icons/legal.png', href: '/legal', tint: 'peach' },
  { id: 'nri', label: 'NRI desk', icon: '/icons/home.png', href: '/nri', overlay: 'globe', tint: 'sage' },
]

/** Your heading + intro above the stickers (kept at your request, Q5) */
export const categoryStripIntro = {
  heading: 'Where would you like to begin?',
  sub: 'Sell, buy, invest, or simply get your papers checked. Every path runs on the same verified process — with one team beside you from the first call to the day the deed is registered.',
}
