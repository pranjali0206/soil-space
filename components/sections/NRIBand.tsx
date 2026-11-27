import Image from 'next/image'
import { Clock, FileSignature, Percent, Video, type LucideIcon } from 'lucide-react'
import TextRollButton from '@/components/motion/TextRollButton'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import NriClock from './NriClock'
import { nriDesk } from '@/data/site'

const iconMap: Record<string, LucideIcon> = { FileSignature, Video, Percent, Clock }

/**
 * Brief §7.13 — NRI desk, "two clocks, one team".
 *   1. heading + promise + the one CTA
 *   2. two live-time photo cards: you abroad, our desk in India
 *   3. four photo service cards (rows on phones, a 4-up grid on desktop)
 * White, flat, brand palette only. The clock pair is the only client island.
 */
export default function NRIBand() {
  return (
    <section aria-labelledby="nri-title" className="bg-white py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div data-reveal>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{nriDesk.eyebrow}</p>
            <h2 id="nri-title" className="es-sparkle font-heading mt-4 text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]">
              {nriDesk.heading}
            </h2>
          </div>
          <div data-reveal data-reveal-delay="0.1" className="lg:pb-2">
            <p className="max-w-md text-base text-ink md:text-lg">{nriDesk.sub}</p>
            <div className="mt-6">
              {/* Secondary CTA (brief §6) */}
              <TextRollButton variant="outline-brown" href={nriDesk.cta.href} arrow>
                {nriDesk.cta.label}
              </TextRollButton>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          <NriClock />
        </div>

        <ul data-stagger className="mt-3 grid gap-3 sm:grid-cols-2 md:mt-4 md:gap-4 lg:grid-cols-4">
          {nriDesk.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Clock
            return (
              <li key={item.label} className="flex overflow-hidden rounded-[24px] border border-hairline bg-white sm:block">
                <div data-clip className="relative w-[112px] shrink-0 overflow-hidden bg-bg-warm sm:aspect-[4/3] sm:w-auto">
                  <Image src={item.photo} alt={item.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 112px" className="object-cover" />
                  <span className="absolute top-2 left-2 flex h-8 w-8 items-center justify-center rounded-lg bg-olive sm:top-3 sm:left-3 sm:h-10 sm:w-10 sm:rounded-xl">
                    <Icon className="h-4 w-4 text-white sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0 p-4 sm:p-5">
                  <p className="text-[11px] font-semibold text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="font-heading mt-0.5 text-[17px] leading-snug font-bold text-brown md:text-[19px]">{item.label}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted md:text-[14px]">{item.text}</p>
                  {'legalReview' in item && item.legalReview && <LegalReviewTag className="mt-2" />}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
