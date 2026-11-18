'use client'

import { useRef, useState, useEffect } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import {
  UserSearch,
  ShieldCheck,
  Files,
  Landmark,
  Stamp,
  RefreshCw,
  Check,
  Clock3,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Reveal from '@/components/motion/Reveal'
import TextRollButton from '@/components/motion/TextRollButton'
import Magnetic from '@/components/motion/Magnetic'
import {
  RACE_END_DAY,
  comparisonIntro,
  earthColumnHeader,
  traditionalColumnHeader,
  earthRaceCards,
  earthTokenMilestone,
  earthDividerLabel,
  earthPayoutMilestone,
  freeTimeZone,
  traditionalRaceCards,
  traditionalPayoutMilestone,
  raceStatusLines,
  raceBadges,
  comparisonFooter,
  comparisonClosingLine,
  handledTitle,
  handledCards,
  feesCard,
  type RaceCard,
  type Milestone,
} from '@/data/comparison'

const EASE = [0.22, 1, 0.36, 1] as const

const handledIcons: Record<string, LucideIcon> = {
  UserSearch,
  ShieldCheck,
  Files,
  Landmark,
  Stamp,
  RefreshCw,
}

/* ---------- original sticker line SVGs ---------- */

function KeySticker({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="14" cy="14" r="7" className="stroke-soil-500" />
      <circle cx="14" cy="14" r="2.5" className="stroke-soil-500" />
      <path d="M19 19 L31 31 M27 27 L31 23 M23 23 L27 19" className="stroke-green-500" />
    </svg>
  )
}

function RupeeSticker({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 32"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="38" height="22" rx="4" className="stroke-soil-500" />
      <circle cx="22" cy="16" r="6.5" className="stroke-green-500" />
      <path
        d="M19.5 13h5M19.5 15.5h5M19.5 13c3 0 3 4 0 4l5 4"
        className="stroke-green-500"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function KeysOverlay({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="22" cy="18" r="9" className="stroke-soil-500" />
      <circle cx="22" cy="18" r="3" className="stroke-soil-500" />
      <path d="M28 25 L46 48 M41 43 L47 38 M35 36 L41 31" className="stroke-soil-500" />
      <circle cx="40" cy="14" r="7" className="stroke-soil-500" opacity="0.6" />
      <path d="M45 19 L56 33 M52 29 L57 25" className="stroke-soil-500" opacity="0.6" />
    </svg>
  )
}

const stickerMap: Record<string, typeof KeySticker> = {
  Key: KeySticker,
  Banknote: RupeeSticker,
}

/* ---------- race state derived from the day clock ---------- */

interface RaceState {
  earthRevealed: number
  tradRevealed: number
  tokenShown: boolean
  payoutShown: boolean
  tradPayoutShown: boolean
  statusIdx: number
  tradStep: string
}

const IDLE_STATE: RaceState = {
  earthRevealed: 0,
  tradRevealed: 0,
  tokenShown: false,
  payoutShown: false,
  tradPayoutShown: false,
  statusIdx: 0,
  tradStep: traditionalRaceCards[0].title,
}

const FINAL_STATE: RaceState = {
  earthRevealed: earthRaceCards.length,
  tradRevealed: traditionalRaceCards.length,
  tokenShown: true,
  payoutShown: true,
  tradPayoutShown: true,
  statusIdx: raceStatusLines.length - 1,
  tradStep: traditionalRaceCards[traditionalRaceCards.length - 1].title,
}

function computeRace(day: number): RaceState {
  const active =
    traditionalRaceCards.find((c) => day >= c.startDay && day < c.endDay) ??
    traditionalRaceCards[traditionalRaceCards.length - 1]

  return {
    earthRevealed: earthRaceCards.filter((c) => day >= c.startDay).length,
    tradRevealed: traditionalRaceCards.filter((c) => day >= c.startDay).length,
    tokenShown: day >= earthTokenMilestone.day,
    payoutShown: day >= earthPayoutMilestone.day,
    tradPayoutShown: day >= traditionalPayoutMilestone.day,
    statusIdx: Math.max(
      0,
      raceStatusLines.findIndex((s) => day < s.belowDay)
    ),
    tradStep: active.title,
  }
}

function sameRace(a: RaceState, b: RaceState) {
  return (
    a.earthRevealed === b.earthRevealed &&
    a.tradRevealed === b.tradRevealed &&
    a.tokenShown === b.tokenShown &&
    a.payoutShown === b.payoutShown &&
    a.tradPayoutShown === b.tradPayoutShown &&
    a.statusIdx === b.statusIdx &&
    a.tradStep === b.tradStep
  )
}

/* ---------- cards ---------- */

const PX_PER_DAY = 3.4
const MIN_TRAD_PX = 92

interface RaceCardViewProps {
  card: RaceCard
  revealed: boolean
  variant: 'earth' | 'traditional'
  /** absorbs leftover column height so both columns finish level */
  flexible?: boolean
}

function RaceCardView({ card, revealed, variant, flexible }: RaceCardViewProps) {
  const reduced = useReducedMotion()
  const isTrad = variant === 'traditional'
  const Sticker = card.sticker ? stickerMap[card.sticker] : undefined

  const show = reduced ? true : revealed

  return (
    <motion.div
      style={
        isTrad
          ? { minHeight: Math.max(MIN_TRAD_PX, (card.endDay - card.startDay) * PX_PER_DAY) }
          : undefined
      }
      // Inactive cards used to fade to opacity 0.5, which pulled their titles and
      // pills under 4.5:1. Text now stays at full contrast; the inactive state is
      // carried by the surface instead (white + hairline ring → tinted when live).
      className={cn(
        'relative flex flex-col overflow-visible rounded-2xl p-4 transition-colors duration-500 motion-reduce:transition-none',
        flexible && 'flex-1',
        show
          ? isTrad
            ? 'bg-soil-50'
            : 'bg-green-100'
          : 'bg-white ring-1 ring-inset ring-hairline'
      )}
    >
      {card.hatched && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-60"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent, transparent 7px, #E8DCCF 7px, #E8DCCF 9px)',
          }}
        />
      )}

      <p
        className={cn(
          'relative text-sm font-bold leading-snug',
          isTrad ? 'text-soil-700' : 'text-green-900'
        )}
      >
        {card.title}
      </p>

      {card.pill && (
        <span
          className={cn(
            'relative mt-2 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums',
            isTrad ? 'bg-white text-soil-700' : 'bg-white text-green-700'
          )}
        >
          {card.pill}
        </span>
      )}

      <motion.p
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }}
        transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
        className={cn(
          'relative mt-2.5 text-[14px] leading-[1.5]',
          // descriptions are hidden on the traditional column below 640px
          isTrad ? 'hidden text-soil-700/80 sm:block' : 'text-soil-700/80'
        )}
      >
        {card.description}
      </motion.p>

      {card.checklist && (
        <motion.ul
          animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }}
          transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.1, ease: EASE }}
          className="relative mt-3 flex flex-col gap-1.5"
        >
          {card.checklist.map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-[13px] leading-[1.45] text-green-900">
              <Check className="mt-[3px] h-3 w-3 shrink-0 text-green-700" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      )}

      {Sticker && <Sticker className="absolute -right-3 -top-3 h-9 w-9 rotate-12" />}
    </motion.div>
  )
}

