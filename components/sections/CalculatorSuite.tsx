'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/lib/gsap'
import SampleTag, { LegalReviewTag } from '@/components/ui/SampleTag'
import { calculatorSuite as copy, rates, type Rate } from '@/data/rates'

/* ---------- formatting ---------- */

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const rupees = (n: number) => `₹${inr.format(Math.round(n))}`
const short = (n: number) =>
  n >= 1_00_00_000 ? `₹${(n / 1_00_00_000).toFixed(n % 1_00_00_000 ? 2 : 0).replace(/\.?0+$/, '')} Cr` : n >= 1_00_000 ? `₹${Math.round(n / 1_00_000)} L` : rupees(n)

/* ---------- smooth number tween (rAF, no library) ---------- */

function useTween(target: number, ms = 450) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    // Reduced motion: same loop with zero duration, so the value lands on the first frame
    const dur = prefersReducedMotion() ? 0 : ms
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (now: number) => {
      const t = dur === 0 ? 1 : Math.min(1, (now - start) / dur)
      const v = a + (target - a) * (1 - Math.pow(1 - t, 3))
      setShown(v)
      if (t < 1) raf = requestAnimationFrame(tick)
      else from.current = target
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      from.current = target
    }
  }, [target, ms])
  return shown
}

function Tween({ value, format = rupees, className }: { value: number; format?: (n: number) => string; className?: string }) {
  return <span className={cn('tabular-nums', className)}>{format(useTween(value))}</span>
}

/* ---------- slider + matching number input ---------- */

interface FieldProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  kind: 'money' | 'percent' | 'years'
}

function SliderField({ label, value, min, max, step, onChange, kind }: FieldProps) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const display = kind === 'money' ? short(value) : kind === 'percent' ? `${value}%` : `${value} yrs`
  const typed = kind === 'money' ? inr.format(value) : String(value)
  const clamp = (n: number) => Math.min(max, Math.max(min, n))

  const commit = () => {
    if (draft === null) return
    const n = Number(draft.replace(/[^\d.]/g, ''))
    if (Number.isFinite(n) && draft.trim() !== '') onChange(clamp(kind === 'money' ? Math.round(n) : n))
    setDraft(null)
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={`${id}-range`} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          {kind === 'money' && <span className="text-sm text-ink-muted">₹</span>}
          <input
            aria-label={`${label}, exact value`}
            inputMode="decimal"
            value={draft ?? typed}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === 'Enter' && commit()}
            className="h-9 w-[124px] rounded-lg border border-input-border bg-bg-warm px-2.5 text-right text-sm font-semibold text-ink tabular-nums focus:border-leaf focus:bg-white"
          />
          {kind !== 'money' && <span className="w-7 text-sm text-ink-muted">{kind === 'percent' ? '%' : 'yrs'}</span>}
        </div>
      </div>
      <input
        id={`${id}-range`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-6 w-full cursor-pointer accent-leaf"
      />
      <div className="mt-1 flex justify-between text-xs text-ink-muted tabular-nums">
        <span>{kind === 'money' ? short(min) : `${min}${kind === 'percent' ? '%' : ''}`}</span>
        <span>{kind === 'money' ? short(max) : `${max}${kind === 'percent' ? '%' : ''}`}</span>
      </div>
    </div>
  )
}

function Stat({ label, value, big }: { label: string; value: number; big?: boolean }) {
  return (
    <div>
      <p className="text-[13px] text-ink-muted">{label}</p>
      <p className={cn('font-bold text-soil', big ? 'font-heading text-[30px] md:text-[36px]' : 'text-lg')}>
        <Tween value={value} />
      </p>
    </div>
  )
}

