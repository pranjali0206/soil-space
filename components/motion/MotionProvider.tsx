'use client'

import { useEffect } from 'react'
import { loadGsap } from '@/lib/gsap'

/**
 * Brief §5 — Lenis + GSAP ScrollTrigger, loaded *after* the hero has appeared.
 *
 * Nothing here runs during hydration: the whole bundle is dynamically imported
 * on the first idle callback (or after 1.2s on browsers without one), so the
 * hero's own CSS entrance is never competing with it. The page is fully
 * readable and scrollable if this never loads at all.
 *
 * Sync contract from the brief: `lenis.on('scroll', ScrollTrigger.update)` with
 * the GSAP ticker driving Lenis — one clock, no double rAF loop.
 */
export default function MotionProvider() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let cleanup: (() => void) | undefined
    let cancelled = false

    const boot = async () => {
      // Same GSAP instances the section scenes use (lib/gsap.ts)
      const [{ gsap, ScrollTrigger }, lenisModule] = await Promise.all([loadGsap(), import('lenis')])
      if (cancelled) return

      const Lenis = lenisModule.default

      const lenis = new Lenis({ lerp: 0.1 })

      const onScroll = () => ScrollTrigger.update()
      lenis.on('scroll', onScroll)

      // GSAP's ticker drives Lenis — a single rAF loop for both.
      const raf = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // Generic opt-in reveal: any element with data-reveal rises once.
      // The class gate means elements only go transparent after GSAP is here.
      document.documentElement.classList.add('es-reveal-ready')

      // Self-drawing line icons: [data-draw] gets .es-drawn once in view (CSS draws the strokes)
      const drawn = gsap.utils.toArray<HTMLElement>('[data-draw]').map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => el.classList.add('es-drawn'),
        })
      )

      const mm = gsap.matchMedia()

      // Heavy choreography is desktop-only, per gsap.matchMedia() in the brief.
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        const triggers = reveals.map((el) =>
          gsap.fromTo(
            el,
            { opacity: 0, y: Number(el.dataset.revealY ?? 28) },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              delay: Number(el.dataset.revealDelay ?? 0),
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            }
          )
        )
        // Slow parallax depth layers (hero media): desktop only, scrubbed.
        const layers = gsap.utils.toArray<HTMLElement>('[data-parallax]').map((el) =>
          gsap.to(el, {
            yPercent: Number(el.dataset.parallax ?? 0.1) * 100,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') ?? el,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        )
        return () => [...triggers, ...layers].forEach((t) => t.scrollTrigger?.kill())
      })

      // Mobile keeps the same reveal, shorter travel and no pinning anywhere.
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        const triggers = reveals.map((el) =>
          gsap.fromTo(
            el,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            }
          )
        )
        return () => triggers.forEach((t) => t.scrollTrigger?.kill())
      })

      cleanup = () => {
        mm.revert()
        drawn.forEach((t) => t.kill())
        gsap.ticker.remove(raf)
        lenis.off('scroll', onScroll)
        lenis.destroy()
        ScrollTrigger.getAll().forEach((t) => t.kill())
        document.documentElement.classList.remove('es-reveal-ready')
      }
    }

    // Safari has no requestIdleCallback; fall back to a short timeout there.
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const handle = hasIdle
      ? window.requestIdleCallback(() => void boot(), { timeout: 2000 })
      : window.setTimeout(() => void boot(), 1200)

    return () => {
      cancelled = true
      if (hasIdle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
      cleanup?.()
    }
  }, [])

  return null
}
