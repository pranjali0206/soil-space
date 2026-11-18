'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Banknote,
  BarChart3,
  ChevronRight,
  FileCheck,
  LineChart as LineChartIcon,
  Lightbulb,
  Scale,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LabelList,
} from 'recharts'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
  insightsSection,
  insightCities,
  insightCards,
  getCityInsights,
  type CityInsights,
  type InsightCardMeta,
} from '@/data/insights'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Scale,
  BarChart3,
  FileCheck,
  Banknote,
  LineChart: LineChartIcon,
}

const tintClass: Record<InsightCardMeta['tint'], string> = {
  'green-50': 'bg-green-50',
  linen: 'bg-linen',
  'soil-50': 'bg-soil-50',
  mist: 'bg-mist',
}

const GREEN = '#2F6B45'
const MARIGOLD = '#E8A33D'
const SOIL_200 = '#E8DCCF'
const MUTED = '#6B635C'
const INK = '#1F1A17'

const tooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: `1px solid ${SOIL_200}`,
  borderRadius: 10,
  fontSize: 12,
  color: INK,
  boxShadow: '0 4px 20px rgba(59,38,24,0.08)',
} as const

function compactRupees(v: number): string {
  return v >= 1000 ? `₹${(v / 1000).toFixed(1)}k` : `₹${v}`
}

