'use client'

import { useEffect, type RefObject } from 'react'
import { EASE_BEZIER } from './motion'

type Gsap = typeof import('gsap').gsap
type ST = typeof import('gsap/ScrollTrigger').ScrollTrigger

let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | null = null

/**
 * GSAP + ScrollTrigger, loaded once and shared with MotionProvider (the same
 * module instances, so Lenis's `ScrollTrigger.update` sync covers every scene).
 * Dynamic import keeps both out of the initial bundle.
 */
export function loadGsap() {
  if (!loading) {
    loading = Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/CustomEase')]).then(([g, s, c]) => {
      g.gsap.registerPlugin(s.ScrollTrigger, c.CustomEase)
      // the site's one ease (lib/motion.ts), usable as ease: 'earth'
      c.CustomEase.create('earth', `M0,0 C${EASE_BEZIER.join(',')} 1,1`)
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
    })
  }
  return loading
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Attach a GSAP scene to a server-rendered section.
 *
 * The section's HTML is always rendered in its *final* state, which is also
 * what no-JS and reduced-motion visitors see. The scene only runs when motion
 * is allowed; it may set an earlier state and animate back to the final one.
 * Everything created inside `setup` is reverted on unmount via gsap.context.
 */
export function useScrollScene(
  scope: RefObject<HTMLElement | null>,
  setup: (tools: { gsap: Gsap; ScrollTrigger: ST; el: HTMLElement }) => void | (() => void)
) {
  useEffect(() => {
    const el = scope.current
    if (!el || prefersReducedMotion()) return
    let cancelled = false
    let revert: (() => void) | undefined

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return
      let extra: void | (() => void)
      const ctx = gsap.context(() => {
        extra = setup({ gsap, ScrollTrigger, el })
      }, el)
      revert = () => {
        if (typeof extra === 'function') extra()
        ctx.revert()
      }
    })

    return () => {
      cancelled = true
      revert?.()
    }
    // setup is intentionally captured once: scenes are static per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope])
}
