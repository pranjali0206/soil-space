'use client'

import { useRef } from 'react'
import { useScrollScene } from '@/lib/gsap'

/**
 * Desktop-only depth for the sticky tier stack: as each next card slides over,
 * the card underneath eases back a few percent. Scale only — no dimming, so
 * text contrast never drops. Mobile and reduced motion: plain stacked cards.
 */
export default function TierStack({ rootId }: { rootId: string }) {
  const anchor = useRef<HTMLSpanElement>(null)

  useScrollScene(anchor, ({ gsap }) => {
    const root = document.getElementById(rootId)
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-tier-card]'))
      cards.slice(0, -1).forEach((card, i) => {
        const next = cards[i + 1]
        gsap.to(card, {
          scale: 1 - (cards.length - 1 - i) * 0.04,
          ease: 'none',
          transformOrigin: '50% 0%',
          scrollTrigger: { trigger: next.parentElement, start: 'top bottom', end: 'top 30%', scrub: true },
        })
      })
    })
    return () => mm.revert()
  })

  return <span ref={anchor} hidden />
}