function MilestoneCard({
  milestone,
  shown,
  overlap,
}: {
  milestone: Milestone
  shown: boolean
  overlap?: boolean
}) {
  const reduced = useReducedMotion()
  const show = reduced ? true : shown

  return (
    <motion.div
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
      className={cn(
        'relative z-10 rounded-2xl border border-soil-200 bg-white p-4 shadow-[0_8px_24px_rgba(59,38,24,0.1)]',
        overlap && '-mt-4'
      )}
    >
      <p className="text-sm font-bold leading-snug text-soil-900">{milestone.title}</p>
      <p className="mt-2 text-[14px] leading-[1.5] text-soil-700/80">{milestone.description}</p>
    </motion.div>
  )
}

/* ---------- the race ---------- */

function ComparisonRace() {
  const reduced = useReducedMotion()
  const raceRef = useRef<HTMLDivElement>(null)
  const dayRef = useRef<HTMLSpanElement>(null)

  const { scrollYProgress } = useScroll({
    target: raceRef,
    offset: ['start 80%', 'end 65%'],
  })
  const day = useTransform(scrollYProgress, [0, 1], [0, RACE_END_DAY])
  const freeFill = useTransform(day, [freeTimeZone.startDay, freeTimeZone.endDay], [0, 1])

  const [race, setRace] = useState<RaceState>(IDLE_STATE)

  useMotionValueEvent(day, 'change', (d) => {
    if (reduced) return
    if (dayRef.current) {
      dayRef.current.textContent = String(Math.min(RACE_END_DAY, Math.max(0, Math.round(d))))
    }
    setRace((prev) => {
      const next = computeRace(d)
      return sameRace(prev, next) ? prev : next
    })
  })

  useEffect(() => {
    if (reduced && dayRef.current) dayRef.current.textContent = String(RACE_END_DAY)
  }, [reduced])

  const r = reduced ? FINAL_STATE : race
  const statusText = raceStatusLines[r.statusIdx].text.replace('{step}', r.tradStep)

  return (
    <div ref={raceRef}>
      {/* race clock status bar */}
      <div
        className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-soil-200 bg-linen px-4 py-3"
        aria-live="polite"
      >
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold tracking-wide text-green-700 uppercase">
          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          Day <span ref={dayRef} className="tabular-nums">0</span>
        </span>
        <span aria-hidden="true" className="hidden h-4 w-px bg-soil-200 sm:block" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={statusText}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0.15 : 0.35, ease: EASE }}
            className="min-w-0 flex-1 text-[13px] leading-snug text-soil-700 sm:text-sm"
          >
            {statusText}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-6">
        {/* Earth Spaces column */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold text-green-700 sm:text-2xl">
              {earthColumnHeader}
            </h3>
            <AnimatePresence>
              {(reduced || r.payoutShown) && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="rounded-full bg-green-700 px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  {raceBadges.earth.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <RaceCardView card={earthRaceCards[0]} revealed={r.earthRevealed > 0} variant="earth" />

          <MilestoneCard milestone={earthTokenMilestone} shown={r.tokenShown} overlap />

          <p
            className="flex items-center gap-2 py-1 text-center text-[11px] font-medium text-muted"
            aria-label={earthDividerLabel}
          >
            <span aria-hidden="true" className="h-px flex-1 bg-soil-200" />
            <span className="shrink leading-tight">{earthDividerLabel}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-soil-200" />
          </p>

          <RaceCardView card={earthRaceCards[1]} revealed={r.earthRevealed > 1} variant="earth" />
          <RaceCardView card={earthRaceCards[2]} revealed={r.earthRevealed > 2} variant="earth" />

          <MilestoneCard milestone={earthPayoutMilestone} shown={r.payoutShown} />

          {/* free-time zone — grows from day 15 to the end of the clock */}
          <div className="relative flex min-h-[150px] flex-1 flex-col justify-center overflow-hidden rounded-2xl border-2 border-dashed border-green-500/40 bg-green-50/60 p-4 text-center">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 origin-bottom bg-green-100/70"
              style={reduced ? { scaleY: 1 } : { scaleY: freeFill }}
            />
            <p className="font-heading relative text-2xl font-bold text-green-700 sm:text-3xl">
              {freeTimeZone.big}
            </p>
            <p className="relative mt-2 text-[14px] leading-[1.5] text-soil-700/80">
              {freeTimeZone.small}
            </p>
          </div>
        </div>

        {/* Traditional column */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold text-muted sm:text-2xl">
              {traditionalColumnHeader}
            </h3>
            <AnimatePresence>
              {(reduced || r.tradPayoutShown) && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="rounded-full bg-soil-700 px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  {raceBadges.traditional.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {traditionalRaceCards.map((card, i) => (
            <RaceCardView
              key={card.id}
              card={card}
              revealed={r.tradRevealed > i}
              variant="traditional"
              flexible={i === traditionalRaceCards.length - 1}
            />
          ))}

          <MilestoneCard milestone={traditionalPayoutMilestone} shown={r.tradPayoutShown} />
        </div>
      </div>

      {/* footer under the columns */}
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <p className="max-w-md text-xs leading-relaxed text-muted">{comparisonFooter.left}</p>
        <p className="shrink-0 text-xs font-bold text-green-700">{comparisonFooter.right}</p>
      </div>
    </div>
  )
}

