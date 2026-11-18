export interface Story {
  initials: string
  name: string
  city: string
  tier: 'Silver' | 'Gold' | 'Platinum'
  quote: string
}

/**
 * §5.15 — customer stories stay hidden until real stories exist.
 * Flip to true only after replacing the SAMPLE entries below with real,
 * consented customer stories.
 */
export const showStories = false

export const storiesSectionTitle = 'Families who moved forward with us'

// SAMPLE — replace before launch. These are illustrative stubs, not real customers.
export const stories: Story[] = [
  {
    initials: 'RK',
    name: 'R. K.',
    city: 'Delhi NCR',
    tier: 'Silver',
    quote:
      'The offer came the day after inspection, exactly as promised. [SAMPLE]',
  },
  {
    initials: 'SM',
    name: 'S. M.',
    city: 'Pune',
    tier: 'Gold',
    quote:
      'One team handled everything from the legal check to namantaran. [SAMPLE]',
  },
  {
    initials: 'AV',
    name: 'A. V.',
    city: 'Hyderabad',
    tier: 'Platinum',
    quote:
      'Our land parcel was handled quietly and professionally. [SAMPLE]',
  },
]
