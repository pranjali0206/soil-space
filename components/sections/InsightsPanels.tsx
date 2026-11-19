'use client'

import Link from 'next/link'
import { useId, useRef, useState } from 'react'
import {
  ArrowRight,
  Banknote,
  Building2,
  FileCheck,
  Lightbulb,
  LineChart as LineChartIcon,
  Route,
  Scale,
  TrainFront,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  defaultGrowthDrivers,
  insightCards,
  insightsSection,
  type CityInsights,
  type InsightCardMeta,
} from '@/data/insights'

const ICONS: Record<string, LucideIcon> = {
  TrendingUp,
  Scale,
  FileCheck,
  Lightbulb,
  Banknote,
  LineChart: LineChartIcon,
  TrainFront,
  Route,
  Building2,
}

// Validated chart pair (dataviz validator, EARTH BRIGHT): leaf + sunset, direct labels, 2px gaps
const LEAF = '#2F7D4F'
const SUNSET = '#E2733A'
const GRID = '#EFE7DD'
const MUTED = '#6B5E55'

const k = (v: number) => `₹${(v / 1000).toFixed(1)}k`

/* ---------- Price trend: one series, draws on scroll ---------- */
function TrendChart({ data, title, city }: { data: CityInsights['priceTrend']; title: string; city: string }) {
  // viewBox ≈ rendered card width, so 11–12 unit text renders at ~11–12px
  const W = 248
  const H = 150
  const L = 44
  const B = 22
  const T = 20
  const min = Math.min(...data.map((d) => d.rate)) * 0.98
  const max = Math.max(...data.map((d) => d.rate)) * 1.01
  const x = (i: number) => L + (i / (data.length - 1)) * (W - L - 12)
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B)
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.rate).toFixed(1)}`).join(' ')
  const last = data[data.length - 1]
  const ticks = [min, (min + max) / 2, max]

  return (
    <figure>
      <span data-draw className="es-draw-unit block">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${title} in ${city}: from ${k(data[0].rate)} to ${k(last.rate)} per sq ft over ${data.length} quarters (sample data)`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={W - 4} y1={y(t)} y2={y(t)} stroke={GRID} strokeWidth="1" />
              <text x={L - 6} y={y(t) + 3} textAnchor="end" fontSize="11" fill={MUTED}>
                {k(t)}
              </text>
            </g>
          ))}
          <text x={L} y={H - 4} fontSize="11" fill={MUTED}>
            {data[0].quarter}
          </text>
          <text x={W - 12} y={H - 4} fontSize="11" fill={MUTED} textAnchor="end">
            {last.quarter}
          </text>
          <polyline points={pts} pathLength={1} fill="none" stroke={LEAF} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={x(data.length - 1)} cy={y(last.rate)} r="4" fill={LEAF} stroke="#fff" strokeWidth="2" />
          {/* direct label on the latest point */}
          <text x={x(data.length - 1)} y={y(last.rate) - 9} textAnchor="end" fontSize="12" fontWeight="700" fill="#1F1A17">
            {k(last.rate)}
          </text>
          {/* hover targets, larger than the mark */}
          {data.map((d, i) => (
            <circle key={d.quarter} cx={x(i)} cy={y(d.rate)} r="10" fill="transparent">
              <title>{`${d.quarter}: ₹${d.rate.toLocaleString('en-IN')}/sq ft`}</title>
            </circle>
          ))}
        </svg>
      </span>
      <table className="sr-only">
        <caption>{insightsSection.tableCaption(title, city)}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.quarter}>
              <th scope="row">{d.quarter}</th>
              <td>₹{d.rate.toLocaleString('en-IN')} per sq ft</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

