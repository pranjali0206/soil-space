/**
 * Brief §7 — feature flags, both default false.
 *
 * SHOW_REVIEWS       ON since 2026-11-27 at your request (testimonials are slot
 *                    8 of the page flow). The entries in data/stories.ts are
 *                    still SAMPLE and every card shows a visible Sample tag.
 *                    LAUNCH BLOCKER: replace them with real, consented stories,
 *                    or set this back to false. No invented testimonials ship.
 * SHOW_AI_ASSISTANT  The AI property assistant stays hidden until it runs
 *                    behind a server proxy with rate limits (brief §10).
 *
 * These are compile-time constants, not env vars: flipping one is a code change
 * that goes through review, which is the point.
 */
export const SHOW_REVIEWS = true
export const SHOW_AI_ASSISTANT = false
