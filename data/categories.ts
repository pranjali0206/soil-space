export interface CategoryTab {
  id: string
  label: string
  /** path under /public */
  icon: string
  href: string
  badge?: string
}

/** §5.3 — hero category tab strip (Cars24 pattern) */
export const categoryTabs: CategoryTab[] = [
  { id: 'home', label: 'Home', icon: '/icons/home.png', href: '/' },
  { id: 'buy', label: 'Buy', icon: '/icons/buy.png', href: '/buy' },
  {
    id: 'sell',
    label: 'Sell in 24 hrs',
    icon: '/icons/sell.png',
    href: '/sell',
    badge: '24 hrs',
  },
  { id: 'invest', label: 'Invest', icon: '/icons/invest.png', href: '/invest' },
  { id: 'commercial', label: 'Commercial', icon: '/icons/commercial.png', href: '/commercial' },
  { id: 'loans', label: 'Home Loans', icon: '/icons/loans.png', href: '/loans' },
  { id: 'property-check', label: 'Property Check', icon: '/icons/property-check.png', href: '/property-check' },
  { id: 'legal', label: 'Legal & Registration', icon: '/icons/legal.png', href: '/legal' },
]

/** §5.3 — intro above the category tabs */
export const categoryStripIntro = {
  heading: 'Where would you like to begin?',
  sub: 'Sell, buy, invest, or simply get your papers checked. Every path runs on the same verified process — with one team beside you from the first call to the day the deed is registered.',
}
