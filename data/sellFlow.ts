/**
 * §7.5 — "Sell your property the easy way" (one-screen auto-advancing stepper).
 *
 * The right column lists the six steps; the active one highlights, reveals its
 * description and a filling timer bar, then advances. The left media panel swaps
 * to the matching clip for the active step. All six clips live in /videos/sell/.
 */

export interface StepMedia {
  /** handwritten-style caption shown on the media card for this step */
  caption: string
  /** poster image shown under/with the video (and on its own until a clip exists) */
  poster: string | null
  /** clip for this step — null renders a labelled placeholder until uploaded */
  video: string | null
}

/**
 * Aligned 1:1 with `sellSteps` in data/steps.ts (same order).
 *
 * Each step advances when its clip ends. A step with `video: null` falls back
 * to its poster, or a labelled placeholder. Clips are 1280×720 H.264, no audio
 * track, cropped to the panel with object-cover.
 */
export const sellStepMedia: StepMedia[] = [
  { caption: 'Your estimate, in minutes', poster: null, video: '/videos/sell/step-1-estimate.mp4' },
  { caption: 'A guided photo tour', poster: null, video: '/videos/sell/step-2-tour.mp4' },
  { caption: 'Papers, checked for you', poster: null, video: '/videos/sell/step-3-legal.mp4' },
  { caption: 'Your final, verified offer', poster: null, video: '/videos/sell/step-4-offer.mp4' },
  { caption: 'Token money, safe in escrow', poster: null, video: '/videos/sell/step-5-token.mp4' },
  { caption: 'Keys handed over, fully paid', poster: null, video: '/videos/sell/step-6-registration.mp4' },
]

/** Milliseconds each step stays active before auto-advancing. */
export const stepAdvanceMs = 5000
