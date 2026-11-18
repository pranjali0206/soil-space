'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { checkValueBand } from '@/data/site'
import { searchCities, propertyTypes } from '@/data/search'
import CountUp from '@/components/motion/CountUp'

const EASE = [0.22, 1, 0.36, 1] as const

type Phase = 'idle' | 'loading' | 'result'

// SAMPLE — replace before launch: illustrative estimate maths only
const SAMPLE_RATE_PER_SQFT = 7450

/** Breakdown rows positioned on a shared price axis. SAMPLE positions. */
const breakdownBars = [
  { left: 8, width: 22 }, // circle rate
  { left: 30, width: 34 }, // recent registered deals nearby
  { left: 48, width: 40 }, // current asking prices
  { left: 58, width: 0, marker: true }, // your estimate
]

export default function CheckValueBand() {
  const reduced = useReducedMotion()
  const [city, setCity] = useState(searchCities[0])
  const [type, setType] = useState(propertyTypes[0])
  const [size, setSize] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')

  const sqft = Math.max(Number.parseInt(size, 10) || 1200, 100)
  // SAMPLE — replace before launch
  const low = Math.round((sqft * SAMPLE_RATE_PER_SQFT * 0.92) / 10000) * 10000
  const high = Math.round((sqft * SAMPLE_RATE_PER_SQFT * 1.08) / 10000) * 10000
  const tier = high >= 10000000 ? 'Gold' : 'Silver'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (phase === 'loading') return
    setPhase('loading')
    window.setTimeout(() => setPhase('result'), reduced ? 200 : 1200)
  }

  return (
    <section className="py-16 md:py-28" aria-labelledby="check-value-title">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="rounded-[32px] bg-leaf-deep px-6 py-12 text-white md:px-14 md:py-16">
          <h2
            id="check-value-title"
            className="font-heading mx-auto mb-8 max-w-2xl text-center text-[28px] font-bold leading-tight md:mb-10 md:text-[42px]"
          >
            {checkValueBand.heading}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-3xl flex-col gap-3 rounded-3xl bg-white/10 p-3 backdrop-blur-sm md:flex-row md:items-center md:rounded-full"
          >
            <label className="sr-only" htmlFor="cv-city">
              City
            </label>
            <select
              id="cv-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-12 flex-1 rounded-full border border-white/25 bg-transparent px-5 text-[15px] text-white outline-none [&>option]:text-ink"
            >
              {searchCities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <label className="sr-only" htmlFor="cv-type">
              Property type
            </label>
            <select
              id="cv-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="h-12 flex-1 rounded-full border border-white/25 bg-transparent px-5 text-[15px] text-white outline-none [&>option]:text-ink"
            >
              {propertyTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>

            <label className="sr-only" htmlFor="cv-size">
              Approximate size in square feet
            </label>
            <input
              id="cv-size"
              type="text"
              inputMode="numeric"
              placeholder="Size (sq ft)"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="h-12 flex-1 rounded-full border border-white/25 bg-transparent px-5 text-[15px] text-white placeholder:text-white/60 outline-none"
            />

            <motion.button
              type="submit"
              layout
              whileTap={{ scale: 0.97 }}
              className="flex h-12 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-green-700 transition-colors hover:bg-green-50"
              aria-live="polite"
            >
              {phase === 'loading' ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-label="Checking value" />
              ) : (
                checkValueBand.button
              )}
            </motion.button>
          </form>

          <AnimatePresence>
            {phase === 'result' && (
              <motion.div
                key="result"
                initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mx-auto mt-8 max-w-3xl rounded-3xl bg-white p-6 text-ink shadow-[0_12px_32px_rgba(59,38,24,0.1)] md:p-8">
                  <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <p className="mb-1 text-sm text-muted">
                        Estimated range for a {type.toLowerCase()} in {city}
                      </p>
                      <p className="font-heading text-[26px] font-bold text-soil-900 md:text-[32px]">
                        <CountUp value={low} prefix="₹" duration={1200} /> –{' '}
                        <CountUp value={high} prefix="₹" duration={1400} />
                      </p>
                    </div>
                    <motion.span
                      initial={reduced ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
                      animate={reduced ? { opacity: 1 } : { scale: 1, opacity: 1 }}
                      transition={
                        reduced
                          ? { duration: 0.3 }
                          : { type: 'spring', stiffness: 120, damping: 20, delay: 0.5 }
                      }
                      className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-bold text-green-900"
                    >
                      {tier} tier
                    </motion.span>
                  </div>

                  <div className="mt-6 border-t border-soil-200 pt-5">
                    <p className="mb-4 text-sm font-semibold text-ink">
                      {checkValueBand.breakdownTitle}
                    </p>
                    <ul className="space-y-3">
                      {checkValueBand.breakdownItems.map((label, i) => {
                        const bar = breakdownBars[i] ?? breakdownBars[0]
                        return (
                          <li
                            key={label}
                            className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-4"
                          >
                            <span className="w-56 shrink-0 text-[13px] text-muted">
                              {label}
                            </span>
                            <div className="relative h-1.5 flex-1 rounded-full bg-soil-200">
                              {bar.marker ? (
                                <motion.span
                                  initial={reduced ? undefined : { scale: 0 }}
                                  animate={reduced ? undefined : { scale: 1 }}
                                  transition={{
                                    type: 'spring',
                                    stiffness: 120,
                                    damping: 20,
                                    delay: 0.8,
                                  }}
                                  className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-white bg-marigold shadow"
                                  style={{ left: `${bar.left}%` }}
                                />
                              ) : (
                                <motion.span
                                  initial={reduced ? undefined : { scaleX: 0 }}
                                  animate={reduced ? undefined : { scaleX: 1 }}
                                  transition={{
                                    duration: 0.7,
                                    delay: 0.4 + i * 0.12,
                                    ease: EASE,
                                  }}
                                  className="absolute top-0 h-full origin-left rounded-full bg-green-500"
                                  style={{ left: `${bar.left}%`, width: `${bar.width}%` }}
                                />
                              )}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                    <p className="mt-4 text-xs text-muted">
                      {checkValueBand.sampleLabel}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
