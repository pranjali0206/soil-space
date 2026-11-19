'use client'

import { useId, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { rates } from '@/data/rates'

const scenarios = [
  { id: 'low', label: 'Low', growth: 0.04 },
  { id: 'mid', label: 'Mid', growth: 0.07 },
  { id: 'high', label: 'High', growth: 0.1 },
] as const

const fmt = (v: number) => (v >= 1_00_00_000 ? `₹${(v / 1_00_00_000).toFixed(1)} Cr` : `₹${Math.round(v / 1_00_000)} L`)

/**
 * Brief §7.10 — returns teaser with low / mid / high scenarios. An
 * illustration of how costs, tax and rent change the picture, never a forecast.
 */
export default function RoiTeaser() {
  const id = useId()
  const [price, setPrice] = useState(50_00_000)
  const [rent, setRent] = useState(0)
  const [scenario, setScenario] = useState<(typeof scenarios)[number]['id']>('mid')

  const annual = useMemo(() => {
    const g = scenarios.find((s) => s.id === scenario)!.growth
    const years = 5
    const totalCost = price * (1 + (rates.stampDuty.value + rates.registrationFee.value) / 100)
    const exitValue = price * Math.pow(1 + g, years) * (1 - rates.sellingCosts.value / 100)
    const gain = Math.max(exitValue - price, 0)
    const tax = gain * (rates.ltcg.value / 100)
    const net = (exitValue - tax + rent * 12 * years - totalCost) / totalCost
    return (Math.pow(1 + Math.max(net, -0.99), 1 / years) - 1) * 100
  }, [price, rent, scenario])

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex items-baseline justify-between text-sm">
          <label htmlFor={`${id}-price`} className="font-medium text-ink">
            Price
          </label>
          <span className="font-semibold text-ink tabular-nums">{fmt(price)}</span>
        </div>
        <input
          id={`${id}-price`}
          type="range"
          min={10_00_000}
          max={2_00_00_000}
          step={5_00_000}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          aria-valuetext={fmt(price)}
          className="h-6 w-full cursor-pointer accent-leaf"
        />
      </div>
      <div>
        <label htmlFor={`${id}-rent`} className="mb-1.5 block text-sm font-medium text-ink">
          Monthly rent, if any
        </label>
        <input
          id={`${id}-rent`}
          type="text"
          inputMode="numeric"
          placeholder="₹0"
          value={rent === 0 ? '' : rent.toLocaleString('en-IN')}
          onChange={(e) => setRent(Number(e.target.value.replace(/[^0-9]/g, '')) || 0)}
          className="min-h-11 w-full rounded-xl border border-input-border bg-bg-warm px-4 text-[15px] text-ink focus:border-leaf focus:bg-white"
        />
      </div>
      <div role="radiogroup" aria-label="Growth scenario" className="grid grid-cols-3 gap-1 rounded-full bg-bg-warm p-1">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={scenario === s.id}
            onClick={() => setScenario(s.id)}
            className={cn(
              'min-h-10 rounded-full text-sm font-semibold transition-colors duration-300',
              scenario === s.id ? 'bg-terracotta text-white' : 'text-ink-muted hover:text-ink'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="flex items-baseline justify-between rounded-2xl bg-tint-sage px-4 py-3">
        <span className="text-sm text-ink">Net return over 5 years</span>
        <span className="text-xl font-bold text-leaf-deep tabular-nums" aria-live="polite">
          {annual.toFixed(1)}% <span className="text-xs font-semibold">p.a.</span>
        </span>
      </div>
      <p className="text-xs leading-relaxed text-ink-muted">
        Illustration only, not a promise of returns. Past growth does not guarantee future returns. Includes stamp duty,
        registration, {rates.ltcg.value}% LTCG and {rates.sellingCosts.value}% selling costs (Sample rates).
      </p>
    </div>
  )
}
