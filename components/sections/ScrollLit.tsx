'use client'

import { useRef } from 'react'
import { useScrollScene } from '@/lib/gsap'

/**
 * Brief §7.16 — scroll-lit text. The server renders every word lit (soil);
 * this scene dims them and lights each one in turn as the paragraph scrolls
 * through. The dim colour is chosen for ≥3:1 on butter because the paragraph
 * is set as large text, so it stays readable even before it lights up.
 */
export default function ScrollLit({ targetId, dim, lit }: { targetId: string; dim: string; lit: string }) {
  const anchor = useRef<HTMLSpanElement>(null)

  useScrollScene(anchor, ({ ScrollTrigger }) => {
    const p = document.getElementById(targetId)
    if (!p) return
    const words = Array.from(p.querySelectorAll<HTMLElement>('[data-lit]'))
    const n = words.length
    let litCount = -1
    const apply = (progress: number) => {
      const next = Math.round(progress * n)
      if (next === litCount) return
      litCount = next
      words.forEach((w, i) => (w.style.color = i < next ? lit : dim))
    }
    const st = ScrollTrigger.create({
      trigger: p,
      start: 'top 85%',
      end: 'bottom 55%',
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    })
    apply(st.progress)
    return () => words.forEach((w) => (w.style.color = ''))
  })

  return <span ref={anchor} hidden />
}
