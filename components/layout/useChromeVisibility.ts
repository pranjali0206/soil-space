'use client'

import { useEffect, useState } from 'react'

/**
 * Brief §7 "Always on screen": the floating help and the mobile sticky bar
 * appear once the hero has scrolled away, and the sticky bar steps aside while
 * the Final CTA is on screen. IntersectionObserver, not a scroll listener.
 */
export function useChromeVisibility() {
  const [pastHero, setPastHero] = useState(false)
  const [atFinal, setAtFinal] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    const final = document.getElementById('final-cta')
    const observers: IntersectionObserver[] = []

    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
      io.observe(hero)
      observers.push(io)
    } else {
      // Inner pages have no hero: show the chrome from the start
      queueMicrotask(() => setPastHero(true))
    }
    if (final) {
      const io = new IntersectionObserver(([e]) => setAtFinal(e.isIntersecting), { threshold: 0.15 })
      io.observe(final)
      observers.push(io)
    }
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return { pastHero, atFinal }
}
