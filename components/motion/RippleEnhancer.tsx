'use client'

import { useEffect } from 'react'

/**
 * Ripple on buttons and clickable cards. One delegated pointerdown listener for
 * the whole page: any [data-ripple] element gets a soft circle that grows from
 * the press point and fades. It uses the element's own text colour
 * (currentColor) at low opacity, so it reads white on burgundy buttons and brown
 * on light cards — always on-palette. A generated overlay clips it to the
 * element's rounded shape, so badges that overhang a card are never clipped.
 * transform/opacity only; off under reduced motion.
 */
export default function RippleEnhancer() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const host = (e.target as Element | null)?.closest<HTMLElement>('[data-ripple]')
      if (!host) return

      const rect = host.getBoundingClientRect()
      let wrap = host.querySelector<HTMLElement>(':scope > .es-ripple-wrap')
      if (!wrap) {
        wrap = document.createElement('span')
        wrap.className = 'es-ripple-wrap'
        wrap.setAttribute('aria-hidden', 'true')
        host.appendChild(wrap)
      }

      // big enough to reach the farthest corner from any press point
      const size = Math.hypot(rect.width, rect.height) * 2
      const dot = document.createElement('span')
      dot.className = 'es-ripple'
      dot.style.width = `${size}px`
      dot.style.height = `${size}px`
      dot.style.left = `${e.clientX - rect.left - size / 2}px`
      dot.style.top = `${e.clientY - rect.top - size / 2}px`
      wrap.appendChild(dot)
      dot.addEventListener('animationend', () => dot.remove(), { once: true })
    }

    document.addEventListener('pointerdown', onDown, { passive: true })
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])

  return null
}
