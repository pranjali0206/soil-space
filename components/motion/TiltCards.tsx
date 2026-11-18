'use client'

import { useEffect } from 'react'

/**
 * Brief §8 — 3D tilt on cards (max 6°) with a moving specular highlight.
 * One delegated listener per section: any [data-tilt] inside `rootId` tilts
 * toward the pointer by writing CSS variables; CSS does the rest. Runs only
 * for fine pointers with hover and when motion is allowed.
 */
export default function TiltCards({ rootId, max = 6 }: { rootId: string; max?: number }) {
  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return

    let active: HTMLElement | null = null
    let raf = 0

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>('[data-tilt]')
      if (active && active !== card) reset(active)
      active = card
      if (!card) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        card.style.setProperty('--ry', `${((x - 0.5) * 2 * max).toFixed(2)}deg`)
        card.style.setProperty('--rx', `${((0.5 - y) * 2 * max).toFixed(2)}deg`)
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
      })
    }
    const reset = (card: HTMLElement) => {
      card.style.setProperty('--rx', '0deg')
      card.style.setProperty('--ry', '0deg')
    }
    const onLeave = () => {
      if (active) reset(active)
      active = null
    }

    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [rootId, max])

  return null
}