/* ---------- Circle vs market: two labelled bars + the gap ---------- */
function RateBars({ data }: { data: CityInsights['rateComparison'] }) {
  const max = Math.max(data.circleRate, data.marketRate)
  const c = (data.circleRate / max) * 100
  const m = (data.marketRate / max) * 100
  const gap = Math.round(((data.marketRate - data.circleRate) / data.circleRate) * 100)
  const row = (label: string, value: number, pct: number, color: string) => (
    <div title={`${label}: ₹${value.toLocaleString('en-IN')}/sq ft`}>
      <div className="mb-1 flex items-baseline justify-between text-[13px]">
        <span className="flex items-center gap-1.5 text-ink">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />
          {label}
        </span>
        <span className="font-semibold text-ink tabular-nums">₹{value.toLocaleString('en-IN')}</span>
      </div>
      <div className="h-4 w-full">
        <div className="es-bar h-full rounded-r-[4px]" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
  return (
    <div data-draw className="flex flex-col gap-3 pt-2">
      {row('Circle rate', data.circleRate, c, LEAF)}
      {row('Market rate', data.marketRate, m, SUNSET)}
      <div className="relative h-7">
        <div className="absolute top-0 h-2 border-x border-b border-ink/40" style={{ left: `${c}%`, width: `${m - c}%` }} aria-hidden="true" />
        <span className="absolute top-2.5 -translate-x-1/2 text-[12px] font-semibold whitespace-nowrap text-ink" style={{ left: `${(c + m) / 2}%` }}>
          +{gap}% gap
        </span>
      </div>
    </div>
  )
}

function DealStats({ data }: { data: CityInsights['dealStats'] }) {
  return (
    <ul className="flex flex-col gap-2.5 pt-1">
      {data.map((s) => {
        const Icon = ICONS[s.icon] ?? FileCheck
        return (
          <li key={s.label} className="flex items-center gap-3">
            <span data-draw className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint-sage">
              <Icon className="h-4 w-4 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 text-sm text-ink-muted">{s.label}</span>
            <span className="rounded-full bg-bg-warm px-3 py-1 text-sm font-bold text-ink tabular-nums">{s.value}</span>
          </li>
        )
      })}
    </ul>
  )
}

function Drivers({ data }: { data: NonNullable<CityInsights['growthDrivers']> }) {
  return (
    <ul className="flex flex-col gap-2.5 pt-1">
      {data.map((d) => {
        const Icon = ICONS[d.icon] ?? Building2
        return (
          <li key={d.label} className="flex items-center gap-3">
            <span data-draw className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint-butter">
              <Icon className="h-4 w-4 text-soil" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 text-sm text-ink">{d.label}</span>
            <span className="text-[12px] font-semibold text-ink-muted">{d.status}</span>
          </li>
        )
      })}
    </ul>
  )
}

function InsightCard({ meta, city, data }: { meta: InsightCardMeta; city: string; data: CityInsights }) {
  const Icon = ICONS[meta.icon] ?? TrendingUp
  return (
    <article className="flex flex-col rounded-[28px] border border-hairline bg-white p-5 shadow-card md:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-[20px] leading-snug font-bold text-soil">
          {meta.title}
          <span className="block font-sans text-sm font-medium text-ink-muted">in {city}</span>
        </h3>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bg-warm">
          <Icon className="h-4 w-4 text-soil" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-snug text-ink-muted">{meta.insight}</p>
      <div className="mt-4 flex-1">
        {meta.id === 'trend' && <TrendChart data={data.priceTrend} title={meta.title} city={city} />}
        {meta.id === 'rates' && <RateBars data={data.rateComparison} />}
        {meta.id === 'deals' && <DealStats data={data.dealStats} />}
        {meta.id === 'drivers' && <Drivers data={data.growthDrivers ?? defaultGrowthDrivers} />}
      </div>
      <p className="mt-4 border-t border-hairline pt-3 text-[12px] leading-snug text-ink-muted">
        Source: {meta.source} · {meta.asOf}
      </p>
    </article>
  )
}


/**
 * City tabs + the active city's four cards. Only the active city is in the DOM
 * (rendering all seven server-side tripled this section's nodes and the page's
 * RSC payload). ARIA tabs pattern; charts are hand-drawn SVG, no library.
 */
export default function InsightsPanels({ cities, data }: { cities: string[]; data: Record<string, CityInsights> }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const city = cities[active]

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = cities.length
    const to =
      e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    tabs.current[to]?.focus()
  }

  return (
    <>
      <div role="tablist" aria-label="City" className="mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cities.map((c, i) => (
          <button
            key={c}
            ref={(el) => {
              tabs.current[i] = el
            }}
            id={`${uid}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors duration-300',
              i === active ? 'border-terracotta bg-terracotta text-white' : 'border-input-border bg-white text-ink hover:border-soil'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-6" key={city}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {insightCards.map((meta) => (
            <InsightCard key={meta.id} meta={meta} city={city} data={data[city]} />
          ))}
        </div>
        <Link href="/insights" className="group mt-8 inline-flex min-h-6 items-center gap-2 text-sm font-semibold text-terracotta-text">
          {insightsSection.bottomLink(city)}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </>
  )
}
