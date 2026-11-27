'use client'

import { useRef } from 'react'
import { useScrollScene } from '@/lib/gsap'
import { ribbonWords } from '@/data/promise'

const LEAF =
  'M14 25C14 25 5 18.5 5 11.5C5 6.5 9 3 14 3C14 3 12 8.5 14 14C16 8.5 14 3 14 3C19 3 23 6.5 23 11.5C23 18.5 14 25 14 25Z'

function Row({ reverse }: { reverse?: boolean }) {
  // two identical halves → a -50% loop is seamless
  const items = [...ribbonWords, ...ribbonWords]
  return (
    <div className="overflow-hidden">
      <div data-ribbon-track={reverse ? 'rev' : 'fwd'} className="flex w-max items-center will-change-transform">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 md:gap-10 md:pr-10">
            <span
              className={`font-heading text-[40px] leading-[1.1] font-bold whitespace-nowrap md:text-[84px] ${
                (i + (reverse ? 1 : 0)) % 2 ? 'es-outline-text' : 'text-brown'
              }`}
            >
              {w}
            </span>
            <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0 md:h-12 md:w-12">
              <path d={LEAF} className="fill-olive" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * A two-row text ribbon between sections: large type drifting in opposite
 * directions, solid and outlined words alternating. It speeds up and leans a
 * little with scroll velocity. Decorative (aria-hidden) — every phrase is said
 * elsewhere on the page. Static under reduced motion / without JS.
 */
export default function Ribbon() {
  const ref = useRef<HTMLElement | null>(null)

  useScrollScene(ref, ({ gsap, ScrollTrigger, el }) => {
    const tracks = Array.from(el.querySelectorAll<HTMLElement>('[data-ribbon-track]'))
    const loops = tracks.map((t) => {
      const rev = t.dataset.ribbonTrack === 'rev'
      gsap.set(t, { xPercent: rev ? -50 : 0 })
      return gsap.to(t, { xPercent: rev ? 0 : -50, duration: 46, ease: 'none', repeat: -1 })
    })

    // scroll velocity → a brief speed-up and lean, easing back to calm
    const lean = gsap.quickTo(tracks, 'skewX', { duration: 0.6, ease: 'power3.out' })
    let settle: gsap.core.Tween | null = null // one pending "calm down", restarted on each scroll
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity()
        const boost = 1 + Math.min(Math.abs(v) / 700, 4)
        loops.forEach((l) => gsap.to(l, { timeScale: boost * (v < 0 ? -1 : 1), duration: 0.3, overwrite: true }))
        lean(gsap.utils.clamp(-6, 6, v / -300))
        settle?.kill()
        settle = gsap.delayedCall(0.25, () => {
          loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.2, overwrite: true }))
          lean(0)
        })
      },
    })
    // pause while off screen
    const vis = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
    })

    return () => {
      settle?.kill()
      st.kill()
      vis.kill()
      loops.forEach((l) => l.kill())
    }
  })

  return (
    <section ref={ref} aria-hidden="true" className="relative overflow-hidden border-y border-hairline bg-white py-8 md:py-14">
      <div className="flex flex-col gap-2 md:gap-4">
        <Row />
        <Row reverse />
      </div>
    </section>
  )
}
