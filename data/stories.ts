export interface Story {
  initials: string
  name: string
  city: string
  tier: 'Silver' | 'Gold' | 'Platinum'
  quote: string
}

/**
 * Customer stories stay hidden until real stories exist. The switch is
 * SHOW_REVIEWS in lib/flags.ts — flip it only after replacing the SAMPLE
 * entries below with real, consented customer stories.
 */

export const storiesSectionTitle = 'Families who moved forward with us'

/** Shown under the heading while the entries below are still samples. */
export const storiesSampleNote = 'Sample stories — real, consented customer stories replace these before launch.'

// SAMPLE — replace before launch. These are illustrative stubs, not real customers.
// TODO: REAL DATA — every card shows a visible Sample tag until this is replaced.
export const stories: Story[] = [
  {
    initials: 'RK',
    name: 'R. K.',
    city: 'Delhi NCR',
    tier: 'Silver',
    quote:
      'The offer came the day after inspection, exactly as promised.',
  },
  {
    initials: 'SM',
    name: 'S. M.',
    city: 'Pune',
    tier: 'Gold',
    quote:
      'One team handled everything from the legal check to namantaran.',
  },
  {
    initials: 'AV',
    name: 'A. V.',
    city: 'Hyderabad',
    tier: 'Platinum',
    quote:
      'Our land parcel was handled quietly and professionally.',
  },
]
