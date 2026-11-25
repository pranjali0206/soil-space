'use client'

import { useSyncExternalStore } from 'react'
import { nriDesk } from '@/data/site'

/* A minute-resolution clock store: the snapshot only changes once a minute. */
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000)
  return () => window.clearInterval(id)
}
const minuteNow = () => Math.floor(Date.now() / 60_000)
const serverSnapshot = () => 0

const fmt = (zone: string, at: number) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: zone }).format(at * 60_000)

const cityOf = (zone: string) => zone.split('/').pop()?.replace(/_/g, ' ') ?? zone

/**
 * Brief §7.13 — IST next to the visitor's own local time. The server renders
 * placeholders (snapshot 0), so there's no hydration mismatch.
 */
export default function NriClock() {
  const minute = useSyncExternalStore(subscribe, minuteNow, serverSnapshot)
  const local = minute ? Intl.DateTimeFormat().resolvedOptions().timeZone : ''
  const sameZone = local === nriDesk.clock.indiaZone || local === 'Asia/Calcutta'

  const cell = (label: string, sub: string, time: string) => (
    <div className="rounded-2xl bg-white px-5 py-4">
      <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{label}</p>
      <p className="font-heading mt-1 text-[32px] leading-none font-bold text-brown tabular-nums">{time}</p>
      <p className="mt-1 text-[13px] text-ink-muted">{sub}</p>
    </div>
  )

  return (
    <div className="grid gap-3 sm:grid-cols-2" aria-live="off">
      {cell(nriDesk.clock.indiaLabel, 'IST', minute ? fmt(nriDesk.clock.indiaZone, minute) : '--:--')}
      {sameZone
        ? cell(nriDesk.clock.localLabel, 'Same as India', minute ? fmt(nriDesk.clock.indiaZone, minute) : '--:--')
        : cell(nriDesk.clock.localLabel, minute ? cityOf(local) : '…', minute ? fmt(local, minute) : '--:--')}
    </div>
  )
}