function RatesUsed({ list }: { list: Rate[] }) {
  return (
    <div className="mt-6 rounded-2xl bg-bg-warm p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{copy.ratesUsed}</p>
        <SampleTag />
      </div>
      <ul className="space-y-1">
        {list.map((r) => (
          <li key={r.label} className="text-[13px] text-ink-muted">
            <span className="font-semibold text-ink">
              {r.label}: {r.value}
              {r.unit}
            </span>{' '}
            · {r.source} · {r.asOf}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] font-semibold text-ink">{copy.disclaimer}</p>
    </div>
  )
}

/* ---------- EMI donut — two series, validated pair (leaf + sunset), 2px gap, direct labels ---------- */

const PRINCIPAL = '#2F7D4F'
const INTEREST = '#E2733A'

function Donut({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest || 1
  const r = 40
  const c = 2 * Math.PI * r
  const gap = 2.2 // the 2px surface gap between segments (in viewBox units)
  const p = (principal / total) * c
  const i = (interest / total) * c
  const seg = 'transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
  return (
    <svg viewBox="0 0 100 100" className="h-32 w-32 shrink-0 -rotate-90" role="img" aria-label="Principal and interest split">
      <circle cx="50" cy="50" r={r} fill="none" stroke={PRINCIPAL} strokeWidth="12" strokeDasharray={`${Math.max(p - gap, 0)} ${c}`} className={seg} />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={INTEREST}
        strokeWidth="12"
        strokeDasharray={`${Math.max(i - gap, 0)} ${c}`}
        strokeDashoffset={-p}
        className={seg}
      />
    </svg>
  )
}

/* ---------- tabs ---------- */

function EmiTab() {
  const [amount, setAmount] = useState(50_00_000)
  const [rate, setRate] = useState(rates.homeLoanInterest.value)
  const [years, setYears] = useState(20)
  const { emi, interest } = useMemo(() => {
    const r = rate / 12 / 100
    const n = years * 12
    const emi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { emi, interest: emi * n - amount }
  }, [amount, rate, years])
  const pct = Math.round((amount / (amount + interest)) * 100)

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="space-y-6">
          <SliderField label="Loan amount" value={amount} min={5_00_000} max={5_00_00_000} step={1_00_000} onChange={setAmount} kind="money" />
          <SliderField label="Interest rate" value={rate} min={6} max={15} step={0.1} onChange={(v) => setRate(Number(v.toFixed(1)))} kind="percent" />
          <SliderField label="Tenure" value={years} min={1} max={30} step={1} onChange={setYears} kind="years" />
        </div>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <Donut principal={amount} interest={interest} />
          <div className="space-y-3">
            <Stat label="Monthly EMI" value={emi} big />
            {/* Legend with direct values — identity is never colour alone */}
            <ul className="space-y-1.5 text-[13px]">
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: PRINCIPAL }} aria-hidden="true" />
                <span className="text-ink">
                  Principal · <Tween value={amount} format={short} /> ({pct}%)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: INTEREST }} aria-hidden="true" />
                <span className="text-ink">
                  Interest · <Tween value={interest} format={short} /> ({100 - pct}%)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <RatesUsed list={[rates.homeLoanInterest]} />
    </>
  )
}

function StampDutyTab() {
  const [value, setValue] = useState(80_00_000)
  const [duty, setDuty] = useState(rates.stampDuty.value)
  const stamp = (value * duty) / 100
  const registration = (value * rates.registrationFee.value) / 100
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="space-y-6">
          <SliderField label="Property value" value={value} min={10_00_000} max={10_00_00_000} step={5_00_000} onChange={setValue} kind="money" />
          <SliderField label="Stamp duty rate" value={duty} min={3} max={8} step={0.5} onChange={setDuty} kind="percent" />
        </div>
        <div className="space-y-3 self-center">
          <Stat label="Stamp duty" value={stamp} />
          <Stat label={`Registration (${rates.registrationFee.value}%)`} value={registration} />
          <Stat label="Total payable" value={stamp + registration} big />
        </div>
      </div>
      <RatesUsed list={[rates.stampDuty, rates.registrationFee]} />
    </>
  )
}

