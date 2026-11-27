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

const TONE = { burgundy: 'bg-burgundy', olive: 'bg-olive', brown: 'bg-brown' } as const

function ExploreCard({ card, tone }: { card: CardRowCard; tone: CardRow['tone'] }) {
  const Icon = ICONS[card.icon] ?? Home
  return (
    <Link
      href={card.href}
      data-cursor="view"
      data-tilt
      data-ripple
      className="group relative block h-[232px] w-[248px] shrink-0 snap-start overflow-hidden rounded-[28px] border border-hairline bg-bg-warm p-6 hover:-translate-y-1.5 hover:shadow-lifted active:scale-[0.97] md:w-[264px]"
    >
      <h3 className="font-heading relative max-w-[170px] text-[21px] leading-snug font-bold text-brown">{card.title}</h3>
      {card.pill && (
        <span className="absolute top-5 right-5 rounded-full bg-burgundy px-2.5 py-0.5 text-[11px] font-bold text-white">
          {card.pill}
        </span>
      )}

      {/* Clay cut-out render (Cars24-style, bottom-right); a drawn line icon until one exists */}
      <div className="absolute right-4 bottom-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
        {card.image ? (
          card.photo ? (
          <Image src={card.image} alt="" width={140} height={112} sizes="(min-width: 768px) 140px, 120px" className="h-[96px] w-[120px] rounded-2xl border border-hairline object-cover md:h-[112px] md:w-[140px]" />
        ) : (
          <Image src={card.image} alt="" width={132} height={136} sizes="(min-width: 768px) 132px, 120px" className="h-[124px] w-[120px] object-contain object-right-bottom md:h-[136px] md:w-[132px]" />
        )
        ) : (
          <span
            data-draw
            className={cn('flex h-[104px] w-[104px] items-center justify-center rounded-[26px]', TONE[tone])}
            aria-hidden="true"
          >
            <Icon className="h-12 w-12 text-white" strokeWidth={1.25} />
          </span>
        )}
      </div>

      <span className="absolute bottom-6 left-6 inline-flex items-center gap-1 text-sm font-semibold text-burgundy">
        Explore
        <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
      </span>
    </Link>
  )
}

/** Full-photo card (every row): the photo fills the card; title label top-left, pill top-right, olive arrow bottom-right. */
function PhotoCard({ card }: { card: CardRowCard }) {
  return (
    <Link
      href={card.href}
      data-cursor="view"
      data-tilt
      data-ripple
      data-clip
      className="group relative block aspect-[16/10] w-[300px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-hairline bg-bg-warm hover:-translate-y-1.5 hover:shadow-lifted active:scale-[0.97] md:w-[352px]"
    >
      <Image
        src={card.image as string}
        alt=""
        fill
        sizes="(min-width: 768px) 352px, 300px"
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      {/* solid label so the title stays legible over any part of the photo */}
      <h3 className="font-heading absolute top-3 left-3 max-w-[68%] rounded-xl bg-white px-3 py-1.5 text-[15px] leading-tight font-bold text-brown md:text-[16px]">
        {card.title}
      </h3>
      {card.pill && (
        <span className="absolute top-3 right-3 rounded-full bg-burgundy px-2.5 py-1 text-[11px] font-bold text-white">{card.pill}</span>
      )}
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-olive text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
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
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{exploreSection.eyebrow}</p>
          <h2 id="explore-title" className="es-sparkle font-heading mt-4 text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]">
            {exploreSection.heading}
          </h2>
        </div>

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
          {cardRows.map((row) => (
            <div key={row.id} data-clip-group>
              <div className="mb-4 flex flex-wrap items-center gap-3" data-reveal>
                <h3 className="font-heading text-[24px] font-bold text-brown md:text-[30px]">{row.title}</h3>
                {row.pill && (
                  <span className="rounded-full border border-olive bg-ivory px-2.5 py-0.5 text-xs font-semibold text-olive">
                    {row.pill}
                  </span>
                )}
              </div>
              <ScrollRow label={row.title} stagger>
                {row.cards.map((card) =>
                  row.layout === 'photo' && card.image ? (
                    <PhotoCard key={card.title} card={card} />
                  ) : (
                    <ExploreCard key={card.title} card={card} tone={row.tone} />
                  )
                )}
              </ScrollRow>
            </div>
          ))}
        </div>
      </div>
      <TiltCards rootId={ROOT_ID} max={5} />
    </section>
  )
}
