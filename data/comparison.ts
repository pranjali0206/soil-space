/**
 * §5.6 — "An offer today, not in months"
 *
 * The section is driven by one scroll-scrubbed race clock running 0 → 125 days.
 * Every card declares the window it occupies on that clock; the component derives
 * active/done state, card heights and the status line from those numbers.
 */

/** Last day on the shared race clock (traditional sale completes here). */
export const RACE_END_DAY = 125

export interface RaceCard {
  id: string
  title: string
  /** short pill shown under the title */
  pill?: string
  description: string
  /** inclusive start day on the race clock */
  startDay: number
  /** exclusive end day on the race clock */
  endDay: number
  /** diagonal hatched waiting fill (traditional column) */
  hatched?: boolean
  /** small sticker icon on the card corner (Earth Spaces column) */
  sticker?: string
  /** sub-steps listed inside the card */
  checklist?: string[]
}

export interface Milestone {
  title: string
  description: string
  /** day on the race clock when this milestone lands */
  day: number
}

export interface HandledCard {
  icon: string
  title: string
  description: string
  /** bento: the first two cards are wide */
  wide?: boolean
}

export interface FeeLine {
  label: string
  value: string
}

/* ---------------- left column ---------------- */

export const comparisonIntro = {
  eyebrow: 'Earth Spaces lets you move on with',
  heading: 'An offer today, not in months',
  paragraphs: [
    'Selling a home is rarely just about the price. It’s the school admission that can’t wait, the new flat that needs a down payment, the parents you want to move closer to.',
    'So we start with what you need most: certainty. A verified offer and a token amount within 24 hours, then our team takes care of every document, check and signature while you plan what’s next.',
  ],
  cta: { label: 'Get an offer today', href: '/sell' },
  /** 13px trust line under the CTA, each item prefixed with a check icon */
  trustLine: [
    'No broker chasing',
    'No open-house weekends',
    'No obligation to accept',
  ],
  polaroidCaption: 'First day in the new home!',
}

/* ---------------- column headers ---------------- */

export const earthColumnHeader = 'Earth Spaces'
export const traditionalColumnHeader = 'Traditional'

/* ---------------- Earth Spaces race ---------------- */

export const earthRaceCards: RaceCard[] = [
  {
    id: 'offer',
    title: 'Offer + token',
    pill: '24 hrs',
    description:
      'Share a few details. We verify, value and make a firm offer, with a token to show we mean it.',
    startDay: 0,
    endDay: 1,
    sticker: 'Key',
  },
  {
    id: 'legal',
    title: 'Legal check & paperwork',
    pill: 'handled',
    description:
      'The part that usually takes weeks of running around. Our legal team does it end to end.',
    startDay: 1,
    endDay: 12,
    checklist: [
      'Title & ownership verified',
      'EC, property tax & society dues checked',
      'Sale deed drafted & reviewed',
      'Loan closure & NOCs sorted',
    ],
  },
  {
    id: 'registration',
    title: 'Registration',
    pill: '3–15 days',
    description:
      'We book the slot, prepare the papers and sit with you at the sub-registrar’s office.',
    startDay: 12,
    endDay: 15,
    sticker: 'Banknote',
  },
]

/** White card overlapping the offer card. */
export const earthTokenMilestone: Milestone = {
  title: 'Token in hand & plan your move!',
  description: 'Book the movers, look at the new place. Your sale is already moving.',
  day: 1,
}

export const earthDividerLabel = 'Earth Spaces takes over from here'

/** White card closing the Earth Spaces column. */
export const earthPayoutMilestone: Milestone = {
  title: 'Full payout & move on!',
  description: 'Full amount transferred straight to your account. No follow-ups, no surprises.',
  day: 15,
}

/** Grows from day 15 to the end of the clock. */
export const freeTimeZone = {
  big: '~3½ months',
  small:
    'you don’t spend waiting. That’s time back for your family, your next home and your peace of mind.',
  startDay: 15,
  endDay: RACE_END_DAY,
}

/* ---------------- Traditional race ---------------- */

