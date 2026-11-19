'use client'

import { useEffect } from 'react'

/**
 * Brief §8 — magnetic primary CTAs, max 8px pull. One delegated listener for
 * the whole page: any [data-magnetic] element drifts toward the pointer while
 * it's within reach, via the CSS `translate` property (so it never fights the
 * element's own transform). Fine pointers with hover only; off under reduced
 * motion.
 */
export default function MagneticEnhancer({ max = 8 }: { max?: number }) {
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return
    let active: HTMLElement | null = null
    let raf = 0

    const release = (el: HTMLElement) => {
      el.style.translate = ''
    }

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-magnetic]')
      if (active && active !== el) release(active)
      active = el
      if (!el) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const reach = Math.max(r.width, r.height) / 2
        const pull = Math.min(1, Math.hypot(dx, dy) / reach)
        const len = Math.hypot(dx, dy) || 1
        el.style.translate = `${((dx / len) * max * pull).toFixed(1)}px ${((dy / len) * max * pull).toFixed(1)}px`
      })
    }
    const onLeave = () => {
      if (active) release(active)
      active = null
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [max])

  return null
}
