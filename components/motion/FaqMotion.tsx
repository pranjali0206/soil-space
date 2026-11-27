'use client'

import { useEffect } from 'react'

/**
 * Smooth open/close for the native <details name> FAQ in browsers without
 * `interpolate-size` (Safari, Firefox). Chromium already animates it in CSS
 * (globals.css, .es-faq), so this does nothing there. The answer's height
 * eases with the site's earth curve (250–400ms) and fades in; a sibling that
 * the browser closes (one open at a time) collapses smoothly instead of
 * jumping. Off under reduced motion; keyboard and screen readers unchanged.
 */
export default function FaqMotion({ rootId }: { rootId: string }) {
  useEffect(() => {
    if (CSS.supports('interpolate-size', 'allow-keywords')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.getElementById(rootId)
    if (!root) return
    const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
    const running = new WeakMap<HTMLDetailsElement, Animation>()

    const run = (d: HTMLDetailsElement, from: number, to: number, done?: () => void) => {
      running.get(d)?.cancel()
      d.style.overflow = 'hidden'
      const a = d.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: 320, easing: EASE })
      running.set(d, a)
      a.onfinish = () => {
        d.style.overflow = ''
        running.delete(d)
        done?.()
      }
      a.oncancel = () => (d.style.overflow = '')
    }

    const onClick = (e: MouseEvent) => {
      const summary = (e.target as Element).closest('summary')
      const d = summary?.parentElement
      if (!summary || !(d instanceof HTMLDetailsElement) || !root.contains(d)) return
      e.preventDefault()
      const closed = summary.offsetHeight
      if (d.open) {
        run(d, d.offsetHeight, closed, () => (d.open = false))
        return
      }
      // the browser will close the open sibling instantly; capture it first and ease it shut
      const sibling = Array.from(root.querySelectorAll<HTMLDetailsElement>('details[open]')).find((o) => o !== d)
      const siblingFrom = sibling?.offsetHeight ?? 0
      d.open = true
      if (sibling) {
        sibling.open = false
        run(sibling, siblingFrom, sibling.querySelector('summary')?.offsetHeight ?? 0)
      }
      run(d, closed, d.offsetHeight)
      const answer = summary.nextElementSibling
      answer?.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE })
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [rootId])

  return null
}
