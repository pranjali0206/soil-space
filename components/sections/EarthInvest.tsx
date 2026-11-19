import { DoorOpen, LayoutDashboard, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import CinematicVideo from '@/components/media/CinematicVideo'
import SampleTag, { LegalReviewTag } from '@/components/ui/SampleTag'
import RoiTeaser from './RoiTeaser'
import {
  earthScoreBars,
  earthScoreExplainer,
  investDisclaimers,
  investSection,
  investTabs,
  type InvestCard,
} from '@/data/invest'

const LEAF = '#2F7D4F'
const TRACK = '#EFE7DD'

/** Earth Score ring — a single value, so one hue (leaf) on a hairline track */
function ScoreRing({ score, size = 48 }: { score: number; size?: number }) {
  const r = 16
  const c = 2 * Math.PI * r
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r={r} fill="none" stroke={TRACK} strokeWidth="3.5" />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke={LEAF}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
        />
      </svg>
      <span className="text-[13px] font-bold text-soil tabular-nums">{score}</span>
      <span className="sr-only">Earth Score {score} out of 100</span>
    </span>
  )
}

/** Sparkline that draws on scroll ([data-draw]); single series, end value labelled directly */
function Sparkline({ data, label }: { data: number[]; label: string }) {
  const w = 120
  const h = 36
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => [(i / (data.length - 1)) * (w - 6) + 1, h - 4 - ((v - min) / range) * (h - 8)])
  const last = pts[pts.length - 1]
  return (
    <figure className="flex items-end gap-3">
      <span data-draw className="es-draw-unit block">
        <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={`${label}: rising trend, sample data`}>
          <polyline
            pathLength={1}
            points={pts.map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke={LEAF}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={last[0]} cy={last[1]} r="4" fill={LEAF} stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
      <figcaption className="pb-0.5 text-xs font-semibold text-leaf-deep">{label}</figcaption>
    </figure>
  )
}

function BentoTile({
  title,
  line,
  card,
  wide,
  legalReview,
}: {
  title: string
  line: string
  card: InvestCard
  wide?: boolean
  legalReview?: boolean
}) {
  return (
    <li
      data-reveal
      data-cursor="view"
      className={cn(
        'flex flex-col gap-5 rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-7',
        wide && 'md:col-span-2',
        title.startsWith('Platinum') && 'lg:col-span-3 lg:flex-row lg:items-center lg:gap-10'
      )}
    >
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-[22px] leading-snug font-bold text-soil md:text-[26px]">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{line}</p>
        {legalReview && <LegalReviewTag className="mt-3" />}
      </div>

      {/* One sample listing from this category */}
      <div className="flex-1 rounded-2xl bg-bg-warm p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{investSection.sampleListing}</p>
            <p className="mt-1 text-[15px] font-semibold text-ink">{card.title}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[13px] text-ink-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-leaf-deep" aria-hidden="true" />
              {card.location}
            </p>
          </div>
          <ScoreRing score={card.earthScore} />
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-t border-hairline pt-3">
          <div>
            <p className="text-lg font-bold text-soil tabular-nums">{card.ticket}</p>
            <p className="text-[13px] text-ink-muted">
              {card.metric.label}: <span className="font-semibold text-ink">{card.metric.value}</span>
            </p>
          </div>
          {card.sparkline && <Sparkline data={card.sparkline} label={card.metric.value} />}
        </div>
        {card.sparkline && (
          <p className="mt-2 text-[12px] text-ink-muted">Past growth does not guarantee future returns.</p>
        )}
        <SampleTag className="mt-3" />
      </div>
    </li>
  )
}

/**
 * Brief §7.10 — Earth Invest: "Invest with an exit plan". Server component;
 * the returns teaser is the only client island. Every chart carries the
 * past-growth line; nothing here promises returns or tells anyone what to buy.
 */
