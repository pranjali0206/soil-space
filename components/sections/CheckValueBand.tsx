'use client'

import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/lib/gsap'
import { SelectField, TextField } from '@/components/forms/FormParts'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag from '@/components/ui/SampleTag'
import { checkValueBand as copy } from '@/data/site'
import { searchCities, propertyTypes } from '@/data/search'

type Phase = 'idle' | 'loading' | 'result'

/** ₹ in lakh / crore, the way Indian buyers read prices */
function inr(n: number) {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2).replace(/\.?0+$/, '')} Cr`
  return `₹${Math.round(n / 1_00_000)} L`
}

function SeedlingLoader() {
  return (
    <svg viewBox="0 0 24 24" className="es-seedling-loader h-6 w-6" fill="none" aria-hidden="true">
      <path d="M12 21 V11" pathLength={1} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M12 14 C9 14 6 12 5.5 8 C9 8 12 10 12 14Z"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 11 C15 11 18 9 18.5 5 C15 5 12 7 12 11Z"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Brief §7.8 — a wide sunset band (ink text only), grain and sunrise glow.
 * City, type and size, then the button morphs into a seedling loader, then a
 * result card unfolds: price range, tier, and "Why this price?" with a source
 * and date on every row and a marker for where the estimate sits. All Sample.
 * No framer-motion: the morph and the unfold are CSS transitions.
 */
export default function CheckValueBand() {
  const [city, setCity] = useState('')
  const [type, setType] = useState('')
  const [size, setSize] = useState('')
  const [errors, setErrors] = useState<Partial<Record<'city' | 'type' | 'size', string>>>({})
  const [phase, setPhase] = useState<Phase>('idle')
  const resultRef = useRef<HTMLDivElement>(null)

  const sqft = Math.max(Number.parseInt(size.replace(/[^\d]/g, ''), 10) || 0, 100)
  // SAMPLE — illustrative maths only
  const low = Math.round((sqft * copy.sampleRatePerSqft * 0.92) / 1_00_000) * 1_00_000
  const high = Math.round((sqft * copy.sampleRatePerSqft * 1.08) / 1_00_000) * 1_00_000
  const tier = high >= 25_00_00_000 ? 'Platinum' : high >= 1_00_00_000 ? 'Gold' : 'Silver'

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phase === 'loading') return
    const errs: typeof errors = {}
    if (!city) errs.city = copy.errors.city
    if (!type) errs.type = copy.errors.type
    if (!size.replace(/[^\d]/g, '')) errs.size = copy.errors.size
    setErrors(errs)
    if (Object.keys(errs).length) return
    setPhase('loading')
    window.setTimeout(
      () => {
        setPhase('result')
        requestAnimationFrame(() => resultRef.current?.focus())
      },
      prefersReducedMotion() ? 150 : 1300
    )
  }

  const loading = phase === 'loading'

  return (
    <section
      aria-labelledby="check-value-title"
      className="es-grain es-grain-strong relative isolate overflow-hidden bg-sunset"
    >
      <div className="es-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-[72px] md:px-8 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-ink uppercase">{copy.eyebrow}</p>
          <h2
            id="check-value-title"
            className="font-heading mt-4 text-[34px] leading-[1.06] font-bold text-ink md:text-[56px]"
          >
            {copy.heading}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink md:text-lg">{copy.sub}</p>
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-lifted md:p-8">
          <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-3">
            <SelectField
              label="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              options={searchCities}
              placeholder="Select"
              error={errors.city}
            />
            <SelectField
              label="Property type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              options={propertyTypes}
              placeholder="Select"
              error={errors.type}
            />
            <TextField
              label="Size (sq ft)"
              inputMode="numeric"
              placeholder="e.g. 1,200"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              error={errors.size}
            />
            <div className="flex justify-center sm:col-span-3">
              {/* Primary CTA — one of the page's four decision points (brief §6) */}
              <button
                type="submit"
                aria-busy={loading}
                data-magnetic
                className={cn(
                  'es-liquid-edge relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-terracotta font-semibold text-white shadow-soft transition-[clip-path,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-terracotta-hover motion-reduce:transition-none',
                  // Morph to a circle with clip-path (not width): brief §4 animates only transform, opacity, clip-path
                  loading ? '[clip-path:inset(0_calc(50%_-_24px)_round_999px)]' : '[clip-path:inset(0_0_round_999px)]'
                )}
              >
                {loading ? (
                  <>
                    <SeedlingLoader />
                    <span className="sr-only">{copy.checking}</span>
                  </>
                ) : (
                  <>
                    {copy.button}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Result — unfolds without measuring (grid rows 0fr → 1fr) */}
          <div className="es-unfold" data-open={phase === 'result' ? '' : undefined} aria-live="polite">
            <div>
              {phase === 'result' && (
                <div ref={resultRef} tabIndex={-1} className="mt-6 border-t border-hairline pt-6 outline-none">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-ink-muted">
                        {copy.resultFor.replace('{type}', type.toLowerCase()).replace('{city}', city)}
                      </p>
                      <p className="font-heading mt-1 text-[30px] leading-tight font-bold text-soil tabular-nums md:text-[36px]">
                        {inr(low)} – {inr(high)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-tint-sage px-3 py-1 text-sm font-bold text-leaf-deep">
                        {tier} {copy.tierSuffix}
                      </span>
                      <SampleTag />
                    </div>
                  </div>

                  <p className="mt-6 text-sm font-semibold text-ink">{copy.breakdownTitle}</p>
                  <ul className="mt-3 space-y-4">
                    {copy.rows.map((row) => (
                      <li key={row.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                          <span className="text-[13px] font-semibold text-ink">{row.label}</span>
                          <span className="text-[13px] text-ink tabular-nums">{row.value}</span>
                        </div>
                        <div className="relative mt-2 h-1.5 rounded-full bg-hairline">
                          <span
                            className="es-fade-up absolute top-0 h-full rounded-full bg-leaf"
                            style={{ left: `${row.bar.left}%`, width: `${row.bar.width}%` }}
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-terracotta"
                            style={{ left: `${copy.marker.left}%` }}
                          />
                        </div>
                        <p className="mt-1 text-[12px] text-ink-muted">
                          Source: {row.source} · {row.date}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex items-center gap-2 text-[12px] text-ink-muted">
                    <span aria-hidden="true" className="inline-block h-3 w-0.5 rounded-full bg-terracotta" />
                    {copy.marker.label}
                  </p>
                  <p className="mt-4 text-xs text-ink-muted">{copy.sampleNote}</p>

                  <div className="mt-6">
                    <TextRollButton href={copy.secondaryCta.href} variant="outline-soil" arrow>
                      {copy.secondaryCta.label}
                    </TextRollButton>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