/* ---------- Card 1: price trend (single-series line) ---------- */
function TrendChart({ data, animate }: { data: CityInsights['priceTrend']; animate: boolean }) {
  const last = data.length - 1
  return (
    <ResponsiveContainer width="100%" height={170}>
      <LineChart data={data} margin={{ top: 8, right: 10, bottom: 0, left: -14 }}>
        <CartesianGrid vertical={false} stroke={SOIL_200} strokeDasharray="4 4" />
        <XAxis
          dataKey="quarter"
          tick={{ fill: MUTED, fontSize: 10 }}
          stroke={SOIL_200}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: MUTED, fontSize: 10 }}
          stroke={SOIL_200}
          tickLine={false}
          axisLine={false}
          tickFormatter={compactRupees}
          width={52}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}/sq ft`, 'Rate']}
          cursor={{ stroke: SOIL_200 }}
        />
        <Line
          type="monotone"
          dataKey="rate"
          stroke={GREEN}
          strokeWidth={2}
          isAnimationActive={animate}
          animationDuration={900}
          // dot only on the last point; hover shows activeDot
          dot={(props) => {
            const { cx, cy, index } = props as { cx?: number; cy?: number; index?: number }
            if (index !== last || cx === undefined || cy === undefined)
              return <g key={`d-${index}`} />
            return <circle key={`d-${index}`} cx={cx} cy={cy} r={3.5} fill={GREEN} />
          }}
          activeDot={{ r: 4, fill: GREEN, stroke: '#fff', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

/* ---------- Card 2: circle vs market rate (two labeled bars + gap) ---------- */
function RateBars({ data }: { data: CityInsights['rateComparison'] }) {
  const max = Math.max(data.circleRate, data.marketRate)
  const circlePct = (data.circleRate / max) * 100
  const marketPct = (data.marketRate / max) * 100
  const gapPct = Math.round(((data.marketRate - data.circleRate) / data.circleRate) * 100)

  const row = (label: string, value: number, pct: number, color: string) => (
    <div title={`${label}: ₹${value.toLocaleString('en-IN')}/sq ft`}>
      <div className="mb-1 flex items-baseline justify-between text-xs">
        <span className="font-medium text-ink">{label}</span>
        <span className="tabular-nums text-ink">₹{value.toLocaleString('en-IN')}</span>
      </div>
      <div className="h-5 w-full">
        <div
          className="h-full rounded-r-[4px]"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )

  return (
    <div className="relative flex h-[170px] flex-col justify-center gap-4 pr-1">
      {row('Circle rate', data.circleRate, circlePct, GREEN)}
      {row('Market rate', data.marketRate, marketPct, MARIGOLD)}
      {/* gap bracket */}
      <div className="relative mt-1 h-6">
        <div
          className="absolute top-0 h-2 border-b border-l border-r border-ink/50"
          style={{ left: `${circlePct}%`, width: `${marketPct - circlePct}%` }}
          aria-hidden="true"
        />
        <span
          className="absolute top-2.5 translate-x-[-50%] whitespace-nowrap text-[11px] font-semibold text-ink"
          style={{ left: `${(circlePct + marketPct) / 2}%` }}
        >
          +{gapPct}% gap
        </span>
      </div>
    </div>
  )
}

/* ---------- Card 3: asking price spread (sequential bars) ---------- */
// monotonic green-100 → green-700 interpolation by value
function seqGreen(t: number): string {
  const from = [227, 239, 230] // green-100
  const to = [47, 107, 69] // green-700
  const c = from.map((f, i) => Math.round(f + (to[i] - f) * t))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}

function SpreadChart({ data, animate }: { data: CityInsights['priceSpread']; animate: boolean }) {
  const max = Math.max(...data.map((d) => d.listings))
  return (
    <ResponsiveContainer width="100%" height={170}>
      <BarChart data={data} margin={{ top: 18, right: 4, bottom: 0, left: 4 }} barCategoryGap="18%">
        <XAxis
          dataKey="band"
          tick={{ fill: MUTED, fontSize: 9 }}
          stroke={SOIL_200}
          tickLine={false}
          interval={0}
        />
        <YAxis hide />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(v) => [`${v} listings`, '']}
          cursor={{ fill: 'rgba(232,220,207,0.25)' }}
        />
        <Bar
          dataKey="listings"
          radius={[4, 4, 0, 0]}
          isAnimationActive={animate}
          animationDuration={700}
        >
          <LabelList dataKey="listings" position="top" style={{ fill: MUTED, fontSize: 11 }} />
          {data.map((d) => (
            <Cell key={d.band} fill={seqGreen(d.listings / max)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

/* ---------- Card 4: registered deals (stat rows, not a chart) ---------- */
function DealStats({ data }: { data: CityInsights['dealStats'] }) {
  return (
    <ul className="flex h-[170px] flex-col justify-center gap-3">
      {data.map((stat) => {
        const Icon = iconMap[stat.icon] ?? FileCheck
        return (
          <li key={stat.label} className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50">
              <Icon className="h-4 w-4 text-green-700" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 text-sm text-muted">{stat.label}</span>
            <span className="rounded-full bg-mist px-3 py-1 text-sm font-bold tabular-nums text-ink">
              {stat.value}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- card shell ---------- */
function InsightCard({
  meta,
  city,
  insights,
  animate,
}: {
  meta: InsightCardMeta
  city: string
  insights: CityInsights
  animate: boolean
}) {
  const Icon = iconMap[meta.icon] ?? TrendingUp
  return (
    <article className="flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-soil-200 bg-white md:w-auto">
      {/* tinted header */}
      <div className={cn('px-5 pb-8 pt-5', tintClass[meta.tint])}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold leading-snug text-ink">
            {meta.title}
            <span className="block text-sm font-medium text-muted">in {city}</span>
          </h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80">
            <Icon className="h-4 w-4 text-soil-700" aria-hidden="true" />
          </span>
        </div>
      </div>
      {/* insight callout overlapping the seam */}
      <div className="-mt-5 px-4">
        <div className="flex items-start gap-2 rounded-xl border border-soil-200 bg-white px-3 py-2">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-marigold" aria-hidden="true" />
          <p className="text-xs leading-snug text-muted">{meta.insight}</p>
        </div>
      </div>
      {/* chart body */}
      <div className="flex-1 px-4 pt-3">
        {meta.id === 'trend' && <TrendChart data={insights.priceTrend} animate={animate} />}
        {meta.id === 'rates' && <RateBars data={insights.rateComparison} />}
        {meta.id === 'spread' && <SpreadChart data={insights.priceSpread} animate={animate} />}
        {meta.id === 'deals' && <DealStats data={insights.dealStats} />}
      </div>
      <p className="px-5 pb-4 pt-2 text-[11px] text-muted">{insightsSection.cardFootnote}</p>
    </article>
  )
}

/* ---------- section ---------- */
export default function Insights() {
  const [city, setCity] = useState(insightCities[0])
  const insights = getCityInsights(city)
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.15 })
  const trackRef = useRef<HTMLDivElement>(null)
  const animate = inView && !reduced

  return (
    <section aria-labelledby="insights-title" className="bg-white py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div
          ref={sectionRef}
          className="rounded-[24px] border border-soil-200/70 bg-white p-6 shadow-[0_4px_20px_rgba(59,38,24,0.06)] md:p-10"
        >
          <div className="flex flex-wrap items-center gap-3">
            <WordReveal
              as="h2"
              id="insights-title"
              className="font-heading text-3xl font-bold text-soil-900 md:text-[40px] md:leading-tight"
            >
              {insightsSection.title}
            </WordReveal>
            <span className="rounded-full bg-soil-50 px-3 py-1 text-xs font-medium text-muted">
              {insightsSection.sampleLabel}
            </span>
          </div>
          <Reveal delay={0.1}>
            <p className="mt-3 max-w-2xl text-muted">{insightsSection.paragraph}</p>
          </Reveal>

          {/* city tabs */}
          <div
            role="tablist"
            aria-label="City"
            className="mt-7 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {insightCities.map((c) => {
              const active = c === city
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCity(c)}
                  className={cn(
                    'relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    active ? 'text-white' : 'border border-soil-200 bg-white text-ink hover:border-soil-500'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="insight-city-pill"
                      className="absolute inset-0 rounded-full bg-soil-900"
                      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              )
            })}
          </div>

          {/* cards */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={city}
              ref={trackRef}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
            >
              {insightCards.map((meta) => (
                <InsightCard
                  key={meta.id}
                  meta={meta}
                  city={city}
                  insights={insights}
                  animate={animate}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* mobile scroll hint arrow */}
          <div className="mt-3 flex justify-end md:hidden">
            <button
              type="button"
              aria-label="Scroll insight cards"
              onClick={() => trackRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-soil-900 shadow-[0_8px_24px_rgba(59,38,24,0.14)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8">
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
            >
              {insightsSection.bottomLink(city).replace(/\s*→\s*$/, '')}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