export default function EarthInvest() {
  const scoreCard = investTabs[0].cards[0]

  return (
    <section id="invest" aria-labelledby="invest-heading" className="relative isolate overflow-hidden bg-bg-warm">
      {/* V2 aerial strip, once the film exists */}
      {investSection.media && (
        <div className="relative aspect-[21/9] max-h-[420px] w-full">
          <CinematicVideo sources={investSection.media} />
        </div>
      )}

      <div className="es-glow opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1320px] px-4 py-[72px] md:px-8 md:py-32">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div data-reveal>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{investSection.eyebrow}</p>
            <h2 id="invest-heading" className="font-heading mt-4 text-[34px] leading-[1.06] font-bold text-soil md:text-[56px]">
              {investSection.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">{investSection.sub}</p>
            <LegalReviewTag className="mt-3" />
          </div>
          <div data-reveal className="flex items-start gap-4 rounded-[24px] bg-tint-sage p-5">
            <DoorOpen className="mt-0.5 h-6 w-6 shrink-0 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="text-[15px] font-semibold text-soil">{investSection.exitDesk}</p>
              <TextRollButton variant="link" href={investSection.exitCta.href} arrow className="mt-2">
                {investSection.exitCta.label}
              </TextRollButton>
            </div>
          </div>
        </div>

        {/* Bento of six */}
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {investTabs.map((t) => (
            <BentoTile key={t.id} title={t.bentoTitle} line={t.bentoLine} card={t.cards[0]} wide={t.wide} legalReview={t.legalReview} />
          ))}
        </ul>

        {/* Earth Score · returns teaser · portfolio */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div id="earth-score" data-reveal className="rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-7">
            <div className="flex items-center gap-4">
              <ScoreRing score={scoreCard.earthScore} size={64} />
              <div>
                <h3 className="font-heading text-[22px] font-bold text-soil">{earthScoreExplainer.title}</h3>
                <p className="text-[13px] text-ink-muted">{scoreCard.title}</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">{earthScoreExplainer.sub}</p>
            <ul data-draw className="mt-5 space-y-3">
              {earthScoreBars.map((bar) => {
                const v = scoreCard.breakdown[bar.key]
                return (
                  <li key={bar.key}>
                    <div className="mb-1 flex items-baseline justify-between text-[13px]">
                      <span className="text-ink">{bar.label}</span>
                      <span className="font-semibold text-ink tabular-nums">{v}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-hairline">
                      <div className="es-bar h-full rounded-full bg-leaf" style={{ width: `${v}%` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <TextRollButton variant="link" href={earthScoreExplainer.link.href} arrow>
                {earthScoreExplainer.link.label}
              </TextRollButton>
              <LegalReviewTag />
            </div>
            <p className="mt-2 text-[12px] text-ink-muted">{earthScoreExplainer.note}</p>
          </div>

          <div data-reveal className="rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-7">
            <h3 className="font-heading text-[22px] font-bold text-soil">Returns, honestly</h3>
            <p className="mt-1 mb-5 text-[15px] text-ink-muted">Stamp duty, tax, rent and exit costs, in one view.</p>
            <RoiTeaser />
          </div>

          <div data-reveal className="flex flex-col rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tint-sage">
                <LayoutDashboard className="h-5 w-5 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-[22px] font-bold text-soil">Portfolio dashboard</h3>
            </div>
            <p className="mt-3 text-[15px] text-ink-muted">Track every property you hold through Earth Spaces in one place.</p>
            <div className="mt-5 grid grid-cols-2 gap-3" aria-label="Portfolio preview, sample interface">
              <div className="rounded-xl bg-bg-warm p-3">
                <p className="text-[12px] text-ink-muted">Holdings</p>
                <p className="text-xl font-bold text-ink tabular-nums">X</p>
              </div>
              <div className="rounded-xl bg-bg-warm p-3">
                <p className="text-[12px] text-ink-muted">Est. value</p>
                <p className="text-xl font-bold text-ink tabular-nums">₹XX L</p>
              </div>
            </div>
            <SampleTag className="mt-4 self-start" label="Preview" />
          </div>
        </div>

        <div className="mt-8 space-y-1">
          {investDisclaimers.map((line) => (
            <p key={line} className="text-xs leading-relaxed text-ink-muted">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
