import { HandHeart } from 'lucide-react'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import PromiseClockScene from './PromiseClockScene'
import { promiseSection } from '@/data/promise'

const ROOT_ID = 'promise'
const C = 200 // dial centre (viewBox 0 0 400 400)
const RING_R = 172
/** ring circumference — the progress ring dashes over this exact length */
const RING_LEN = +(2 * Math.PI * RING_R).toFixed(2)

/** 24 hour ticks; every 6th is long and labelled */
const ticks = Array.from({ length: 24 }, (_, i) => {
  const a = ((i / 24) * 360 - 90) * (Math.PI / 180)
  const major = i % 6 === 0
  const r1 = major ? 136 : 146
  const r2 = 156
  return {
    i,
    major,
    x1: C + r1 * Math.cos(a),
    y1: C + r1 * Math.sin(a),
    x2: C + r2 * Math.cos(a),
    y2: C + r2 * Math.sin(a),
    lx: C + 116 * Math.cos(a),
    ly: C + 116 * Math.sin(a),
    label: i === 0 ? '24' : String(i),
  }
})

/**
 * "The 24-hour promise" — the site's signature moment, right after the house.
 * Desktop: the section pins while a 24-hour dial fills hour by hour as you
 * scroll; the headline lights word by word and the four steps switch on in
 * turn. Phones: no pin — the same scene plays once when it scrolls into view.
 * Rendered finished (ring full, 24, all steps on), which is what no-JS and
 * reduced-motion visitors get; PromiseClockScene rewinds and replays it.
 */
export default function PromiseClock() {
  const words = promiseSection.headline.split(' ')

  return (
    <section id={ROOT_ID} aria-labelledby={`${ROOT_ID}-title`} className="relative overflow-hidden bg-white lg:flex lg:h-svh lg:items-center">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-4 py-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-0">
        {/* Words + steps */}
        <div>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{promiseSection.eyebrow}</p>
          <h2
            id={`${ROOT_ID}-title`}
            data-nosplit
            className="es-sparkle font-heading mt-4 text-[clamp(36px,8vw,44px)] leading-[1.04] font-bold tracking-[-0.02em] text-brown [text-wrap:balance] md:text-[56px] lg:text-[clamp(48px,4.4vw,68px)]"
          >
            {words.map((w, i) => (
              <span key={i}>
                {i > 0 && ' '}
                <span data-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted md:text-base">{promiseSection.qualifier}</p>
          <LegalReviewTag className="mt-2" />

          <ol className="mt-7 max-w-xl">
            {promiseSection.steps.map((s, i) => (
              <li key={s.title} data-step data-on="" className="group flex gap-4 border-b border-hairline py-3 last:border-b-0">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-hairline text-[13px] font-bold text-ink-muted tabular-nums transition-colors duration-300 group-data-[on]:border-olive group-data-[on]:bg-olive group-data-[on]:text-white motion-reduce:transition-none">
                  {i + 1}
                </span>
                <div>
                  <p className="font-heading text-[19px] leading-snug font-bold text-ink-muted transition-colors duration-300 group-data-[on]:text-brown motion-reduce:transition-none">
                    {s.title}
                  </p>
                  <p className="text-[14px] leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* The one place the donation is mentioned */}
          <p data-giving className="mt-6 flex max-w-xl items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burgundy text-white">
              <HandHeart className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-heading text-[18px] leading-snug text-brown italic md:text-[20px]">{promiseSection.giving}</span>
            <LegalReviewTag />
          </p>
        </div>

        {/* The dial */}
        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[480px]" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="block h-auto w-full">
            {/* slow-turning outer dots — a quiet sign of life */}
            <circle cx={C} cy={C} r="188" fill="none" className="es-spin-slow stroke-hairline" strokeWidth="2" strokeDasharray="1.5 11" strokeLinecap="round" />
            {/* track + progress ring (starts at 12 o'clock) */}
            <circle cx={C} cy={C} r="172" fill="none" className="stroke-ivory" strokeWidth="10" />
            <circle
              data-ring
              data-len={RING_LEN}
              cx={C}
              cy={C}
              r={RING_R}
              fill="none"
              className="stroke-burgundy"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={RING_LEN}
              strokeDashoffset="0"
              transform={`rotate(-90 ${C} ${C})`}
            />
            {/* hour ticks light up as the hours pass */}
            {ticks.map((t) => (
              <g key={t.i}>
                <line data-tick={t.i} data-on="" x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.major ? 3 : 2} strokeLinecap="round" className="es-tick" />
                {t.major && (
                  <text x={t.lx} y={t.ly} textAnchor="middle" dominantBaseline="central" className="fill-ink-muted text-[15px] font-semibold tabular-nums">
                    {t.label}
                  </text>
                )}
              </g>
            ))}
            {/* hand */}
            <g data-hand>
              <line x1={C} y1={C} x2={C} y2="62" className="stroke-brown" strokeWidth="3" strokeLinecap="round" />
              <circle cx={C} cy="62" r="6" className="fill-burgundy" />
            </g>
            {/* watch-face disc: the hand shows only around the edge, the counter sits clean */}
            <circle cx={C} cy={C} r="94" className="fill-white stroke-hairline" strokeWidth="1.5" />
          </svg>

          {/* counter (HTML for crisp type) */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span data-count className="font-heading text-[52px] leading-none font-bold text-brown tabular-nums sm:text-[68px] lg:text-[80px]">
              24
            </span>
            <span className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink-muted uppercase sm:text-[12px]">hours</span>
          </div>
        </div>
      </div>

      <PromiseClockScene rootId={ROOT_ID} />
    </section>
  )
}
