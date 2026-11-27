'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { insightSources, insightsSection, type CityInsights, type UnitStat } from '@/data/insights'

const BROWN = '#3B2417' // the one colour of this section
const inr = (n: number) => n.toLocaleString('en-IN')

/* Counts up to its value once, when it scrolls into view. SSR renders the final
   number (no-JS and reduced motion keep it); the effect only rewrites the text. */
function CountUp({ value, prefix = '' }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1100, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          el.textContent = prefix + inr(Math.round(value * eased))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, prefix])
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {inr(value)}
    </span>
  )
}

const Change = ({ yoy }: { yoy: number }) => (
  <span className="text-[13px] font-semibold whitespace-nowrap">
    {yoy >= 0 ? '▲' : '▼'} {yoy > 0 ? '+' : ''}
    {yoy}% y-o-y
  </span>
)

/* Average price over four Q3s — one brown line, every point labelled.
   Drawn at the figure's real width (1 unit = 1px), so labels stay readable on
   phones instead of shrinking with a fixed viewBox. */
function PriceTrend({ data, city }: { data: CityInsights['price']; city: string }) {
  const box = useRef<HTMLElement>(null)
  const [W, setW] = useState(560)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const H = W < 480 ? 170 : 190
  const L = 30
  const R = 34
  const T = 34
  const B = 30
  const min = Math.min(...data.map((d) => d.value)) * 0.9
  const max = Math.max(...data.map((d) => d.value)) * 1.03
  const x = (i: number) => L + (i / (data.length - 1)) * (W - L - R)
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B)
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ')

  return (
    <figure ref={box}>
      <span data-draw className="es-draw-unit block">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={`Average price in ${city}: ${data.map((d) => `${d.period} ₹${inr(d.value)} per sq ft`).join(', ')}`}
        >
          <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke={BROWN} strokeWidth="1" strokeDasharray="3 5" />
          <polyline points={pts} pathLength={1} fill="none" stroke={BROWN} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {data.map((d, i) => (
            <g key={d.period}>
              <circle cx={x(i)} cy={y(d.value)} r={i === data.length - 1 ? 6 : 4.5} fill={i === data.length - 1 ? BROWN : '#fff'} stroke={BROWN} strokeWidth="2" />
              <text x={x(i)} y={y(d.value) - 13} textAnchor="middle" fontSize="13" fontWeight="700" fill={BROWN}>
                ₹{inr(d.value)}
              </text>
              <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill={BROWN}>
                {d.period}
              </text>
            </g>
          ))}
        </svg>
      </span>
    </figure>
  )
}

function Stat({ label, stat }: { label: string; stat: UnitStat }) {
  return (
    <div className="rounded-2xl border border-brown p-4">
      <p className="text-[13px] font-semibold">{label}</p>
      <p className="font-heading mt-1 text-[26px] leading-none font-bold md:text-[30px]">
        <CountUp value={stat.units} />
      </p>
      <p className="mt-2">
        <Change yoy={stat.yoy} />
      </p>
    </div>
  )
}

/**
 * City tabs + the active city's panel (only the active city is in the DOM).
 * ARIA tabs pattern; hand-drawn SVG chart; one colour: brown on white.
 */
export default function InsightsPanels({ cities }: { cities: CityInsights[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const c = cities[active]
  const latest = c.price[c.price.length - 1]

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
      <div role="tablist" aria-label="City" className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
        {cities.map((city, i) => (
          <button
            key={city.city}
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
              'min-h-11 shrink-0 rounded-full border border-brown px-5 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none',
              i === active ? 'bg-brown text-white' : 'bg-white text-brown'
            )}
          >
            {city.city}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} key={c.city} className="es-panel-in mt-8 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
        {/* Photo */}
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-brown">
            <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="es-kenburns object-cover" />
            <span className="font-heading absolute bottom-4 left-4 rounded-full border border-brown bg-white px-4 py-1.5 text-[18px] font-bold">{c.city}</span>
          </div>
          <figcaption className="mt-2 text-[12px]">
            Photo:{' '}
            <a href={c.photo.creditUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {c.photo.credit}
            </a>
          </figcaption>
        </figure>

        {/* Numbers */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="text-[13px] font-semibold">Average price, {insightsSection.period}</p>
              <p className="font-heading mt-1 text-[44px] leading-none font-bold md:text-[56px]">
                <CountUp value={latest.value} prefix="₹" />
                <span className="ml-1 font-sans text-[16px] font-semibold md:text-[18px]">/ sq ft</span>
              </p>
            </div>
            <span className="rounded-full border border-brown px-3 py-1">
              <Change yoy={c.priceYoy} />
            </span>
          </div>

          <div className="mt-4">
            <PriceTrend data={c.price} city={c.city} />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 md:gap-3">
            <Stat label="Homes sold" stat={c.sold} />
            <Stat label="New launches" stat={c.launched} />
            <Stat label="Unsold homes" stat={c.unsold} />
          </div>
          <p className="mt-2 text-[12px]">Units in {insightsSection.period}; unsold = launched homes still available at quarter end.</p>

          <div className="mt-6">
            <p className="text-[13px] font-semibold tracking-[0.12em] uppercase">What’s changing nearby</p>
            <ul className="mt-3 flex flex-col">
              {c.drivers.map((d) => (
                <li key={d.name} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 border-t border-brown py-3 first:border-t-0 first:pt-0">
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-[17px] leading-snug font-bold">{d.name}</p>
                    <p className="text-[14px] leading-relaxed">
                      {d.note}{' '}
                      <a href={d.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[12px] underline underline-offset-2">
                        {d.sourceTitle}, {d.date}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-brown px-2.5 py-0.5 text-[12px] font-semibold">{d.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sources */}
      <p className="mt-8 border-t border-brown pt-4 text-[12px] leading-relaxed">
        Sources:{' '}
        <a href={insightSources.q3_2026.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {insightSources.q3_2026.title}
        </a>{' '}
        ({insightSources.q3_2026.date}) for Q3 2026 prices, sales, launches and unsold homes;{' '}
        <a href={insightSources.q3_2025.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {insightSources.q3_2025.title}
        </a>{' '}
        for Q3 2025 prices;{' '}
        <a href={insightSources.q3_2024.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {insightSources.q3_2024.title}
        </a>{' '}
        ({insightSources.q3_2024.date}) for Q3 2023–24 prices. Prices are ANAROCK’s average base selling price. Past growth does not guarantee future returns.
      </p>

      <Link href="/insights" className="group mt-6 inline-flex min-h-6 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
        {insightsSection.bottomLink(c.city)}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
      </Link>
    </>
  )
}
