'use client'

import { useEffect } from 'react'
import { loadGsap } from '@/lib/gsap'
import { DUR, EASE, STAGGER } from '@/lib/motion'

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
      gsap.set(pending, { opacity: 0, y: (_: number, el: HTMLElement) => (desktop ? Number(el.dataset.revealY ?? 28) : 24) })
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
                duration: desktop ? DUR.reveal : DUR.revealMobile,
                ease: EASE,
                delay: desktop ? Number(el.dataset.revealDelay ?? 0) : 0,
                clearProps: 'transform',
              })
            )
          }
        },
        { rootMargin: '0px 0px -12% 0px' }
      )
      pending.forEach((el) => revealIO.observe(el))

      /*
       * Stagger groups: when a [data-stagger] element enters, its direct
       * children rise one after another (STAGGER.base apart). Groups already
       * on screen at boot are left as they are. Rows that scroll sideways are
       * revealed as a whole, so cards off to the side still arrive.
       */
      const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-stagger]').filter((g) => !onScreen(g))
      const staggerKids = (g: HTMLElement) => Array.from(g.children).filter((c): c is HTMLElement => c instanceof HTMLElement && !c.hasAttribute('data-reveal'))
      // transition:none while it runs, so a card's own CSS transform transition can't smear the tween
      staggerGroups.forEach((g) => gsap.set(staggerKids(g), { opacity: 0, y: desktop ? 24 : 18, transition: 'none' }))
      const staggerIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            staggerIO.unobserve(e.target)
            tweens.push(
              gsap.to(staggerKids(e.target as HTMLElement), {
                opacity: 1,
                y: 0,
                duration: desktop ? DUR.reveal : DUR.revealMobile,
                ease: EASE,
                stagger: STAGGER.base,
                clearProps: 'opacity,transform,transition',
              })
            )
          }
        },
        { rootMargin: '0px 0px -10% 0px' }
      )
      staggerGroups.forEach((g) => staggerIO.observe(g))

      /*
       * Section headings rise word by word out of a mask. Only plain-text <h2>s
       * are split (no child elements), the original text moves to aria-label,
       * and headings already on screen at boot are left exactly as they are.
       * [data-nosplit] opts out (e.g. a heading with its own scene).
       */
      // Text is only rewritten after every chunk has loaded and hydrated —
      // changing it earlier would be a hydration mismatch for lazy sections.
      if (document.readyState !== 'complete') {
        await new Promise((r) => window.addEventListener('load', r, { once: true }))
        if (cancelled) return
      }
      const splitHeads = gsap.utils
        .toArray<HTMLElement>('main h2:not(.sr-only):not([data-nosplit]), main [data-words]')
        .filter((h) => h.children.length === 0 && (h.textContent ?? '').trim().length > 0 && !onScreen(h))
      splitHeads.forEach((h) => {
        const text = h.textContent ?? ''
        h.setAttribute('aria-label', text.trim())
        h.textContent = ''
        for (const part of text.split(/(\s+)/)) {
          if (!part) continue
          if (/^\s+$/.test(part)) {
            h.append(document.createTextNode(' '))
            continue
          }
          const mask = document.createElement('span')
          mask.className = 'es-wmask'
          mask.setAttribute('aria-hidden', 'true')
          const word = document.createElement('span')
          word.className = 'es-w'
          word.textContent = part
          mask.append(word)
          h.append(mask)
        }
        gsap.set(h.querySelectorAll('.es-w'), { yPercent: 110 })
      })
      const headIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            headIO.unobserve(e.target)
            tweens.push(
              gsap.to(e.target.querySelectorAll('.es-w'), {
                yPercent: 0,
                duration: desktop ? DUR.revealLong : DUR.revealMobile,
                ease: EASE,
                stagger: STAGGER.tight,
                clearProps: 'transform',
              })
            )
          }
        },
        { rootMargin: '0px 0px -10% 0px' }
      )
      splitHeads.forEach((h) => headIO.observe(h))

      /*
       * Curtain reveals for photos: [data-clip] opens upward while its image
       * settles from a slight zoom. Cards inside a horizontal row are revealed
       * together when the row ([data-clip-group]) enters, since cards scrolled
       * off to the side never intersect on their own.
       */
      const clipFrom = { clipPath: 'inset(100% 0% 0% 0%)' }
      const clips = gsap.utils.toArray<HTMLElement>('[data-clip]').filter((el) => !onScreen(el))
      gsap.set(clips, clipFrom)
      gsap.set(clips.map((c) => c.querySelector('img')).filter(Boolean), { scale: 1.1 })
      const openClips = (els: HTMLElement[]) => {
        tweens.push(
          gsap.to(els, { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.revealLong, ease: EASE, stagger: STAGGER.loose, clearProps: 'clipPath' }),
          gsap.to(els.map((c) => c.querySelector('img')).filter(Boolean), { scale: 1, duration: DUR.revealLong, ease: EASE, stagger: STAGGER.loose, clearProps: 'transform' })
        )
      }
      const clipIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            clipIO.unobserve(e.target)
            const group = e.target as HTMLElement
            const els = group.matches('[data-clip-group]')
              ? Array.from(group.querySelectorAll<HTMLElement>('[data-clip]')).filter((c) => clips.includes(c))
              : [group]
            openClips(els)
          }
        },
        { rootMargin: '0px 0px -12% 0px' }
      )
      const groups = new Set<HTMLElement>()
      clips.forEach((c) => {
        const g = c.closest<HTMLElement>('[data-clip-group]')
        if (g) groups.add(g)
        else clipIO.observe(c)
      })
      groups.forEach((g) => clipIO.observe(g))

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
        staggerIO.disconnect()
        headIO.disconnect()
        clipIO.disconnect()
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
