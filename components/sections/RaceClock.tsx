'use client'

import { useRef } from 'react'
import { useScrollScene } from '@/lib/gsap'
import { RACE_END_DAY, freeTimeZone, raceStatusLines, traditionalRaceCards } from '@/data/comparison'

/**
 * Scroll-scrubbed race clock for the comparison (brief §7.6), on GSAP
 * ScrollTrigger. It renders nothing visible itself: it finds the race markup
 * that the server already rendered in its finished state, and on scroll writes
 * the day number, the status line, `data-on` on cards / milestones / badges and
 * the free-time fill straight to the DOM. Zero React re-renders per frame.
 * Reduced motion: the scene never starts, so the finished race stays on screen.
 */
export default function RaceClock({ raceId }: { raceId: string }) {
  const anchor = useRef<HTMLSpanElement>(null)

  useScrollScene(anchor, ({ ScrollTrigger }) => {
    const race = document.getElementById(raceId)
    if (!race) return
    const dayEl = race.querySelector<HTMLElement>('[data-race-day]')
    const statusEl = race.querySelector<HTMLElement>('[data-race-status]')
    const freeEl = race.querySelector<HTMLElement>('[data-race-free]')
    const timed = Array.from(race.querySelectorAll<HTMLElement>('[data-at]'))
    let lastStatus = ''

    const apply = (day: number) => {
      if (dayEl) dayEl.textContent = String(Math.min(RACE_END_DAY, Math.max(0, Math.round(day))))

      for (const el of timed) {
        if (day >= Number(el.dataset.at)) el.setAttribute('data-on', '')
        else el.removeAttribute('data-on')
      }

      if (freeEl) {
        const span = freeTimeZone.endDay - freeTimeZone.startDay
        const f = Math.min(1, Math.max(0, (day - freeTimeZone.startDay) / span))
        freeEl.style.transform = `scaleY(${f})`
      }

      const idx = Math.max(0, raceStatusLines.findIndex((s) => day < s.belowDay))
      const step =
        traditionalRaceCards.find((c) => day >= c.startDay && day < c.endDay) ??
        traditionalRaceCards[traditionalRaceCards.length - 1]
      const text = raceStatusLines[idx].text.replace('{step}', step.title)
      if (statusEl && text !== lastStatus) {
        lastStatus = text
        statusEl.textContent = text
        // restart the small swap animation
        statusEl.classList.remove('es-fade-up')
        void statusEl.offsetWidth
        statusEl.classList.add('es-fade-up')
      }
    }

    const st = ScrollTrigger.create({
      trigger: race,
      start: 'top 80%',
      end: 'bottom 65%',
      onUpdate: (self) => apply(self.progress * RACE_END_DAY),
      onRefresh: (self) => apply(self.progress * RACE_END_DAY),
    })
    apply(st.progress * RACE_END_DAY)
  })

  return <span ref={anchor} hidden />
}
