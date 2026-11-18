import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  FileCheck,
  FileSearch,
  Gauge,
  Gem,
  Home,
  Landmark,
  Receipt,
  ScrollText,
  Shield,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import ScrollRow from '@/components/ui/ScrollRow'
import TiltCards from '@/components/motion/TiltCards'
import { cardRows, exploreSection, type CardRow, type CardRowCard } from '@/data/site'

const ROOT_ID = 'explore'

const ICONS: Record<string, LucideIcon> = {
  ArrowLeftRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  FileCheck,
  FileSearch,
  Gauge,
  Gem,
  Home,
  Landmark,
  Receipt,
  ScrollText,
  Shield,
  ShieldCheck,
  Sparkles,
}

const TINT = { peach: 'bg-tint-peach', sage: 'bg-tint-sage', butter: 'bg-tint-butter' } as const

function ExploreCard({ card, tint }: { card: CardRowCard; tint: CardRow['tint'] }) {
  const Icon = ICONS[card.icon] ?? Home
  return (
    <Link
      href={card.href}
      data-cursor="view"
      data-tilt
      className={cn(
        'group relative block h-[232px] w-[248px] shrink-0 snap-start overflow-hidden rounded-[28px] p-6 shadow-card hover:shadow-lifted md:w-[264px]',
        TINT[tint]
      )}
    >
      <span className="es-specular" aria-hidden="true" />
      <h3 className="font-heading relative max-w-[170px] text-[21px] leading-snug font-bold text-soil">{card.title}</h3>
      {card.pill && (
        <span className="absolute top-5 right-5 rounded-full bg-marigold px-2.5 py-0.5 text-[11px] font-bold text-ink">
          {card.pill}
        </span>
      )}

      {/* Clay render once it exists; a large drawn line icon until then */}
      <div className="absolute right-4 bottom-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
        {card.image ? (
          <Image src={card.image} alt="" width={150} height={130} className="h-[130px] w-auto object-contain" />
        ) : (
          <span
            data-draw
            className="flex h-[104px] w-[104px] items-center justify-center rounded-[26px] bg-white/70"
            aria-hidden="true"
          >
            <Icon className="h-12 w-12 text-soil" strokeWidth={1.25} />
          </span>
        )}
      </div>

      <span className="absolute bottom-6 left-6 inline-flex items-center gap-1 text-sm font-semibold text-terracotta-text">
        Explore
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  )
}

/**
 * Brief §7.9 — Explore. Swipeable rows of sub-products with 3D tilt, image
 * zoom and the "View" cursor. Server component; the client parts are the
 * per-row scroller (arrows) and one delegated tilt listener.
 */
export default function CardRows() {
  return (
    <section id={ROOT_ID} aria-labelledby="explore-title" className="bg-white py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{exploreSection.eyebrow}</p>
          <h2 id="explore-title" className="font-heading mt-4 text-[32px] leading-[1.08] font-bold text-soil md:text-[52px]">
            {exploreSection.heading}
          </h2>
        </div>

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
          {cardRows.map((row) => (
            <div key={row.id} data-reveal>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <h3 className="font-heading text-[24px] font-bold text-soil md:text-[30px]">{row.title}</h3>
                {row.pill && (
                  <span className="rounded-full border border-leaf/30 bg-tint-sage px-2.5 py-0.5 text-xs font-semibold text-leaf-deep">
                    {row.pill}
                  </span>
                )}
              </div>
              <ScrollRow label={row.title}>
                {row.cards.map((card) => (
                  <ExploreCard key={card.title} card={card} tint={row.tint} />
                ))}
              </ScrollRow>
            </div>
          ))}
        </div>
      </div>
      <TiltCards rootId={ROOT_ID} />
    </section>
  )
}
