/**
 * One timing system for every animation on the site.
 *
 *   ease      cubic-bezier(0.22, 1, 0.36, 1) — "earth" (CSS: var(--ease-earth))
 *   micro     150–250ms  hovers, taps, toggles
 *   reveal    600–900ms  things entering the screen
 *   stagger   60–90ms    between siblings
 *
 * Only transform, opacity and clip-path are ever animated. GSAP code uses
 * EASE ('earth', registered in lib/gsap.ts); CSS uses var(--ease-earth) and
 * the --dur-* custom properties in globals.css, which mirror these numbers.
 */
export const EASE = 'earth'
export const EASE_BEZIER = [0.22, 1, 0.36, 1] as const

export const DUR = {
  micro: 0.2,
  revealMobile: 0.6,
  reveal: 0.8,
  revealLong: 0.9,
} as const

export const STAGGER = {
  tight: 0.06,
  base: 0.075,
  loose: 0.09,
} as const
