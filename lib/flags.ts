/**
 * Brief §7 — feature flags, both default false.
 *
 * SHOW_REVIEWS       Customer stories stay built but hidden until real,
 *                    consented reviews exist. No invented testimonials ship.
 * SHOW_AI_ASSISTANT  The AI property assistant stays hidden until it runs
 *                    behind a server proxy with rate limits (brief §10).
 *
 * These are compile-time constants, not env vars: flipping one is a code change
 * that goes through review, which is the point.
 */
export const SHOW_REVIEWS = false
export const SHOW_AI_ASSISTANT = false
