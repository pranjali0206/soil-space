'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, animate, useReducedMotion } from 'framer-motion'
import { calculatorsCard } from '@/data/site'
import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const formatINR = (n: number) => `₹${inr.format(Math.round(n))}`

function shortINR(n: number): string {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(n % 1_00_00_000 === 0 ? 0 : 1)} Cr`
  if (n >= 1_00_000) return `₹${Math.round(n / 1_00_000)} L`
  return formatINR(n)
}

/** Smoothly tweens a numeric display when `value` changes. */
function TweenNumber({ value, format = formatINR, className }: { value: number; format?: (n: number) => string; className?: string }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      prev.current = value
      return
    }
    const controls = animate(prev.current, value, {
      duration: 0.45,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    })
    prev.current = value
    return () => controls.stop()
  }, [value, reduced])

  const shown = reduced ? value : display
  return <span className={cn('tabular-nums', className)}>{format(shown)}</span>
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  display: string
}

function Slider({ label, value, min, max, step, onChange, display }: SliderProps) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label className="text-sm font-medium text-ink">{label}</label>
        <span className="text-sm font-bold text-green-700 tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-green-100 accent-green-700
          [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-700
          [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(30,61,43,0.35)]
          [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150
          [&:active::-webkit-slider-thumb]:scale-125
          [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-green-700
          [&:active::-moz-range-thumb]:scale-125"
      />
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>{min >= 100000 ? shortINR(min) : min}</span>
        <span>{max >= 100000 ? shortINR(max) : max}</span>
      </div>
    </div>
  )
}

function Stat({ label, value, format, emphasis = false }: { label: string; value: number; format?: (n: number) => string; emphasis?: boolean }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className={cn('font-bold text-ink', emphasis ? 'text-2xl md:text-3xl' : 'text-base')}>
        <TweenNumber value={value} format={format} />
      </p>
    </div>
  )
}

function Donut({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest || 1
  const r = 40
  const c = 2 * Math.PI * r
  const pLen = (principal / total) * c
  const iLen = (interest / total) * c

  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28 shrink-0" role="img" aria-label="Principal vs interest split">
      <circle
        cx="50" cy="50" r={r} fill="none" stroke="#8A5A3C" strokeWidth="12"
        strokeDasharray={`${iLen} ${c}`} transform="rotate(-90 50 50)" strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.5s cubic-bezier(0.22,1,0.36,1)' }}
      />
      <circle
        cx="50" cy="50" r={r} fill="none" stroke="#2F6B45" strokeWidth="12"
        strokeDasharray={`${pLen} ${c}`} strokeDashoffset={-iLen} transform="rotate(-90 50 50)" strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.5s cubic-bezier(0.22,1,0.36,1), stroke-dashoffset 0.5s cubic-bezier(0.22,1,0.36,1)' }}
      />
    </svg>
  )
}

function EstimatesNote() {
  return <p className="mt-4 text-xs text-muted">{calculatorsCard.note}</p>
}

function EmiTab() {
  const [amount, setAmount] = useState(50_00_000)
  const [rate, setRate] = useState(8.5)
  const [years, setYears] = useState(20)

  const { emi, totalInterest } = useMemo(() => {
    const r = rate / 12 / 100
    const n = years * 12
    const emi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { emi, totalInterest: emi * n - amount }
  }, [amount, rate, years])

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <Slider label="Loan amount" value={amount} min={5_00_000} max={5_00_00_000} step={1_00_000} onChange={setAmount} display={shortINR(amount)} />
        <Slider label="Interest rate" value={rate} min={6} max={15} step={0.1} onChange={setRate} display={`${rate.toFixed(1)}%`} />
        <Slider label="Tenure" value={years} min={1} max={30} step={1} onChange={setYears} display={`${years} yrs`} />
      </div>
      <div className="flex items-center gap-6">
        <Donut principal={amount} interest={totalInterest} />
        <div className="space-y-3">
          <Stat label="Monthly EMI" value={emi} emphasis />
          <Stat label="Total interest" value={totalInterest} />
          <div className="flex gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full bg-green-700" />Principal</span>
            <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full bg-soil-500" />Interest</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function StampDutyTab() {
  const [value, setValue] = useState(80_00_000)
  const [duty, setDuty] = useState(6)

  const stamp = (value * duty) / 100
  const registration = value * 0.01

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <Slider label="Property value" value={value} min={10_00_000} max={10_00_00_000} step={5_00_000} onChange={setValue} display={shortINR(value)} />
        <Slider label="Stamp duty rate" value={duty} min={5} max={7} step={0.5} onChange={setDuty} display={`${duty.toFixed(1)}%`} />
      </div>
      <div className="space-y-3 self-center">
        <Stat label="Stamp duty" value={stamp} />
        <Stat label="Registration (1%)" value={registration} />
        <Stat label="Total payable" value={stamp + registration} emphasis />
      </div>
    </div>
  )
}

function CapitalGainsTab() {
  const [purchase, setPurchase] = useState(40_00_000)
  const [sale, setSale] = useState(80_00_000)

  const gain = Math.max(0, sale - purchase)
  const tax = gain * 0.125
  const net = sale - tax

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <Slider label="Purchase price" value={purchase} min={5_00_000} max={10_00_00_000} step={5_00_000} onChange={setPurchase} display={shortINR(purchase)} />
        <Slider label="Expected sale price" value={sale} min={5_00_000} max={10_00_00_000} step={5_00_000} onChange={setSale} display={shortINR(sale)} />
      </div>
      <div className="space-y-3 self-center">
        <Stat label="Capital gain" value={gain} />
        <Stat label="LTCG tax (12.5%)" value={tax} />
        <Stat label="Net after tax" value={net} emphasis />
      </div>
    </div>
  )
}

function InHandTab() {
  const [sale, setSale] = useState(90_00_000)
  const [loan, setLoan] = useState(20_00_000)
  const [fees, setFees] = useState(2)

  const feeAmount = (sale * fees) / 100
  const inHand = Math.max(0, sale - loan - feeAmount)

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <Slider label="Sale price" value={sale} min={10_00_000} max={10_00_00_000} step={5_00_000} onChange={setSale} display={shortINR(sale)} />
        <Slider label="Outstanding loan" value={loan} min={0} max={5_00_00_000} step={1_00_000} onChange={setLoan} display={shortINR(loan)} />
        <Slider label="Fees & charges" value={fees} min={1} max={3} step={0.25} onChange={setFees} display={`${fees.toFixed(2)}%`} />
      </div>
      <div className="space-y-3 self-center">
        <Stat label="Loan payoff" value={loan} />
        <Stat label="Fees & charges" value={feeAmount} />
        <Stat label="You get in hand" value={inHand} emphasis />
      </div>
    </div>
  )
}

const tabPanels = [EmiTab, StampDutyTab, CapitalGainsTab, InHandTab]

/** §5.8 — calculators row: one wide card with 4 tabs */
export default function CalculatorsCard() {
  const [active, setActive] = useState(0)
  const Panel = tabPanels[active]

  return (
    <div>
      <h2 className="mb-5 text-[26px] font-bold text-ink md:text-[32px]">{calculatorsCard.title}</h2>
      <div className="rounded-[24px] bg-white p-6 shadow-[0_4px_20px_rgba(59,38,24,0.06)] md:p-8">
        <div
          role="tablist"
          aria-label="Calculators"
          className="mb-8 flex gap-1 overflow-x-auto rounded-full bg-mist p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {calculatorsCard.tabs.map((tab, i) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                'relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 md:flex-1',
                active === i ? 'text-white' : 'text-muted hover:text-ink'
              )}
            >
              {active === i && (
                <motion.span
                  layoutId="calc-tab-pill"
                  className="absolute inset-0 rounded-full bg-green-700"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <Panel />
          </motion.div>
        </AnimatePresence>

        <EstimatesNote />
      </div>
    </div>
  )
}
