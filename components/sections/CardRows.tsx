'use client'

import { useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { cardRows, type CardRow, type CardRowCard } from '@/data/site'
import Reveal from '@/components/motion/Reveal'
import CalculatorsCard from '@/components/sections/CalculatorsCard'

function Pill({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-marigold px-2.5 py-0.5 text-xs font-semibold text-soil-900',
        className
      )}
    >
      {label}
    </span>
  )
}

/* Style A — product card: bold title top-left, cut-out render bottom-centre */
function CardA({ card }: { card: CardRowCard }) {
  return (
    <Link
      href={card.href}
      data-cursor="view"
      className="group relative block h-[240px] w-[260px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-green-50 p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)]"
    >
      {/* faint lighter diagonal */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-16 h-[340px] w-28 rotate-[22deg] bg-white/40"
      />
      <h3 className="relative max-w-[170px] text-[21px] font-bold leading-snug text-ink">
        {card.title}
      </h3>
      {card.pill && <Pill label={card.pill} className="absolute right-4 top-4" />}
      {/* placeholder cut-out render area — swaps for /public image later */}
      <div
        aria-hidden="true"
        className="absolute -bottom-2 left-1/2 flex h-[136px] w-[180px] -translate-x-1/2 items-end justify-center rounded-t-2xl bg-gradient-to-b from-green-100 to-soil-200 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <span className="pb-3 text-[10px] uppercase tracking-wider text-muted">render</span>
      </div>
    </Link>
  )
}

/* Style B — people card: cut-out overflows the top, label below */
function CardB({ card }: { card: CardRowCard }) {
  return (
    <Link
      href={card.href}
      data-cursor="view"
      className="group block w-[240px] shrink-0 snap-start pt-10 text-center"
    >
      <div className="relative h-[220px] rounded-[20px] bg-soil-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)]">
        {/* placeholder person cut-out overflowing the top edge */}
        <div
          aria-hidden="true"
          className="absolute -top-10 left-1/2 flex h-[200px] w-[140px] -translate-x-1/2 items-end justify-center rounded-t-full bg-gradient-to-b from-soil-200 to-green-100"
        >
          <span className="pb-3 text-[10px] uppercase tracking-wider text-muted">photo</span>
        </div>
        {card.pill && <Pill label={card.pill} className="absolute right-3 top-3" />}
      </div>
      <p className="mt-4 text-[19px] font-semibold text-ink transition-colors group-hover:text-green-700">
        {card.title}
      </p>
    </Link>
  )
}

/* Style C — service card: title inside top-left, object bottom-right */
function CardC({ card }: { card: CardRowCard }) {
  return (
    <Link
      href={card.href}
      data-cursor="view"
      className="group relative block h-[200px] w-[260px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-green-50 p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)]"
    >
      <h3 className="relative max-w-[160px] text-[20px] font-bold leading-snug text-ink">
        {card.title}
      </h3>
      {card.pill && <Pill label={card.pill} className="absolute right-4 top-4" />}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 flex h-[104px] w-[128px] items-end justify-center rounded-tl-[24px] bg-gradient-to-br from-green-100 to-soil-200 transition-transform duration-300 group-hover:scale-[1.04]"
      >
        <span className="pb-2 text-[10px] uppercase tracking-wider text-muted">render</span>
      </div>
    </Link>
  )
}

const cardComponents = { A: CardA, B: CardB, C: CardC } as const

function Row({ row }: { row: CardRow }) {
  const scroller = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const updateArrows = useCallback(() => {
    const el = scroller.current
    if (!el) return
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }, [])

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-row-card]')
    const step = card ? card.offsetWidth + 20 : 280
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }, [])

  const Card = cardComponents[row.style]

  return (
    <Reveal className="relative" amount={0.15}>
      <div className="mb-5 flex items-center gap-3">
        <h2 className="text-[26px] font-bold text-ink md:text-[32px]">{row.title}</h2>
        {row.pill && <Pill label={row.pill} />}
      </div>

      <div className="relative">
        <div
          ref={scroller}
          onScroll={updateArrows}
          role="region"
          aria-label={row.title}
          data-cursor="drag"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {row.cards.map((card) => (
            <div key={card.title} data-row-card="">
              <Card card={card} />
            </div>
          ))}
        </div>

        {canLeft && (
          <button
            type="button"
            aria-label={`Scroll ${row.title} left`}
            onClick={() => scrollByCard(-1)}
            className="absolute -left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_20px_rgba(59,38,24,0.14)] transition-transform hover:scale-105 active:scale-95 md:flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        {canRight && (
          <button
            type="button"
            aria-label={`Scroll ${row.title} right`}
            onClick={() => scrollByCard(1)}
            className="absolute -right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_20px_rgba(59,38,24,0.14)] transition-transform hover:scale-105 active:scale-95 md:flex"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </Reveal>
  )
}

/** §5.8 — "Everything in one place" card rows + calculators */
export default function CardRows() {
  return (
    <section className="bg-linen py-16 md:py-28" id="everything">
      <div className="mx-auto max-w-[1240px] space-y-14 px-4 md:space-y-16 md:px-8">
        {cardRows.map((row) => (
          <Row key={row.id} row={row} />
        ))}
        <CalculatorsCard />
      </div>
    </section>
  )
}
