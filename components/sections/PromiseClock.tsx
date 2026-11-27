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
    <section id={ROOT_ID} aria-labelledby={`${ROOT_ID}-title`} className="relative flex h-svh items-center overflow-hidden bg-white">
      {/* Phones: headline → dial → steps, all inside one screen (the section pins).
          Desktop: headline + steps on the left, the dial on the right. */}
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-y-4 px-4 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-0">
        {/* Headline */}
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-olive uppercase sm:text-[12px]">{promiseSection.eyebrow}</p>
          <h2
            id={`${ROOT_ID}-title`}
            data-nosplit
            className="es-sparkle font-heading mt-2 text-[clamp(26px,7.4vw,34px)] leading-[1.04] sm:mt-4 md:text-[52px] font-bold tracking-[-0.02em] text-brown [text-wrap:balance] lg:text-[clamp(48px,4.4vw,68px)]"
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
          <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-ink-muted sm:mt-4 sm:text-[15px] md:text-base">{promiseSection.qualifier}</p>
          <LegalReviewTag className="mt-2" />
        </div>

        {/* Steps + the donation line */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <ol className="grid max-w-xl grid-cols-2 gap-2 lg:mt-7 lg:block">
            {promiseSection.steps.map((s, i) => (
              <li
                key={s.title}
                data-step
                data-on=""
                className="group flex items-center gap-2.5 rounded-xl border border-hairline px-2.5 py-2 lg:items-start lg:gap-4 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-0 lg:py-3 lg:last:border-b-0"
              >
                <span className="es-pulse flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-hairline text-[12px] font-bold text-ink-muted tabular-nums transition-colors duration-300 group-data-[on]:border-olive group-data-[on]:bg-olive group-data-[on]:text-white motion-reduce:transition-none lg:mt-0.5 lg:h-8 lg:w-8 lg:text-[13px]">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-[14px] leading-tight font-bold sm:text-[16px] lg:text-[19px] lg:leading-snug text-ink-muted transition-colors duration-300 group-data-[on]:text-brown motion-reduce:transition-none">
                    {s.title}
                  </p>
                  <p className="hidden text-[14px] leading-relaxed text-ink-muted lg:block">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* The one place the donation is mentioned */}
          <p data-giving className="mt-4 flex max-w-xl items-center gap-3 lg:mt-6">
            <span className="flex h-9 w-9 shrink-0 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-burgundy text-white">
              <HandHeart className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-heading text-[15px] leading-snug text-brown italic sm:text-[18px] md:text-[20px]">{promiseSection.giving}</span>
            <LegalReviewTag />
          </p>
        </div>

        {/* The dial — sized to the screen height on phones so the whole scene fits one screen */}
        <div
          className="relative row-start-2 mx-auto w-[min(62vw,32svh)] sm:w-[min(52vw,36svh)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[480px] lg:self-center"
          aria-hidden="true"
        >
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
