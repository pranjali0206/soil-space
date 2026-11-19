'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useMediaQuery } from '@/components/motion/useMediaQuery'

/**
 * Brief §7.19 — "the page lifts to uncover the footer". From 768px the footer
 * is fixed underneath and the page carries a bottom margin of its height, so
 * the content scrolls up to reveal it. Below 768px, under reduced motion, or
 * before it's measured, it is an ordinary footer in the flow.
 */
export default function FooterReveal({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const allowed = useMediaQuery('(min-width: 768px) and (prefers-reduced-motion: no-preference)')

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fixed = allowed && height !== null

  return (
    <>
      <div className="relative z-10 bg-white" style={fixed ? { marginBottom: height } : undefined}>
        {children}
      </div>
      <div ref={wrap} className={fixed ? 'fixed inset-x-0 bottom-0 z-0' : 'relative'}>
        {footer}
      </div>
    </>
  )
}