function CapitalGainsTab() {
  const [purchase, setPurchase] = useState(40_00_000)
  const [sale, setSale] = useState(80_00_000)
  const gain = Math.max(0, sale - purchase)
  const tax = (gain * rates.ltcg.value) / 100
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="space-y-6">
          <SliderField label="Purchase price" value={purchase} min={5_00_000} max={10_00_00_000} step={5_00_000} onChange={setPurchase} kind="money" />
          <SliderField label="Expected sale price" value={sale} min={5_00_000} max={10_00_00_000} step={5_00_000} onChange={setSale} kind="money" />
        </div>
        <div className="space-y-3 self-center">
          <Stat label="Capital gain" value={gain} />
          <Stat label={`LTCG tax (${rates.ltcg.value}%)`} value={tax} />
          <Stat label="Net after tax" value={sale - tax} big />
        </div>
      </div>
      <RatesUsed list={[rates.ltcg]} />
    </>
  )
}

function InHandTab() {
  const [sale, setSale] = useState(90_00_000)
  const [loan, setLoan] = useState(20_00_000)
  const [fees, setFees] = useState(rates.sellingCosts.value)
  const feeAmount = (sale * fees) / 100
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="space-y-6">
          <SliderField label="Sale price" value={sale} min={10_00_000} max={10_00_00_000} step={5_00_000} onChange={setSale} kind="money" />
          <SliderField label="Outstanding loan" value={loan} min={0} max={5_00_00_000} step={1_00_000} onChange={setLoan} kind="money" />
          <SliderField label="Fees & charges" value={fees} min={1} max={3} step={0.25} onChange={setFees} kind="percent" />
        </div>
        <div className="space-y-3 self-center">
          <Stat label="Loan payoff" value={loan} />
          <Stat label="Fees & charges" value={feeAmount} />
          <Stat label="You get in hand" value={Math.max(0, sale - loan - feeAmount)} big />
        </div>
      </div>
      <RatesUsed list={[rates.sellingCosts]} />
    </>
  )
}

const PANELS = [EmiTab, StampDutyTab, CapitalGainsTab, InHandTab]

/**
 * Brief §7.12 — one card, four tabs: EMI · Stamp duty & registration ·
 * Capital gains · What I get in hand. Every rate comes from data/rates.ts with
 * its source and date (Sample until verified). No framer-motion.
 */
export default function CalculatorSuite() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const Panel = PANELS[active]

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = PANELS.length
    const to =
      e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    tabRefs.current[to]?.focus()
  }

  return (
    <section id="calculators" aria-labelledby="calculators-title" className="bg-bg-warm py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{copy.eyebrow}</p>
          <h2 id="calculators-title" className="font-heading mt-4 text-[32px] leading-[1.08] font-bold text-soil md:text-[52px]">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base text-ink-muted md:text-lg">{copy.sub}</p>
          <LegalReviewTag className="mt-3" />
        </div>

        <div className="mt-10 rounded-[28px] border border-hairline bg-white p-5 shadow-card md:p-10">
          <div
            role="tablist"
            aria-label={copy.eyebrow}
            className="-mx-1 mb-8 flex gap-1 overflow-x-auto rounded-full bg-bg-warm p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {copy.tabs.map((tab, i) => (
              <button
                key={tab}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`${uid}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`${uid}-panel`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-300 md:flex-1',
                  active === i ? 'bg-terracotta text-white shadow-soft' : 'text-ink-muted hover:text-ink'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} key={active} className="es-fade-up">
            <Panel />
          </div>
        </div>

        {/* Partner banks — signed partners only; placeholders until then */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{copy.partnerBanksLabel}</p>
            <SampleTag />
          </div>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="es-marquee flex w-max gap-4" aria-label="Partner banks (sample placeholders)">
              {[...copy.partnerBanks, ...copy.partnerBanks].map((b, i) => (
                <li
                  key={i}
                  aria-hidden={i >= copy.partnerBanks.length ? 'true' : undefined}
                  className="flex h-14 w-40 items-center justify-center rounded-2xl border border-hairline bg-white text-sm font-semibold text-ink-muted"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
