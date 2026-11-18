'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Calculator, ChevronLeft, ChevronRight, DoorOpen, LayoutDashboard, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'
import {
  earthScoreBars,
  investDisclaimers,
  investSection,
  investTabs,
  investTools,
  type InvestCard,
} from '@/data/invest'

const EASE = [0.22, 1, 0.36, 1] as const

/* ---------- Earth Score badge + breakdown popover ---------- */

function EarthScoreBadge({ card }: { card: InvestCard }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const r = 16
  const c = 2 * Math.PI * r

  return (
    <div ref={wrapRef} className="absolute right-3 top-3 z-20">
      <button
        type="button"
        aria-expanded={open}
        aria-label={`Earth Score ${card.earthScore} out of 100 — view breakdown`}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_4px_20px_rgba(59,38,24,0.12)] transition-transform hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="20" cy="20" r={r} fill="none" stroke="#E3EFE6" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={r}
            fill="none"
            stroke="#2F6B45"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={`${(card.earthScore / 100) * c} ${c}`}
          />
        </svg>
        <span className="text-[13px] font-bold tabular-nums text-green-900">{card.earthScore}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Earth Score breakdown"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute right-0 top-[52px] w-60 rounded-2xl bg-white p-4 shadow-[0_12px_32px_rgba(59,38,24,0.14)]"
          >
            <p className="mb-3 text-xs font-semibold text-soil-900">
              Earth Score <span className="tabular-nums text-green-700">{card.earthScore}/100</span>
            </p>
            <ul className="space-y-2.5">
              {earthScoreBars.map((bar) => {
                const value = card.breakdown[bar.key]
                return (
                  <li key={bar.key}>
                    <div className="mb-1 flex items-baseline justify-between text-[11px]">
                      <span className="text-muted">{bar.label}</span>
                      <span className="font-semibold tabular-nums text-ink">{value}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-green-100">
                      <motion.div
                        className="h-full rounded-full bg-green-700"
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 text-[10px] leading-snug text-muted">Sample score — methodology illustrative.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- sparkline ---------- */

function Sparkline({ data }: { data: number[] }) {
  const w = 72
  const h = 22
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - 2 - ((v - min) / range) * (h - 4)}`)
    .join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-[22px] w-[72px]" aria-hidden="true">
      <polyline points={points} fill="none" stroke="#2F6B45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---------- investment card ---------- */

function InvestCardItem({ card }: { card: InvestCard }) {
  return (
    <article
      data-cursor="view"
      className="relative w-[272px] shrink-0 snap-start overflow-visible rounded-[20px] bg-white shadow-[0_4px_20px_rgba(59,38,24,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)]"
    >
      <EarthScoreBadge card={card} />
      <div
        className="relative h-32 rounded-t-[20px] bg-gradient-to-br from-green-100 via-linen to-soil-200"
        role="img"
        aria-label={`Photo placeholder: ${card.title}`}
      >
        <span className="absolute bottom-2 left-3 text-[10px] font-medium uppercase tracking-wide text-soil-500/70">
          photo
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-[17px] font-bold leading-snug text-ink">{card.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-green-500" aria-hidden="true" />
          {card.location}
        </p>
        <p className="mt-3 text-lg font-bold tabular-nums text-soil-900">{card.ticket}</p>
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-soil-200/70 pt-2.5">
          <span className="text-[11px] text-muted">{card.metric.label}</span>
          <span className="flex items-center gap-2 text-xs font-semibold text-green-700">
            {card.sparkline && <Sparkline data={card.sparkline} />}
            {card.metric.value}
          </span>
        </div>
      </div>
    </article>
  )
}

/* ---------- ROI mini calculator ---------- */

const scenarios = [
  { id: 'low', label: 'Low', growth: 0.04 },
  { id: 'mid', label: 'Mid', growth: 0.07 },
  { id: 'high', label: 'High', growth: 0.1 },
] as const

function RoiCalculator() {
  const [price, setPrice] = useState(5000000)
  const [duty, setDuty] = useState(6)
  const [rent, setRent] = useState(0)
  const [scenario, setScenario] = useState<(typeof scenarios)[number]['id']>('mid')

  const result = useMemo(() => {
    const g = scenarios.find((s) => s.id === scenario)!.growth
    const years = 5
    const totalCost = price * (1 + duty / 100)
    const exitValue = price * Math.pow(1 + g, years) * 0.98 // 2% exit cost
    const rentIncome = rent * 12 * years
    const gain = Math.max(exitValue - price, 0)
    const tax = gain * 0.125
    const net = (exitValue - tax + rentIncome - totalCost) / totalCost
    const annual = Math.pow(1 + Math.max(net, -0.99), 1 / years) - 1
    return annual * 100
  }, [price, duty, rent, scenario])

  const fmtL = (v: number) =>
    v >= 10000000 ? `₹${(v / 10000000).toFixed(1)} Cr` : `₹${Math.round(v / 100000)} L`

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex justify-between text-xs">
          <label htmlFor="roi-price" className="text-muted">Price</label>
          <span className="font-semibold tabular-nums text-ink">{fmtL(price)}</span>
        </div>
        <input
          id="roi-price"
          type="range"
          min={1000000}
          max={20000000}
          step={500000}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          aria-valuetext={fmtL(price)}
          className="w-full accent-green-700"
        />
      </div>
      <div>
        <div className="mb-1 flex justify-between text-xs">
          <label htmlFor="roi-duty" className="text-muted">Stamp duty</label>
          <span className="font-semibold tabular-nums text-ink">{duty}%</span>
        </div>
        <input
          id="roi-duty"
          type="range"
          min={5}
          max={7}
          step={0.5}
          value={duty}
          onChange={(e) => setDuty(Number(e.target.value))}
          aria-valuetext={`${duty} percent`}
          className="w-full accent-green-700"
        />
      </div>
      <div>
        <label htmlFor="roi-rent" className="mb-1 block text-xs text-muted">
          Monthly rent (if any)
        </label>
        <input
          id="roi-rent"
          type="text"
          inputMode="numeric"
          placeholder="₹0"
          value={rent === 0 ? '' : rent.toLocaleString('en-IN')}
          onChange={(e) => setRent(Number(e.target.value.replace(/[^0-9]/g, '')) || 0)}
          className="w-full rounded-lg border border-soil-200 bg-white px-3 py-1.5 text-sm text-ink outline-none focus:border-green-700"
        />
      </div>
      <div className="flex gap-1 rounded-full bg-mist p-1" role="radiogroup" aria-label="Growth scenario">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={scenario === s.id}
            onClick={() => setScenario(s.id)}
            className={cn(
              'flex-1 rounded-full py-1 text-xs font-semibold transition-colors',
              scenario === s.id ? 'bg-terracotta text-white' : 'text-muted hover:text-ink'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="flex items-baseline justify-between rounded-xl bg-green-50 px-4 py-3">
        <span className="text-xs text-muted">Net return (5 yr)</span>
        <span className="text-lg font-bold tabular-nums text-green-700">
          {result.toFixed(1)}% <span className="text-xs font-medium">p.a.</span>
        </span>
      </div>
      <p className="text-[10px] text-muted">Illustration only — not a promise of returns.</p>
    </div>
  )
}

/* ---------- portfolio preview ---------- */

function PortfolioPreview() {
  return (
    <div aria-label="Portfolio dashboard preview (mock)" className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-mist p-3">
          <p className="text-[10px] uppercase tracking-wide text-muted">Holdings</p>
          <p className="text-xl font-bold tabular-nums text-ink">X</p>
        </div>
        <div className="rounded-xl bg-mist p-3">
          <p className="text-[10px] uppercase tracking-wide text-muted">Est. value</p>
          <p className="text-xl font-bold tabular-nums text-ink">₹XX L</p>
        </div>
      </div>
      <div className="space-y-2 rounded-xl bg-mist p-3">
        {[70, 45, 58].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-green-100">
              <div className="h-full rounded-full bg-green-700/70" style={{ width: `${w}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-muted">Preview — sample interface.</p>
    </div>
  )
}

/* ---------- main section ---------- */

const toolIcons = { Calculator, LayoutDashboard, DoorOpen }

export default function EarthInvest() {
  const [activeId, setActiveId] = useState(investTabs[0].id)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const active = investTabs.find((t) => t.id === activeId)!

  const scrollBy = (dir: 1 | -1) =>
    scrollerRef.current?.scrollBy({ left: dir * 292, behavior: 'smooth' })

  return (
    <section id="invest" aria-labelledby="invest-heading" className="bg-mist py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
            {investSection.eyebrow}
          </p>
        </Reveal>
        <WordReveal
          as="h2"
          className="font-heading mt-3 text-[28px] font-bold leading-tight text-soil-900 md:text-[44px]"
        >
          {investSection.heading}
        </WordReveal>
        <Reveal delay={0.15}>
          <p className="mt-3 max-w-xl text-base text-muted md:text-lg">{investSection.sub}</p>
        </Reveal>

        {/* goal tabs */}
        <Reveal delay={0.2} className="mt-8">
          <div
            role="tablist"
            aria-label="Investment goals"
            className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {investTabs.map((tab) => {
              const isActive = tab.id === activeId
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`invest-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    'relative shrink-0 rounded-2xl px-4 py-2.5 text-left transition-colors',
                    isActive ? 'text-white' : 'bg-white text-ink hover:bg-green-50'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="invest-tab-pill"
                      className="absolute inset-0 rounded-2xl bg-green-700"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 block text-sm font-bold leading-tight">{tab.goal}</span>
                  <span
                    className={cn(
                      'relative z-10 block text-[11px] leading-tight',
                      isActive ? 'text-green-100' : 'text-muted'
                    )}
                  >
                    {tab.product}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* cards carousel */}
        <div className="relative mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={`invest-panel-${active.id}`}
              role="tabpanel"
              aria-label={`${active.goal} — ${active.product}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div
                ref={scrollerRef}
                data-cursor="drag"
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {active.cards.map((card) => (
                  <InvestCardItem key={card.title} card={card} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {active.cards.length > 3 && (
            <>
              <button
                type="button"
                aria-label="Scroll investments left"
                onClick={() => scrollBy(-1)}
                className="absolute -left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(59,38,24,0.14)] transition hover:scale-105 lg:flex"
              >
                <ChevronLeft className="h-5 w-5 text-ink" />
              </button>
              <button
                type="button"
                aria-label="Scroll investments right"
                onClick={() => scrollBy(1)}
                className="absolute -right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(59,38,24,0.14)] transition hover:scale-105 lg:flex"
              >
                <ChevronRight className="h-5 w-5 text-ink" />
              </button>
            </>
          )}
        </div>

        {/* tool cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {investTools.map((tool, i) => {
            const Icon = toolIcons[tool.icon as keyof typeof toolIcons] ?? Calculator
            return (
              <Reveal key={tool.id} delay={i * 0.08}>
                <div
                  className={cn(
                    'h-full rounded-[20px] bg-white p-6 shadow-[0_4px_20px_rgba(59,38,24,0.06)]',
                    tool.highlighted && 'border-2 border-green-700'
                  )}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                      <Icon className="h-5 w-5 text-green-700" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-ink">{tool.title}</h3>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-muted">{tool.description}</p>

                  {tool.id === 'roi' && <RoiCalculator />}
                  {tool.id === 'portfolio' && <PortfolioPreview />}
                  {tool.id === 'exit' && (
                    <div className="space-y-4">
                      <p className="font-heading text-xl font-bold leading-snug text-green-900">
                        Sell any property bought here, in 24 hours.
                      </p>
                      <TextRollButton variant="outline-green" href="/sell" arrow>
                        Talk to the exit desk
                      </TextRollButton>
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* disclaimers */}
        <div className="mt-8 space-y-1">
          {investDisclaimers.map((line) => (
            <p key={line} className="text-xs leading-relaxed text-muted">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
