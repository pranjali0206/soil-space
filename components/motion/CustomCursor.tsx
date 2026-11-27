'use client'

import { useEffect, useRef } from 'react'
import { useMediaQuery } from './useMediaQuery'

/**
 * Brief §8 — a small soil dot plus a trailing ring that shows "View" over
 * cards ([data-cursor="view"]) and "Drag" over swipe rows ([data-cursor="drag"]),
 * blending with `difference` over video ([data-cursor-blend]). One rAF loop
 * writes transforms; the mode is a data attribute and CSS does the rest.
 * Fine pointers only; never under reduced motion.
 */
export default function CustomCursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!enabled) return
    const d = dot.current
    const r = ring.current
    if (!d || !r) return
    document.documentElement.classList.add('es-cursor-active')

    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let raf = 0
    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      r.dataset.visible = ''
      d.dataset.visible = ''
    }
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null
      // form fields keep the normal text cursor: the dot and ring step aside
      const field = !!t?.closest?.('input, textarea, select, [contenteditable="true"]')
      const mode = field ? 'field' : t?.closest?.('[data-cursor]')?.getAttribute('data-cursor')
      const m = mode === 'view' || mode === 'drag' || mode === 'field' ? mode : ''
      r.dataset.mode = m
      d.dataset.mode = m
      if (label.current) label.current.textContent = m === 'view' ? 'View' : m === 'drag' ? 'Drag' : ''
      r.toggleAttribute('data-blend', !!t?.closest?.('[data-cursor-blend]'))
    }
    const onLeave = () => {
      delete r.dataset.visible
      delete d.dataset.visible
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('es-cursor-active')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={ring} aria-hidden="true" className="es-cursor-ring">
        <span ref={label} className="es-cursor-label" />
      </div>
      <div ref={dot} aria-hidden="true" className="es-cursor-dot" />
    </>
  )
}
