import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import {
  comparisonIntro,
  earthColumnHeader,
  traditionalColumnHeader,
  earthRaceCards,
  traditionalRaceCards,
  raceBadges,
  comparisonFooter,
  handledCards,
} from '@/data/comparison'

/* keys line-art on the polaroid corner */
function KeysOverlay({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="18" r="9" className="stroke-brown" />
      <circle cx="22" cy="18" r="3" className="stroke-brown" />
      <path d="M28 25 L46 48 M41 43 L47 38 M35 36 L41 31" className="stroke-brown" />
      <circle cx="40" cy="14" r="7" className="stroke-brown" opacity="0.6" />
      <path d="M45 19 L56 33 M52 29 L57 25" className="stroke-brown" opacity="0.6" />
    </svg>
  )
}

/* one compact comparison row: title + time pill */
function Row({ title, pill, variant }: { title: string; pill?: string; variant: 'earth' | 'trad' }) {
  const isEarth = variant === 'earth'
  return (
    // Phones: the pill drops under the title so the full step name always shows.
    // From sm the columns are wide enough for one line.
    <li
      className={cn(
        'flex flex-col items-start gap-1.5 rounded-xl border border-hairline px-3 py-2.5 sm:flex-row sm:items-center sm:gap-2',
        isEarth ? 'bg-white' : 'bg-bg-warm'
      )}
    >
      <span className={cn('min-w-0 text-[13.5px] leading-snug font-semibold sm:flex-1 sm:truncate', isEarth ? 'text-brown' : 'text-ink-muted')}>{title}</span>
      {pill && (
        <span className={cn('shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums', isEarth ? 'bg-ivory text-olive' : 'bg-white text-ink-muted')}>
          {pill}
        </span>
      )}
    </li>
  )
}

/**
 * Brief §7.6 — Earth Spaces vs traditional, condensed to one screen.
 * The pitch and family polaroid on the left; a compact offer-today / months-later
 * comparison on the right. Server component — no scroll choreography.
 */
/* short labels so rows read cleanly in the narrow columns (no truncation) */
const earthShort: Record<string, string> = { offer: 'Offer + token', legal: 'Legal check', registration: 'Registration' }
const tradShort: Record<string, string> = { broker: 'Find a broker', papers: 'Fix papers', visits: 'Buyer visits', agreement: 'Agreement' }

export default function Comparison() {
  const handled = handledCards.map((c) => c.title).join('  ·  ')

  return (
    <section className="flex min-h-screen items-center overflow-x-clip bg-white py-16 md:py-20" aria-labelledby="comparison-heading">
      <div className="mx-auto w-full max-w-[1320px] px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-16">
          {/* LEFT — pitch + polaroid */}
          <div data-reveal>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{comparisonIntro.eyebrow}</p>
            <h2
              id="comparison-heading"
              className="es-sparkle font-heading mt-3 text-[clamp(2rem,4.2vw,3rem)] leading-[1.04] font-bold text-brown"
            >
              {comparisonIntro.heading}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted md:text-base">
              A verified offer and token money within 24 hours — then one team handles every document, check and signature while you plan your move.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <TextRollButton variant="solid" href={comparisonIntro.cta.href}>
                {comparisonIntro.cta.label}
              </TextRollButton>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {comparisonIntro.trustLine.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[13px] text-ink-muted">
                    <Check className="h-3.5 w-3.5 shrink-0 text-olive" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <figure data-clip className="relative mt-9 w-[220px] -rotate-3 rounded-lg bg-white p-2.5 pb-8 shadow-lifted sm:w-[240px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/polaroid-family.jpg"
                alt="A family together outdoors, moving on to their next home"
                width={240}
                height={200}
                loading="lazy"
                className="h-48 w-full rounded-sm object-cover"
              />
              <figcaption className="font-heading mt-2.5 text-center text-[17px] text-brown italic">{comparisonIntro.polaroidCaption}</figcaption>
              <KeysOverlay className="absolute -top-5 -right-6 h-14 w-14 rotate-12" />
            </figure>
          </div>

          {/* RIGHT — compact comparison */}
          <div data-reveal data-reveal-delay="0.12" className="rounded-[28px] border border-hairline bg-white p-3 shadow-lifted sm:p-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Earth Spaces */}
              <div className="flex flex-col rounded-[22px] bg-ivory p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-bold text-olive sm:text-xl">{earthColumnHeader}</h3>
                  <span className="rounded-full bg-olive px-2.5 py-0.5 text-[11px] font-bold text-white">{raceBadges.earth.label}</span>
                </div>
                <ol data-stagger className="flex flex-col gap-2">
                  {earthRaceCards.map((c) => (
                    <Row key={c.id} title={earthShort[c.id] ?? c.title} pill={c.pill} variant="earth" />
                  ))}
                </ol>
              </div>

              {/* Traditional */}
              <div className="flex flex-col rounded-[22px] border border-hairline bg-bg-warm p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-bold text-ink-muted sm:text-xl">{traditionalColumnHeader}</h3>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-ink-muted">~4–5 months</span>
                </div>
                <ol data-stagger className="flex flex-col gap-2">
                  {traditionalRaceCards.map((c) => (
                    <Row key={c.id} title={tradShort[c.id] ?? c.title} pill={c.pill} variant="trad" />
                  ))}
                </ol>
              </div>
            </div>

            {/* faster + what one team handles */}
            <div className="mt-4 flex flex-col gap-2 border-t border-hairline pt-4">
              <p className="flex items-center gap-2 text-sm font-bold text-olive">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                {comparisonFooter.right}
              </p>
              <p className="text-[12px] leading-relaxed text-ink-muted">
                <span className="font-semibold text-brown">One team handles:</span> {handled}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