/* ---------- section ---------- */

export default function Comparison() {
  return (
    <section className="overflow-x-clip bg-white py-16 md:py-28" aria-labelledby="comparison-heading">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* LEFT — pitch */}
          <div>
            <Reveal>
              <p className="mb-3 max-w-[32ch] text-lg text-muted md:text-[22px]">
                {comparisonIntro.eyebrow}
              </p>
              <h2
                id="comparison-heading"
                className="font-heading max-w-[18ch] text-4xl font-bold leading-tight text-soil-900 sm:text-5xl lg:text-[64px]"
              >
                {comparisonIntro.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-4">
                {comparisonIntro.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="max-w-[56ch] text-base leading-relaxed text-muted md:text-lg"
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-7">
                <Magnetic>
                  <TextRollButton
                    variant="solid"
                    size="lg"
                    href={comparisonIntro.cta.href}
                    arrow
                  >
                    {comparisonIntro.cta.label}
                  </TextRollButton>
                </Magnetic>
              </div>
              <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {comparisonIntro.trustLine.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[13px] text-muted">
                    <Check className="h-3.5 w-3.5 shrink-0 text-green-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* polaroid */}
            <Reveal delay={0.15} className="mt-14">
              <figure className="relative max-w-xs -rotate-3 rounded-lg bg-white p-3 pb-10 shadow-[0_12px_32px_rgba(59,38,24,0.12)]">
                <div
                  className="flex h-56 items-center justify-center rounded-sm bg-gradient-to-br from-linen via-soil-50 to-soil-200"
                  role="img"
                  aria-label="Placeholder: family in their new home"
                >
                  <span className="px-4 text-center text-xs text-soil-500">
                    Image: family in new home
                  </span>
                </div>
                <figcaption className="font-heading mt-3 text-center text-lg italic text-soil-700">
                  {comparisonIntro.polaroidCaption}
                </figcaption>
                <KeysOverlay className="absolute -right-6 -top-5 h-14 w-14 rotate-12" />
              </figure>
            </Reveal>
          </div>

          {/* RIGHT — the race */}
          <ComparisonRace />
        </div>

        {/* WE HANDLE THE HARD PARTS */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <h3 className="font-heading text-2xl font-bold text-soil-900 md:text-3xl">
              {handledTitle}
            </h3>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {handledCards.map((card, i) => {
              const Icon = handledIcons[card.icon] ?? ShieldCheck
              return (
                <Reveal key={card.title} delay={i * 0.06}>
                  <div className="flex h-full flex-col items-start gap-3 rounded-[20px] border border-soil-200 bg-white p-4 shadow-[0_4px_20px_rgba(59,38,24,0.06)] transition-transform duration-200 hover:-translate-y-1">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                      <Icon className="h-5 w-5 text-green-700" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold leading-snug text-ink">{card.title}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* fees card */}
          <Reveal delay={0.1} className="mt-6">
            <div className="rounded-[20px] bg-soil-50 p-6 md:p-8">
              <div className="mb-4 flex items-center gap-3">
                <h4 className="font-heading text-xl font-bold text-soil-900">{feesCard.title}</h4>
                <span className="rounded-full bg-marigold/15 px-2.5 py-0.5 text-xs font-semibold text-soil-700">
                  Sample
                </span>
              </div>
              <dl className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {feesCard.lines.map((line) => (
                  <div
                    key={line.label}
                    className="flex items-baseline justify-between gap-4 border-b border-soil-200 pb-2"
                  >
                    <dt className="text-sm text-muted">{line.label}</dt>
                    <dd className="text-sm font-semibold tabular-nums text-ink">{line.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* closing line */}
        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <p className="font-heading mx-auto max-w-2xl text-center text-xl italic leading-snug text-soil-700 md:text-2xl">
            {comparisonClosingLine}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
