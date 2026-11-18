import { Clock, FileSignature, Percent, Video, type LucideIcon } from 'lucide-react'
import TextRollButton from '@/components/motion/TextRollButton'
import NriClock from './NriClock'
import { nriDesk } from '@/data/site'

const iconMap: Record<string, LucideIcon> = { FileSignature, Video, Percent, Clock }

/**
 * Brief §7.13 — NRI desk as a sage band (one of the three tinted bands; never
 * next to another tinted band). IST shown beside the visitor's local time.
 * Server component; the clock is the only client island.
 */
export default function NRIBand() {
  return (
    <section aria-labelledby="nri-title" className="bg-tint-sage py-[72px] md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{nriDesk.eyebrow}</p>
          <h2 id="nri-title" className="font-heading mt-4 text-[32px] leading-[1.08] font-bold text-soil md:text-[52px]">
            {nriDesk.heading}
          </h2>
          <p className="mt-4 max-w-lg text-base text-ink md:text-lg">{nriDesk.sub}</p>

          <ul className="mt-8 grid grid-cols-2 gap-3">
            {nriDesk.items.map((item) => {
              const Icon = iconMap[item.icon] ?? Clock
              return (
                <li key={item.label} className="flex items-center gap-3 rounded-2xl bg-white/70 p-4">
                  <span data-draw className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                    <Icon className="h-5 w-5 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-snug font-semibold text-ink">{item.label}</span>
                </li>
              )
            })}
          </ul>

          <div className="mt-8">
            {/* Secondary CTA (brief §6) */}
            <TextRollButton variant="outline-soil" href={nriDesk.cta.href} arrow>
              {nriDesk.cta.label}
            </TextRollButton>
          </div>
        </div>

        <div data-reveal data-reveal-delay="0.1">
          <NriClock />
        </div>
      </div>
    </section>
  )
}