// SAMPLE — typical resale timelines, labelled as such on screen
export const traditionalRaceCards: RaceCard[] = [
  {
    id: 'broker',
    title: 'Find a broker',
    pill: '~2 weeks',
    description: 'Calls, comparisons and commission talks before anything moves.',
    startDay: 0,
    endDay: 14,
    hatched: true,
  },
  {
    id: 'papers',
    title: 'Fix papers & documents',
    pill: '~2–4 weeks',
    description: 'Missing records, pending dues, repeat visits to offices.',
    startDay: 14,
    endDay: 35,
    hatched: true,
  },
  {
    id: 'visits',
    title: 'Buyer visits & negotiation',
    pill: '~2–3 months',
    description: 'Weekend viewings, lowball offers, buyers who go quiet.',
    startDay: 35,
    endDay: 110,
    hatched: true,
  },
  {
    id: 'agreement',
    title: 'Agreement to registration',
    pill: '~1 month',
    description: 'Loan approvals, delays and last-minute renegotiation.',
    startDay: 110,
    endDay: RACE_END_DAY,
    hatched: true,
  },
]

export const traditionalPayoutMilestone: Milestone = {
  title: 'Get paid & move on',
  description: 'Finally, if the deal doesn’t fall through.',
  day: RACE_END_DAY,
}

/* ---------------- race clock ---------------- */

export interface RaceStatus {
  /** shown while the clock is below this day */
  belowDay: number
  /** `{step}` is replaced with the traditional step running at that moment */
  text: string
}

export const raceStatusLines: RaceStatus[] = [
  { belowDay: 0.4, text: 'The clock starts the moment you ask for an offer' },
  { belowDay: 1, text: 'Verifying your property and preparing your offer…' },
  { belowDay: 12, text: 'Token received. Our legal team is on your paperwork.' },
  { belowDay: 15, text: 'Booking your registration slot…' },
  {
    belowDay: RACE_END_DAY,
    text: 'You’ve moved on. Traditional sellers are still at: {step}…',
  },
  { belowDay: Infinity, text: 'Same home. Same city. ~110 days apart.' },
]

export const raceBadges = {
  earth: { label: 'Paid by Day 15', atDay: 15 },
  traditional: { label: 'Day ~125', atDay: RACE_END_DAY },
}

export const comparisonFooter = {
  left: 'Typical timelines based on resale transactions. Actual time depends on property and documentation.',
  right: 'Up to 8× faster',
}

export const comparisonClosingLine =
  'We built Earth Spaces for the moment you decide it’s time to move, not for the months after.'

/* ---------------- "We handle the hard parts" ---------------- */

export const handledTitle = 'We handle the hard parts'
export const handledSub =
  'Everything between "yes" and the money in your account is our job, not yours.'

export const handledCards: HandledCard[] = [
  {
    icon: 'UserSearch',
    title: 'Buyer search',
    description: 'Your property goes to our verified buyer and investor network, not a public listing.',
    wide: true,
  },
  {
    icon: 'ShieldCheck',
    title: 'Title check',
    description: 'Our legal team traces the full chain of ownership before any offer is final.',
    wide: true,
  },
  { icon: 'Files', title: 'Documents', description: 'Missing papers found, fixed and filed.' },
  { icon: 'Landmark', title: 'Bank NOC & loan closure', description: 'We close the old loan and collect the NOC.' },
  { icon: 'Stamp', title: 'Registration', description: 'Slot booked; we sit with you at the sub-registrar.' },
  { icon: 'RefreshCw', title: 'Namantaran', description: 'Mutation in the land records, seen through.' },
]

/** Brief §7.6 — an open fee card: fixed fees vs variable costs. */
// SAMPLE — replace before launch. TODO: REAL DATA for every value.
export const feesCard = {
  title: 'Our fees, upfront',
  sub: 'What you pay us, and what goes to the government. Nothing else.',
  groups: [
    {
      heading: 'Fixed',
      lines: [
        { label: 'Legal & title check', value: '₹X,XXX' },
        { label: 'Registration support', value: 'Included' },
      ],
    },
    {
      heading: 'Variable',
      lines: [
        { label: 'Service fee', value: 'X% of sale value' },
        { label: 'Stamp duty & registration', value: 'State rate, paid to government' },
      ],
    },
  ] satisfies { heading: string; lines: FeeLine[] }[],
  footnote: 'Hidden charges: none.',
}
