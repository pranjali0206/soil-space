/**
 * Brief §7.12 — every rate the calculators use, in one place, each with its
 * source and date. All are SAMPLE until verified.
 * TODO: REAL DATA — confirm each value, source and date before launch.
 */

export interface Rate {
  value: number
  unit: '%' | '% p.a.'
  label: string
  source: string
  asOf: string
  verified: boolean
}

export const rates = {
  homeLoanInterest: {
    value: 8.5,
    unit: '% p.a.',
    label: 'Home-loan interest',
    source: '[Partner bank rate card]',
    asOf: '[Month YYYY]',
    verified: false,
  },
  stampDuty: {
    value: 6,
    unit: '%',
    label: 'Stamp duty',
    source: '[State stamp & registration schedule]',
    asOf: '[Month YYYY]',
    verified: false,
  },
  registrationFee: {
    value: 1,
    unit: '%',
    label: 'Registration fee',
    source: '[State stamp & registration schedule]',
    asOf: '[Month YYYY]',
    verified: false,
  },
  ltcg: {
    value: 12.5,
    unit: '%',
    label: 'Long-term capital gains tax',
    source: '[Income Tax Act, s.112 — confirm with a CA]',
    asOf: '[Month YYYY]',
    verified: false,
  },
  sellingCosts: {
    value: 2,
    unit: '%',
    label: 'Fees & selling costs',
    source: '[Earth Spaces fee schedule]',
    asOf: '[Month YYYY]',
    verified: false,
  },
} satisfies Record<string, Rate>

export const calculatorSuite = {
  eyebrow: 'Calculators',
  heading: 'Do the maths before you decide.',
  sub: 'Four honest estimates. Every rate shows where it comes from.',
  tabs: ['EMI', 'Stamp duty & registration', 'Capital gains', 'What I get in hand'],
  disclaimer: 'Estimate only. Please confirm with a chartered accountant or your lawyer.',
  ratesUsed: 'Rates used',
  /** Signed partners only. Until then the strip shows placeholders tagged Sample. */
  partnerBanksLabel: 'Home loans through partner banks',
  // SAMPLE — TODO: REAL DATA, signed partners only
  partnerBanks: ['[Bank]', '[Bank]', '[Bank]', '[Bank]', '[Bank]', '[Bank]'],
}
