'use client'

import { useEffect, useState } from 'react'
import { FileSignature, Video, Percent, Clock, type LucideIcon } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'
import { nriDesk } from '@/data/site'

const iconMap: Record<string, LucideIcon> = {
  FileSignature,
  Video,
  Percent,
  Clock,
}

function WorldClocks() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration gate: clocks render stable placeholders on the server and switch to real local times only after mount
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  if (!now) {
    // Avoid hydration mismatch — render stable placeholders until mounted
    return (
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3" aria-hidden="true">
        {nriDesk.clocks.map((c) => (
          <span key={c.label} className="text-sm text-white/50 tabular-nums">
            {c.label} --:--
          </span>
        ))}
      </div>
    )
  }

  return (
    <div
      className="flex flex-wrap justify-center gap-x-8 gap-y-3"
      aria-label="Current time at our desks"
    >
      {nriDesk.clocks.map((clock) => {
        const time = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: clock.timeZone,
        }).format(now)
        return (
          <span
            key={clock.label}
            className="inline-flex items-center gap-2 text-sm text-white/70 tabular-nums"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-marigold animate-pulse [animation-duration:2s] motion-reduce:animate-none"
            />
            <span className="font-semibold text-white/90">{clock.label}</span> {time}
          </span>
        )
      })}
    </div>
  )
}

export default function NRIBand() {
  return (
    <section className="bg-green-900 py-16 md:py-28" aria-labelledby="nri-title">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8 text-center">
        <WordReveal
          as="h2"
          id="nri-title"
          className="font-heading mx-auto mb-12 max-w-3xl text-[28px] font-bold leading-tight text-white md:mb-16 md:text-[44px]"
        >
          {nriDesk.heading}
        </WordReveal>

        <div className="mb-12 grid grid-cols-2 gap-6 md:mb-14 lg:grid-cols-4 lg:gap-8">
          {nriDesk.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Clock
            return (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="flex flex-col items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Icon className="h-6 w-6 text-marigold" aria-hidden="true" />
                  </span>
                  <p className="max-w-[180px] text-sm font-medium leading-snug text-white/85 md:text-base">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mb-10 flex justify-center">
            <TextRollButton variant="white" href={nriDesk.cta.href} arrow size="lg">
              {nriDesk.cta.label}
            </TextRollButton>
          </div>
          <WorldClocks />
        </Reveal>
      </div>
    </section>
  )
}
