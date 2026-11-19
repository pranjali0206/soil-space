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

      /*
       * One-shot reveals and icon draws run off IntersectionObserver, not
       * ScrollTrigger. ScrollTrigger measures positions once; on this page the
       * height keeps changing after boot (fonts, hydration, unfolding cards),
       * and a stale trigger would leave a hidden element hidden for good. IO
       * always knows where the element really is.
       */
      const desktop = window.matchMedia('(min-width: 768px)').matches
      const tweens: gsap.core.Tween[] = []

      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      // Elements already on screen when we boot stay as they are — no flash.
      const onScreen = (el: HTMLElement) => el.getBoundingClientRect().top < window.innerHeight
      const pending = reveals.filter((el) => !onScreen(el))
      gsap.set(pending, { opacity: 0, y: (_: number, el: HTMLElement) => (desktop ? Number(el.dataset.revealY ?? 28) : 14) })
      reveals.filter(onScreen).forEach((el) => el.setAttribute('data-revealed', ''))

      const revealIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            const el = e.target as HTMLElement
            revealIO.unobserve(el)
            el.setAttribute('data-revealed', '')
            tweens.push(
              gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: desktop ? 0.8 : 0.6,
                ease: 'power3.out',
                delay: desktop ? Number(el.dataset.revealDelay ?? 0) : 0,
                clearProps: 'transform',
              })
            )
          }
        },
        { rootMargin: '0px 0px -12% 0px' }
      )
      pending.forEach((el) => revealIO.observe(el))

      // Self-drawing line icons and growing bars: [data-draw] gets .es-drawn once in view
      const drawIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            e.target.classList.add('es-drawn')
            drawIO.unobserve(e.target)
          }
        },
        { rootMargin: '0px 0px -10% 0px' }
      )
      // Icons inside a horizontal scroller are clipped sideways, so they may never
      // intersect on their own; the row ([data-draw-group]) draws them together.
      const groupIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            e.target.querySelectorAll('[data-draw]').forEach((d) => d.classList.add('es-drawn'))
            groupIO.unobserve(e.target)
          }
        },
        { rootMargin: '0px 0px -10% 0px' }
      )
      document.querySelectorAll('[data-draw-group]').forEach((g) => groupIO.observe(g))
      document.querySelectorAll('[data-draw]').forEach((el) => {
        if (!el.closest('[data-draw-group]')) drawIO.observe(el)
      })

      // Blocks mounted after boot (e.g. a newly selected Insights city) still draw.
      const watchNew = new MutationObserver((records) => {
        for (const r of records) {
          r.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return
            const found = [node, ...Array.from(node.querySelectorAll('[data-draw]'))].filter((el) => el.matches('[data-draw]'))
            found.forEach((el) => {
              if (!el.closest('[data-draw-group]')) drawIO.observe(el)
            })
          })
        }
      })
      watchNew.observe(document.body, { childList: true, subtree: true })

      const mm = gsap.matchMedia()
      // Slow parallax depth layers (hero media): desktop only, scrubbed.
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-parallax]').map((el) =>
          gsap.to(el, {
            yPercent: Number(el.dataset.parallax ?? 0.1) * 100,
            ease: 'none',
            scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: true },
          })
        )
        return () => layers.forEach((t) => t.scrollTrigger?.kill())
      })

      // Scroll-scrubbed scenes (race clock, tier stack, parallax) stay accurate
      // when the page height changes after boot.
      let refreshTimer = 0
      const scheduleRefresh = () => {
        window.clearTimeout(refreshTimer)
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
      }
      const heightRO = new ResizeObserver(scheduleRefresh)
      heightRO.observe(document.body)
      void document.fonts?.ready.then(scheduleRefresh)

      cleanup = () => {
        mm.revert()
        revealIO.disconnect()
        drawIO.disconnect()
        groupIO.disconnect()
        watchNew.disconnect()
        heightRO.disconnect()
        window.clearTimeout(refreshTimer)
        tweens.forEach((t) => t.kill())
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
