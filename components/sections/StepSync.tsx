'use client'

import { useEffect } from 'react'

/**
 * Drives "Sell the easy way" without re-rendering anything: it watches the step
 * blocks and flips `data-on` on the live step, its phone screen(s) and its dot,
 * and scales the leaf progress line. The server HTML already marks step 1 live,
 * so the section is complete without JavaScript.
 *
 *   ≥768px  steps scroll past a sticky phone; the step crossing mid-screen wins
 *   <768px  steps are a horizontal snap row; the card mostly in view wins
 */
export default function StepSync({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'))
    const scroller = root.querySelector<HTMLElement>('[data-step-scroller]')
    const fill = root.querySelector<HTMLElement>('[data-progress-fill]')
    const n = steps.length
    let current = -1

    const setActive = (i: number) => {
      if (i === current) return
      current = i
      root.querySelectorAll<HTMLElement>('[data-step],[data-screen],[data-dot]').forEach((el) => {
        const idx = Number(el.dataset.step ?? el.dataset.screen ?? el.dataset.dot)
        if (idx === i) el.setAttribute('data-on', '')
        else el.removeAttribute('data-on')
      })
      steps.forEach((el, idx) => {
        if (idx === i) el.setAttribute('aria-current', 'step')
        else el.removeAttribute('aria-current')
      })
      if (fill) fill.style.transform = `scaleY(${(i + 1) / n})`
    }

    const desktop = window.matchMedia('(min-width: 768px)')
    let io: IntersectionObserver | null = null

    const build = () => {
      io?.disconnect()
      io = desktop.matches
        ? new IntersectionObserver(
            (entries) => {
              for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
            },
            { rootMargin: '-48% 0px -48% 0px' }
          )
        : new IntersectionObserver(
            (entries) => {
              for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
            },
            { root: scroller, threshold: 0.6 }
          )
      steps.forEach((s) => io!.observe(s))
    }

    build()
    desktop.addEventListener('change', build)
    return () => {
      desktop.removeEventListener('change', build)
      io?.disconnect()
    }
  }, [rootId])

  return null
}
