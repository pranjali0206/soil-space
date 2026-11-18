export interface NavLink {
  label: string
  href: string
  /** lucide icon name rendered at small size in mega menus */
  icon?: string
  /** one-line helper under the label */
  hint?: string
}

export interface MegaMenuFeature {
  eyebrow: string
  title: string
  description: string
  cta: string
  href: string
  /** which EARTH BRIGHT tint the featured card sits on */
  tint: 'peach' | 'sage' | 'butter'
  /** featured image — null until real photography exists (brief §9.5: no AI as real listings) */
  image: string | null
}

export interface MegaMenuColumn {
  heading?: string
  links: NavLink[]
}

export interface HeaderMenu {
  id: string
  label: string
  href: string
  columns: MegaMenuColumn[]
  feature: MegaMenuFeature
}

/** Brief §7.1 — header chrome */
export const mainHeader = {
  brand: 'Earth Spaces',
  homeLabel: 'Earth Spaces — home',
  searchLabel: 'Search',
  searchPlaceholder: 'Locality or project',
  searchAction: '/buy',
  cityLabel: 'City',
  login: { label: 'Login', href: '/contact' },
  primaryCta: { label: 'Sell in 24 hrs', href: '/sell', badge: '24' },
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menuTitle: 'Menu',
}

// SAMPLE — replace before launch. TODO: REAL DATA — cities actually served.
export const headerCities = [
  'Delhi NCR',
  'Mumbai',
  'Pune',
  'Bengaluru',
  'Hyderabad',
  'Lucknow',
  'Jaipur',
]

/** Brief §7.1 — the six menus, in this order. Nowhere else repeats them. */
export const headerMenus: HeaderMenu[] = [
  {
    id: 'sell',
    label: 'Sell in 24 hrs',
    href: '/sell',
    columns: [
      {
        heading: 'Sell',
        links: [
          { label: 'Sell my property', href: '/sell', icon: 'Clock', hint: 'Verified offer within 24 hours of inspection' },
          { label: 'Check my value', href: '/sell#check-value', icon: 'Calculator', hint: 'A price range with the proof behind it' },
          { label: 'Fix my papers', href: '/property-check#fix-papers', icon: 'FileCheck', hint: 'Get document-ready first' },
          { label: 'Sell & upgrade', href: '/sell#upgrade', icon: 'ArrowUpRight' },
        ],
      },
      {
        heading: 'Good to know',
        links: [
          { label: 'How it works', href: '/sell#how-it-works', icon: 'ListChecks' },
          { label: 'Fees', href: '/sell#fees', icon: 'Receipt' },
          { label: 'Selling from abroad', href: '/nri', icon: 'Globe' },
        ],
      },
    ],
    feature: {
      eyebrow: 'For document-ready properties',
      title: 'A verified offer within 24 hours of inspection',
      description: 'Token money the same day. Registration and full payout in 3–15 days.',
      cta: 'Get my offer',
      href: '/sell',
      tint: 'peach',
      image: null,
    },
  },
  {
    id: 'buy',
    label: 'Buy',
    href: '/buy',
    columns: [
      {
        heading: 'Homes',
        links: [
          { label: 'Homes under ₹1 Cr', href: '/buy#under-1cr', icon: 'Home' },
          { label: 'Premium homes', href: '/buy#premium', icon: 'Building2' },
          { label: 'Luxury & Platinum', href: '/platinum', icon: 'Gem' },
          { label: 'New projects', href: '/buy#new-projects', icon: 'Sparkles' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Every listing',
      title: 'Title checked before it is listed',
      description: 'Browse homes our legal team has already looked through.',
      cta: 'Explore homes',
      href: '/buy',
      tint: 'sage',
      image: null,
    },
  },
  {
    id: 'invest',
    label: 'Invest',
    href: '/invest',
    columns: [
      {
        heading: 'Opportunities',
        links: [
          { label: 'Plots & land', href: '/invest#plots', icon: 'LandPlot' },
          { label: 'Pre-leased commercial', href: '/invest#pre-leased', icon: 'Store' },
          { label: 'Bank auction properties', href: '/invest#auctions', icon: 'Landmark' },
          { label: 'Pre-launch projects', href: '/invest#pre-launch', icon: 'Rocket' },
        ],
      },
      {
        heading: 'Tools',
        links: [
          { label: 'Fractional, via SEBI-registered partners', href: '/invest#fractional', icon: 'PieChart' },
          { label: 'Platinum land banking', href: '/platinum', icon: 'Vault' },
          { label: 'Returns calculator', href: '/invest#roi', icon: 'Calculator' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Exit desk',
      title: 'Invest with an exit plan',
      description: 'Sell anything you bought through us with the same 24-hour process.',
      cta: 'See how it works',
      href: '/invest',
      tint: 'butter',
      image: null,
    },
  },
  {
    id: 'commercial',
    label: 'Commercial',
    href: '/commercial',
    columns: [
      {
        heading: 'Spaces',
        links: [
          { label: 'Shops', href: '/commercial#shops', icon: 'Store' },
          { label: 'Offices', href: '/commercial#offices', icon: 'Briefcase' },
          { label: 'Warehouses', href: '/commercial#warehouses', icon: 'Warehouse' },
          { label: 'Showrooms', href: '/commercial#showrooms', icon: 'PanelsTopLeft' },
          { label: 'Whole buildings', href: '/commercial#buildings', icon: 'Building' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Buy, sell or lease',
      title: 'Commercial spaces, verified',
      description: 'Shops to full buildings, with titles checked before listing.',
      cta: 'Explore commercial',
      href: '/commercial',
      tint: 'peach',
      image: null,
    },
  },
  {
    id: 'services',
    label: 'Services',
    href: '/legal',
    columns: [
      {
        heading: 'Money',
        links: [
          { label: 'Home loans', href: '/loans', icon: 'Home', hint: 'Through partner banks' },
          { label: 'Loan against property', href: '/loans#lap', icon: 'Landmark' },
        ],
      },
      {
        heading: 'Paperwork',
        links: [
          { label: 'Property check', href: '/property-check', icon: 'FileSearch', hint: 'Title, encumbrance, land records' },
          { label: 'Legal & registration', href: '/legal', icon: 'Stamp', hint: 'Through to namantaran' },
        ],
      },
      {
        heading: 'From abroad',
        links: [{ label: 'NRI desk', href: '/nri', icon: 'Globe', hint: 'Power of attorney, TDS, video inspection' }],
      },
    ],
    feature: {
      eyebrow: 'One team',
      title: 'From title check to namantaran',
      description: 'Documents, bank NOC, registration and mutation — handled by one team.',
      cta: 'Talk to an expert',
      href: '/contact',
      tint: 'sage',
      image: null,
    },
  },
  {
    id: 'insights',
    label: 'Insights',
    href: '/insights',
    columns: [
      {
        heading: 'Read',
        links: [
          { label: 'City price trends', href: '/insights#trends', icon: 'TrendingUp' },
          { label: 'Circle rate vs market rate', href: '/insights#circle-rates', icon: 'BarChart3' },
          { label: 'Guides', href: '/insights#guides', icon: 'BookOpen' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Source and date on every chart',
      title: 'Decide with data',
      description: 'Registered deals, circle rates and growth drivers for your city.',
      cta: 'See insights',
      href: '/insights',
      tint: 'butter',
      image: null,
    },
  },
]
