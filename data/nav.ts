export interface NavLink {
  label: string
  href: string
  /** lucide icon name rendered at small size in mega menus */
  icon?: string
}

export interface MegaMenuPromo {
  title: string
  description: string
  cta: string
  href: string
}

export interface MegaMenuColumn {
  heading?: string
  links: NavLink[]
}

export interface CategoryNavItem {
  label: string
  href: string
  /** items with columns open a mega menu */
  columns?: MegaMenuColumn[]
  promo?: MegaMenuPromo
}

export const utilityBar = {
  defaultCity: 'Delhi NCR',
  cities: [
    'Delhi NCR',
    'Mumbai',
    'Pune',
    'Bangalore',
    'Hyderabad',
    'Lucknow',
    'Jaipur',
  ],
  expertLabel: 'Talk to an expert',
  phone: '+91 XXXXX XXXXX', // SAMPLE — replace before launch
}

export const mainHeader = {
  brand: 'Earth Spaces',
  searchPlaceholder: 'Search city, locality or project',
  nriLink: { label: 'For NRIs', href: '/nri' },
  login: { label: 'Login', href: '/contact' },
  primaryCta: { label: 'Sell in 24 hrs', href: '/sell', badge: '24' },
}

export const categoryNav: CategoryNavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Buy',
    href: '/buy',
    columns: [
      {
        links: [
          { label: 'All verified homes', href: '/buy', icon: 'BadgeCheck' },
          { label: 'Homes under ₹1 Cr', href: '/buy#under-1cr', icon: 'Home' },
          { label: 'Premium homes', href: '/buy#premium', icon: 'Building2' },
          { label: 'Luxury & Platinum', href: '/platinum', icon: 'Gem' },
          { label: 'New projects', href: '/buy#new-projects', icon: 'Sparkles' },
        ],
      },
    ],
    promo: {
      title: 'Every listing verified',
      description: 'Title checked, legal cleared — browse with confidence.',
      cta: 'Explore homes',
      href: '/buy',
    },
  },
  {
    label: 'Sell in 24 hrs',
    href: '/sell',
    columns: [
      {
        links: [
          { label: 'Sell my property', href: '/sell', icon: 'Clock' },
          { label: 'Check property value', href: '/sell#check-value', icon: 'Calculator' },
          { label: 'Fix my papers', href: '/property-check#fix-papers', icon: 'FileCheck' },
          { label: 'Sell & upgrade', href: '/sell#upgrade', icon: 'ArrowUpRight' },
        ],
      },
      {
        links: [
          { label: 'NRI selling', href: '/nri', icon: 'Globe' },
          { label: 'How it works', href: '/sell#how-it-works', icon: 'ListChecks' },
          { label: 'Fees', href: '/sell#fees', icon: 'Receipt' },
        ],
      },
    ],
    promo: {
      title: 'Offer in 24 hours',
      description: 'Verified offer and token money within 24 hours of inspection.',
      cta: 'Get my estimate',
      href: '/sell',
    },
  },
  {
    label: 'Invest',
    href: '/invest',
    columns: [
      {
        links: [
          { label: 'Plots & land', href: '/invest#plots', icon: 'LandPlot' },
          { label: 'Pre-leased commercial', href: '/invest#pre-leased', icon: 'Store' },
          { label: 'Bank auction properties', href: '/invest#auctions', icon: 'Landmark' },
          { label: 'Pre-launch projects', href: '/invest#pre-launch', icon: 'Rocket' },
        ],
      },
      {
        links: [
          { label: 'Fractional (via partners)', href: '/invest#fractional', icon: 'PieChart' },
          { label: 'Platinum land banking', href: '/platinum', icon: 'Vault' },
          { label: 'ROI calculator', href: '/invest#roi', icon: 'Calculator' },
        ],
      },
    ],
    promo: {
      title: 'Invest with an exit plan',
      description: 'Every investment can be sold back through our 24-hour process.',
      cta: 'See investments',
      href: '/invest',
    },
  },
  {
    label: 'Commercial',
    href: '/commercial',
    columns: [
      {
        links: [
          { label: 'Shops', href: '/commercial#shops', icon: 'Store' },
          { label: 'Offices', href: '/commercial#offices', icon: 'Briefcase' },
          { label: 'Warehouses', href: '/commercial#warehouses', icon: 'Warehouse' },
          { label: 'Showrooms', href: '/commercial#showrooms', icon: 'PanelsTopLeft' },
          { label: 'Buildings', href: '/commercial#buildings', icon: 'Building' },
        ],
      },
    ],
    promo: {
      title: 'Commercial spaces, verified',
      description: 'Shops to full buildings — titles checked before listing.',
      cta: 'Explore commercial',
      href: '/commercial',
    },
  },
  {
    label: 'Home Loans',
    href: '/loans',
    columns: [
      {
        links: [
          { label: 'Home loan', href: '/loans', icon: 'Home' },
          { label: 'Loan against property', href: '/loans#lap', icon: 'Landmark' },
          { label: 'Balance transfer', href: '/loans#balance-transfer', icon: 'ArrowLeftRight' },
        ],
      },
      {
        links: [
          { label: 'Eligibility', href: '/loans#eligibility', icon: 'UserCheck' },
          { label: 'EMI calculator', href: '/loans#emi', icon: 'Calculator' },
          { label: 'Credit score', href: '/loans#credit-score', icon: 'Gauge' },
        ],
      },
    ],
    promo: {
      title: 'Loans through partner banks',
      description: 'Instant eligibility check and help until disbursal.',
      cta: 'Check eligibility',
      href: '/loans',
    },
  },
  {
    label: 'Property Check',
    href: '/property-check',
    columns: [
      {
        links: [
          { label: 'Title report', href: '/property-check#title', icon: 'FileSearch' },
          { label: 'Encumbrance check', href: '/property-check#encumbrance', icon: 'ShieldCheck' },
          { label: 'Land records / namantaran status', href: '/property-check#land-records', icon: 'ScrollText' },
          { label: 'RERA project check', href: '/property-check#rera', icon: 'BadgeCheck' },
          { label: 'Sample report', href: '/property-check#sample', icon: 'FileText' },
        ],
      },
    ],
    promo: {
      title: 'Know before you sign',
      description: 'Independent checks on any property, yours or one you want.',
      cta: 'Order a check',
      href: '/property-check',
    },
  },
  {
    label: 'Legal',
    href: '/legal',
    columns: [
      {
        links: [
          { label: 'Registration & stamp duty', href: '/legal#registration', icon: 'Stamp' },
          { label: 'Mutation (namantaran)', href: '/legal#mutation', icon: 'RefreshCw' },
          { label: 'Sada chitthi regularisation', href: '/legal#regularisation', icon: 'FileCheck' },
          { label: 'Agreements', href: '/legal#agreements', icon: 'FileSignature' },
        ],
      },
    ],
    promo: {
      title: 'One legal team, start to finish',
      description: 'From title check to namantaran — handled for you.',
      cta: 'Talk to legal',
      href: '/legal',
    },
  },
  {
    label: 'Insights',
    href: '/insights',
    columns: [
      {
        links: [
          { label: 'City price trends', href: '/insights#trends', icon: 'TrendingUp' },
          { label: 'Market reports', href: '/insights#reports', icon: 'BarChart3' },
          { label: 'Guides', href: '/insights#guides', icon: 'BookOpen' },
          { label: 'News', href: '/insights#news', icon: 'Newspaper' },
        ],
      },
    ],
    promo: {
      title: 'Decide with data',
      description: 'Registered deals, circle rates and trends for your city.',
      cta: 'See insights',
      href: '/insights',
    },
  },
]
