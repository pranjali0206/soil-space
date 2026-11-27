'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'
import { ArrowLeftRight, Moon, Sun } from 'lucide-react'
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

/* minutes east of UTC for a zone, at a given minute */
const offsetOf = (zone: string, at: number) => {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' })
    .formatToParts(at * 60_000)
    .find((p) => p.type === 'timeZoneName')?.value
  const m = name?.match(/GMT([+-])(\d{2}):?(\d{2})?/)
  if (!m) return 0
  return (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0))
}

const gapLabel = (mins: number) => {
  if (mins === 0) return 'Same time as India'
  const a = Math.abs(mins)
  const h = Math.floor(a / 60)
  const m = a % 60
  const span = `${h ? `${h}h` : ''}${h && m ? ' ' : ''}${m ? `${m}m` : ''}`
  return mins > 0 ? `India is ${span} ahead` : `India is ${span} behind`
}

function TimeCard({
  photo,
  alt,
  label,
  time,
  sub,
  note,
  priority,
}: {
  photo: string
  alt: string
  label: string
  time: string
  sub: string
  note?: string
  priority?: boolean
}) {
  const hour = Number(time.slice(0, 2))
  const day = Number.isFinite(hour) && hour >= 6 && hour < 18
  return (
    <figure data-clip className="relative aspect-[3/4] overflow-hidden rounded-[24px] border border-hairline bg-bg-warm md:aspect-[4/3] lg:aspect-[16/11]">
      <Image src={photo} alt={alt} fill sizes="(min-width: 1320px) 640px, (min-width: 768px) 48vw, 50vw" className="object-cover" priority={priority} />
      <figcaption className="absolute inset-x-2 bottom-2 rounded-2xl bg-white px-3 py-2.5 md:inset-x-auto md:bottom-5 md:left-5 md:min-w-[240px] md:px-5 md:py-4">
        <span className="block text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase md:text-[12px]">{label}</span>
        <span className="mt-1 flex items-center gap-2">
          <span key={time} className="es-time-in font-heading text-[28px] leading-none font-bold text-brown tabular-nums md:text-[44px]">
            {time}
          </span>
          {time !== '--:--' &&
            (day ? (
              <Sun className="h-4 w-4 text-olive md:h-5 md:w-5" strokeWidth={2} role="img" aria-label="daytime" />
            ) : (
              <Moon className="h-4 w-4 text-brown md:h-5 md:w-5" strokeWidth={2} role="img" aria-label="night-time" />
            ))}
        </span>
        <span className="mt-1 block truncate text-[12px] text-ink-muted md:text-[14px]">{sub}</span>
        {note && <span className="mt-0.5 block text-[11px] font-semibold text-olive md:text-[13px]">{note}</span>}
      </figcaption>
    </figure>
  )
}

/**
 * "Two clocks, one team": the visitor's own time beside our desk's (IST), each
 * on a photo, joined by a "One team" badge. Live to the minute. The server
 * renders placeholders (snapshot 0), so there's no hydration mismatch.
 */
export default function NriClock() {
  const minute = useSyncExternalStore(subscribe, minuteNow, serverSnapshot)
  const { clock, pair } = nriDesk
  const local = minute ? Intl.DateTimeFormat().resolvedOptions().timeZone : ''
  const sameZone = local === clock.indiaZone || local === 'Asia/Calcutta'
  const gap = minute ? offsetOf(clock.indiaZone, minute) - offsetOf(local, minute) : null

  return (
    <div className="relative grid grid-cols-2 gap-2 md:gap-4" aria-live="off">
      <TimeCard
        photo={pair.you.photo}
        alt={pair.you.alt}
        label={clock.localLabel}
        time={minute ? fmt(sameZone ? clock.indiaZone : local, minute) : '--:--'}
        sub={minute ? cityOf(local) : '…'}
        note={gap === null ? undefined : gapLabel(gap)}
      />
      <TimeCard
        photo={pair.india.photo}
        alt={pair.india.alt}
        label={clock.indiaLabel}
        time={minute ? fmt(clock.indiaZone, minute) : '--:--'}
        sub="India Standard Time"
      />

      {/* the bridge between the two sides */}
      <span className="absolute top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-brown bg-white px-3 py-1.5 text-[12px] font-bold text-brown md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-1 md:rounded-[22px] md:px-4 md:py-3 md:text-[13px]">
        <ArrowLeftRight className="es-bridge h-4 w-4 text-olive md:h-5 md:w-5" strokeWidth={2} aria-hidden="true" />
        {pair.bridge}
      </span>
    </div>
  )
}
