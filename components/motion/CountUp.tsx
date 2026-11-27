'use client'

import { useEffect, useRef } from 'react'

const inr = (n: number) => n.toLocaleString('en-IN')

/**
 * Counts up to a REAL number once, when it scrolls into view (900ms, earth
 * ease ≈ easeOutCubic-ish). SSR renders the final value, which is what no-JS
 * and reduced-motion visitors keep; the effect only rewrites the text.
 * tabular-nums stops the width jittering while it counts.
 */
export default function CountUp({ value, prefix = '', suffix = '', className }: { value: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 900, 1)
          const eased = 1 - Math.pow(1 - p, 4)
          el.textContent = prefix + inr(Math.round(value * eased)) + suffix
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, prefix, suffix])
  return (
    <span ref={ref} className={className ?? 'tabular-nums'}>
      {prefix}
      {inr(value)}
      {suffix}
    </span>
  )
}
