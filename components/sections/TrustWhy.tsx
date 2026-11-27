import { cn } from '@/lib/utils'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import AssuredBadge from './AssuredBadge'
import { whyColumns, whyStatement } from '@/data/trust'

/* Original line-art icons, 72×72: soil strokes plus one leaf accent each. */
interface IconPath {
  d: string
  accent?: boolean
}

const whyIconPaths: Record<string, IconPath[]> = {
  // clock + house
  Clock: [
    { d: 'M12 36 L36 16 L60 36' },
    { d: 'M18 32 V60 H54 V32' },
    { d: 'M31 60 V46 H41 V60' },
    { d: 'M52 10 a10 10 0 1 1 -0.01 0', accent: true },
    { d: 'M52 14 V20 L56 23', accent: true },
  ],
  // shield + document
  ShieldCheck: [
    { d: 'M20 10 H42 L50 18 V62 H20 Z' },
    { d: 'M42 10 V18 H50' },
    { d: 'M26 30 H42' },
    { d: 'M26 38 H38' },
    { d: 'M46 42 C50 44 56 44 60 42 V52 C60 58 53 62 53 62 C53 62 46 58 46 52 Z', accent: true },
    { d: 'M50 52 L52.5 55 L57 49', accent: true },
  ],
  // price tag + check
  LineChart: [
    { d: 'M38 12 H58 V32 L32 58 L12 38 Z' },
    { d: 'M50 16 a4 4 0 1 1 -0.01 0' },
    { d: 'M24 40 L30 46 L42 30', accent: true },
  ],
  // team / two people
  Users: [
    { d: 'M26 18 a8 8 0 1 1 -0.01 0' },
    { d: 'M12 56 C12 42 40 42 40 56' },
    { d: 'M46 20 a7 7 0 1 1 -0.01 0', accent: true },
    { d: 'M36 56 C38 46 60 46 60 56', accent: true },
  ],
  // lock + rupee
  Lock: [
    { d: 'M20 32 H52 V58 H20 Z' },
    { d: 'M26 32 V24 C26 14 46 14 46 24 V32' },
    { d: 'M31 40 H41', accent: true },
    { d: 'M31 44.5 H41', accent: true },
    { d: 'M33 40 C40 40 40 49 33 49 L40 55', accent: true },
  ],
  // discreet door + key
  Gem: [
    { d: 'M22 60 V12 H50 V60' },
    { d: 'M16 60 H56' },
    { d: 'M43 36 a2 2 0 1 1 -0.01 0' },
    { d: 'M56 42 a6 6 0 1 1 -0.01 0', accent: true },
    { d: 'M56 48 V62', accent: true },
    { d: 'M56 56 H61', accent: true },
  ],
}

/** Self-drawing (CSS, via data-draw + pathLength=1) once it scrolls into view */
function DrawnIcon({ icon, solid }: { icon: string; solid?: boolean }) {
  const paths = whyIconPaths[icon] ?? whyIconPaths.Clock
  return (
    <span data-draw className="es-draw-unit block">
      <svg viewBox="0 0 72 72" width={64} height={64} fill="none" aria-hidden="true">
        {paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            pathLength={1}
            stroke={solid ? '#FFFFFF' : p.accent ? '#5D6C20' : '#3B2417'}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </span>
  )
}

/**
 * Brief §7.7 — "Our promises". Your heading and intro, the six promises as
 * cards (escrow on a solid olive card), staggered rise, and the Earth Spaces Assured
 * badge. Server component; only the badge is a client island.
 */
export default function TrustWhy() {
  return (
    <section className="es-ivory-band py-[72px] md:py-32" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="relative z-20 mx-auto mb-10 max-w-2xl text-center md:mb-14" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{whyStatement.eyebrow}</p>
          <h2 id="why-title" className="es-sparkle es-sparkle-center font-heading mt-4 text-[32px] leading-[1.1] font-bold text-brown md:text-[52px]">
            {whyStatement.heading}
          </h2>
          <p className="mx-auto mt-5 text-base leading-relaxed text-ink-muted md:text-lg">{whyStatement.sub}</p>
          <div className="mt-7">
            <AssuredBadge />
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {whyColumns.map((col, i) => (
            <li
              key={col.title}
              data-reveal
              data-reveal-delay={String((i % 3) * 0.08)}
              className={cn(
                'flex flex-col rounded-[28px] border p-6 md:p-8',
                col.solid ? 'border-olive bg-olive' : 'border-hairline bg-white shadow-card'
              )}
            >
              <DrawnIcon icon={col.icon} solid={col.solid} />
              <h3 className={cn('font-heading mt-5 text-[22px] leading-snug font-bold', col.solid ? 'text-white' : 'text-brown')}>{col.title}</h3>
              <p className={cn('mt-2 text-[15px] leading-relaxed', col.solid ? 'text-ivory' : 'text-ink-muted')}>{col.description}</p>
              {col.legalReview && <LegalReviewTag className="mt-4 self-start" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
