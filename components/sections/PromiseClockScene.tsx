'use client'

import { useEffect, useRef } from 'react'
import { useScrollScene } from '@/lib/gsap'

/* where each step switches on, as a fraction of the 24 hours */
const STEP_AT = [0.03, 0.5, 0.78, 0.985]

/**
 * Drives "The 24-hour promise". The section is server-rendered finished; this
 * rewinds it to hour 00 and replays it:
 *   every size: pinned and scrubbed by scroll — ~1.8 screens on desktop,
 *   ~1.5 on phones (the phone layout is built to fit one screen, so it can pin)
 * Reduced motion: useScrollScene never runs, so the finished state stays.
 */
export default function PromiseClockScene({ rootId }: { rootId: string }) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    ref.current = document.getElementById(rootId)
  }, [rootId])

  useScrollScene(ref, ({ gsap, el }) => {
    const words = el.querySelectorAll<HTMLElement>('[data-word]')
    const ticks = Array.from(el.querySelectorAll<SVGElement>('[data-tick]'))
    const steps = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'))
    const ring = el.querySelector<SVGElement>('[data-ring]')
    const hand = el.querySelector<SVGGElement>('[data-hand]')
    const count = el.querySelector<HTMLElement>('[data-count]')
    const giving = el.querySelector<HTMLElement>('[data-giving]')
    if (!ring || !hand || !count || !giving) return

    const state = { p: 0 }
    const render = () => {
      const h = state.p * 24
      count.textContent = String(Math.min(24, Math.floor(h + 1e-6))).padStart(2, '0')
      ticks.forEach((t, i) => (h > 0 && i <= h ? t.setAttribute('data-on', '') : t.removeAttribute('data-on')))
      steps.forEach((s, i) => (state.p >= STEP_AT[i] ? s.setAttribute('data-on', '') : s.removeAttribute('data-on')))
    }

    const build = (distance: string) => {
      // 0.55 keeps the dimmed headline at 3.5:1 on white (large-text AA)
      gsap.set(words, { opacity: 0.55 })
      const len = Number(ring.dataset.len)
      gsap.set(ring, { attr: { 'stroke-dashoffset': len } })
      gsap.set(hand, { rotation: 0, svgOrigin: '200 200' })
      gsap.set(giving, { opacity: 0, y: 14 })
      state.p = 0
      render()

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: `+=${distance}`, pin: true, scrub: 0.6, anticipatePin: 1 },
      })
      tl.to(words, { opacity: 1, duration: 0.08, stagger: 0.045 }, 0)
        .to(ring, { attr: { 'stroke-dashoffset': 0 }, duration: 1 }, 0)
        .to(hand, { rotation: 360, duration: 1 }, 0)
        .to(state, { p: 1, duration: 1, onUpdate: render }, 0)
        .to(giving, { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, 0.92)
      return tl
    }

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const tl = build('180%')
      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    })
    mm.add('(max-width: 1023.98px)', () => {
      const tl = build('150%')
      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    })

    return () => {
      mm.revert()
      // leave the finished state behind if the scene is torn down
      state.p = 1
      render()
    }
  })

  return null
}
