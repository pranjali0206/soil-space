import { Check, Clock3, Files, Landmark, RefreshCw, ShieldCheck, Stamp, UserSearch, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag from '@/components/ui/SampleTag'
import RaceClock from './RaceClock'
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
  handledSub,
  handledCards,
  feesCard,
  type RaceCard,
  type Milestone,
} from '@/data/comparison'

const RACE_ID = 'comparison-race'
const handledIcons: Record<string, LucideIcon> = { UserSearch, ShieldCheck, Files, Landmark, Stamp, RefreshCw }

/* ---------- original sticker line art ---------- */

function KeySticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="14" r="7" className="stroke-soil" />
      <circle cx="14" cy="14" r="2.5" className="stroke-soil" />
      <path d="M19 19 L31 31 M27 27 L31 23 M23 23 L27 19" className="stroke-leaf" />
    </svg>
  )
}

function RupeeSticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 32" className={className} aria-hidden="true" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="38" height="22" rx="4" className="stroke-soil" />
      <circle cx="22" cy="16" r="6.5" className="stroke-leaf" />
      <path d="M19.5 13h5M19.5 15.5h5M19.5 13c3 0 3 4 0 4l5 4" className="stroke-leaf" strokeWidth="1.6" />
    </svg>
  )
}

function KeysOverlay({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="18" r="9" className="stroke-soil" />
      <circle cx="22" cy="18" r="3" className="stroke-soil" />
      <path d="M28 25 L46 48 M41 43 L47 38 M35 36 L41 31" className="stroke-soil" />
      <circle cx="40" cy="14" r="7" className="stroke-soil" opacity="0.6" />
      <path d="M45 19 L56 33 M52 29 L57 25" className="stroke-soil" opacity="0.6" />
    </svg>
  )
}

const stickerMap: Record<string, typeof KeySticker> = { Key: KeySticker, Banknote: RupeeSticker }

/* ---------- race pieces ----------
   Every timed element carries data-at="<day>" and is rendered "on" (finished).
   RaceClock rewinds and replays them on scroll. */

const PX_PER_DAY = 3.4
const MIN_TRAD_PX = 92
const reveal =
  'transition-[opacity,translate] duration-500 opacity-0 translate-y-1.5 group-data-[on]:opacity-100 group-data-[on]:translate-y-0 motion-reduce:transition-none'

function RaceCardView({ card, variant, flexible }: { card: RaceCard; variant: 'earth' | 'traditional'; flexible?: boolean }) {
  const isTrad = variant === 'traditional'
  const Sticker = card.sticker ? stickerMap[card.sticker] : undefined

  return (
    <div
      data-at={card.startDay}
      data-on=""
      style={isTrad ? { minHeight: Math.max(MIN_TRAD_PX, (card.endDay - card.startDay) * PX_PER_DAY) } : undefined}
      // Text stays full-contrast whatever the state; the live state is carried by the surface.
      className={cn(
        'group relative flex flex-col overflow-visible rounded-2xl bg-white p-4 ring-1 ring-hairline ring-inset transition-colors duration-500 motion-reduce:transition-none',
        flexible && 'flex-1',
        isTrad ? 'data-[on]:bg-bg-warm' : 'data-[on]:bg-tint-sage data-[on]:ring-transparent'
      )}
    >
      {card.hatched && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent, transparent 7px, rgba(91,58,41,0.07) 7px, rgba(91,58,41,0.07) 9px)',
          }}
        />
      )}
      <p className="relative text-sm leading-snug font-bold text-soil">{card.title}</p>
      {card.pill && (
        <span
          className={cn(
            'relative mt-2 inline-flex w-fit items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold tabular-nums',
            isTrad ? 'text-soil' : 'text-leaf-deep'
          )}
        >
          {card.pill}
        </span>
      )}
      <p className={cn('relative mt-2.5 text-[14px] leading-[1.5] text-ink-muted', reveal, isTrad && 'hidden sm:block')}>
        {card.description}
      </p>
      {card.checklist && (
        <ul className={cn('relative mt-3 flex flex-col gap-1.5 delay-100', reveal)}>
          {card.checklist.map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-[13px] leading-[1.45] text-soil">
              <Check className="mt-[3px] h-3 w-3 shrink-0 text-leaf-deep" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {Sticker && <Sticker className="absolute -top-3 -right-3 h-9 w-9 rotate-12" />}
    </div>
  )
}

function MilestoneCard({ milestone, overlap }: { milestone: Milestone; overlap?: boolean }) {
  return (
    <div
      data-at={milestone.day}
      data-on=""
      className={cn(
        'relative z-10 rounded-2xl border border-hairline bg-white p-4 shadow-card transition-[opacity,translate] duration-500 motion-reduce:transition-none',
        'translate-y-2.5 opacity-0 data-[on]:translate-y-0 data-[on]:opacity-100',
        overlap && '-mt-4'
      )}
    >
      <p className="text-sm leading-snug font-bold text-soil">{milestone.title}</p>
      <p className="mt-2 text-[14px] leading-[1.5] text-ink-muted">{milestone.description}</p>
    </div>
  )
}

function Badge({ at, label, tone }: { at: number; label: string; tone: 'earth' | 'trad' }) {
  return (
    <span
      data-at={at}
      data-on=""
      className={cn(
        'rounded-full px-2.5 py-1 text-[11px] font-bold text-white transition-[opacity,scale] duration-300 motion-reduce:transition-none',
        'scale-75 opacity-0 data-[on]:scale-100 data-[on]:opacity-100',
        tone === 'earth' ? 'bg-leaf-deep' : 'bg-soil'
      )}
    >
      {label}
    </span>
  )
}

function ComparisonRace() {
  const finalStatus = raceStatusLines[raceStatusLines.length - 1].text

  return (
    <div id={RACE_ID}>
      {/* Race clock status bar */}
      <div
        className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-hairline bg-bg-warm px-4 py-3"
        aria-live="polite"
      >
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold tracking-wide text-leaf-deep uppercase">
          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          Day{' '}
          <span data-race-day className="tabular-nums">
            {RACE_END_DAY}
          </span>
        </span>
        <span aria-hidden="true" className="hidden h-4 w-px bg-hairline sm:block" />
        <p data-race-status className="min-w-0 flex-1 text-[13px] leading-snug text-soil sm:text-sm">
          {finalStatus}
        </p>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-6">
        {/* Earth Spaces */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold text-leaf-deep sm:text-2xl">{earthColumnHeader}</h3>
            <Badge at={raceBadges.earth.atDay} label={raceBadges.earth.label} tone="earth" />
          </div>

          <RaceCardView card={earthRaceCards[0]} variant="earth" />
          <MilestoneCard milestone={earthTokenMilestone} overlap />

          <p className="flex items-center gap-2 py-1 text-center text-[11px] font-medium text-ink-muted">
            <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
            <span className="shrink leading-tight">{earthDividerLabel}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
          </p>

          <RaceCardView card={earthRaceCards[1]} variant="earth" />
          <RaceCardView card={earthRaceCards[2]} variant="earth" />
          <MilestoneCard milestone={earthPayoutMilestone} />

          {/* Free time — grows from day 15 to the end of the clock */}
          <div className="relative flex min-h-[150px] flex-1 flex-col justify-center overflow-hidden rounded-2xl border-2 border-dashed border-leaf/40 bg-tint-sage/40 p-4 text-center">
            <div
              data-race-free
              aria-hidden="true"
              className="absolute inset-0 origin-bottom bg-tint-sage"
              style={{ transform: 'scaleY(1)' }}
            />
            <p className="font-heading relative text-2xl font-bold text-leaf-deep sm:text-3xl">{freeTimeZone.big}</p>
            <p className="relative mt-2 text-[14px] leading-[1.5] text-ink-muted">{freeTimeZone.small}</p>
          </div>
        </div>

        {/* Traditional */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold text-ink-muted sm:text-2xl">{traditionalColumnHeader}</h3>
            <Badge at={raceBadges.traditional.atDay} label={raceBadges.traditional.label} tone="trad" />
          </div>
          {traditionalRaceCards.map((card, i) => (
            <RaceCardView key={card.id} card={card} variant="traditional" flexible={i === traditionalRaceCards.length - 1} />
          ))}
          <MilestoneCard milestone={traditionalPayoutMilestone} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <p className="max-w-md text-xs leading-relaxed text-ink-muted">{comparisonFooter.left}</p>
        <p className="shrink-0 text-xs font-bold text-leaf-deep">{comparisonFooter.right}</p>
      </div>
    </div>
  )
}

/**
 * Brief §7.6 — Earth Spaces vs traditional, then "We handle the hard parts".
 * Server component; the only client code is the RaceClock enhancer.
 * The copy is yours, unchanged.
 */
export default function Comparison() {
  return (
    <section className="overflow-x-clip bg-white py-[72px] md:py-32" aria-labelledby="comparison-heading">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <div data-reveal>
              <p className="mb-3 max-w-[32ch] text-lg text-ink-muted md:text-[22px]">{comparisonIntro.eyebrow}</p>
              <h2
                id="comparison-heading"
                className="font-heading max-w-[18ch] text-4xl leading-tight font-bold text-soil sm:text-5xl lg:text-[64px] lg:leading-[1.04]"
              >
                {comparisonIntro.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-4">
                {comparisonIntro.paragraphs.map((para) => (
                  <p key={para} className="max-w-[56ch] text-base leading-relaxed text-ink-muted md:text-lg">
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-7">
                {/* Secondary: primary CTAs are kept for the four decision points (brief §6) */}
                <TextRollButton variant="outline-soil" href={comparisonIntro.cta.href} arrow>
                  {comparisonIntro.cta.label}
                </TextRollButton>
              </div>
              <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {comparisonIntro.trustLine.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[13px] text-ink-muted">
                    <Check className="h-3.5 w-3.5 shrink-0 text-leaf-deep" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <figure
              data-reveal
              data-reveal-delay="0.15"
              className="relative mt-14 max-w-xs -rotate-3 rounded-lg bg-white p-3 pb-10 shadow-lifted"
            >
              <div
                className="flex h-56 items-center justify-center rounded-sm bg-gradient-to-br from-bg-warm via-tint-peach to-tint-butter"
                role="img"
                aria-label="Placeholder: family in their new home"
              >
                <SampleTag label="Photo to come" />
              </div>
              <figcaption className="font-heading mt-3 text-center text-lg text-soil italic">
                {comparisonIntro.polaroidCaption}
              </figcaption>
              <KeysOverlay className="absolute -top-5 -right-6 h-14 w-14 rotate-12" />
            </figure>
          </div>

          <ComparisonRace />
        </div>

        {/* WE HANDLE THE HARD PARTS — bento */}
        <div className="mt-20 md:mt-28">
          <div data-reveal className="max-w-2xl">
            <h3 className="font-heading text-[28px] leading-tight font-bold text-soil md:text-4xl">{handledTitle}</h3>
            <p className="mt-3 text-base text-ink-muted md:text-lg">{handledSub}</p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {handledCards.map((card, i) => {
              const Icon = handledIcons[card.icon] ?? ShieldCheck
              return (
                <li
                  key={card.title}
                  data-reveal
                  data-reveal-delay={String(i * 0.07)}
                  className={cn(
                    'flex flex-col gap-3 rounded-[24px] border border-hairline p-5 shadow-card md:p-6',
                    card.wide ? 'col-span-2 bg-bg-warm md:flex-row md:items-start md:gap-5' : 'bg-white'
                  )}
                >
                  <span
                    data-draw
                    className={cn(
                      'flex shrink-0 items-center justify-center rounded-2xl bg-tint-sage',
                      card.wide ? 'h-14 w-14' : 'h-11 w-11'
                    )}
                  >
                    <Icon
                      className={card.wide ? 'h-7 w-7 text-leaf-deep' : 'h-5 w-5 text-leaf-deep'}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className={card.wide ? 'font-heading text-xl font-bold text-soil' : 'text-[15px] font-semibold text-ink'}>
                      {card.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{card.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* Open fee card */}
          <div data-reveal className="mt-4 rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="font-heading text-xl font-bold text-soil md:text-2xl">{feesCard.title}</h4>
              <SampleTag />
            </div>
            <p className="mt-1 text-sm text-ink-muted">{feesCard.sub}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {feesCard.groups.map((g) => (
                <div key={g.heading}>
                  <p className="mb-2 text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{g.heading}</p>
                  <dl>
                    {g.lines.map((line) => (
                      <div key={line.label} className="flex items-baseline justify-between gap-4 border-b border-hairline py-2.5">
                        <dt className="text-sm text-ink-muted">{line.label}</dt>
                        <dd className="text-right text-sm font-semibold text-ink tabular-nums">{line.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm font-semibold text-leaf-deep">{feesCard.footnote}</p>
          </div>
        </div>

        <p
          data-reveal
          className="font-heading mx-auto mt-16 max-w-2xl text-center text-xl leading-snug text-soil italic md:mt-20 md:text-2xl"
        >
          {comparisonClosingLine}
        </p>
      </div>

      <RaceClock raceId={RACE_ID} />
    </section>
  )
}
