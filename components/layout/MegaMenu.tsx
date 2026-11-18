'use client'

import Link from 'next/link'
import { forwardRef } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building,
  Building2,
  Calculator,
  Clock,
  FileCheck,
  FileSearch,
  Gem,
  Globe,
  Home,
  Landmark,
  LandPlot,
  ListChecks,
  PanelsTopLeft,
  PieChart,
  Receipt,
  Rocket,
  Sparkles,
  Stamp,
  Store,
  TrendingUp,
  Vault,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import type { HeaderMenu } from '@/data/nav'
import { cn } from '@/lib/utils'

/*
 * Explicit icon map. The previous version looked names up in lucide's full
 * `icons` export, which drags every icon in the library into the bundle.
 */
const ICONS: Record<string, LucideIcon> = {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building,
  Building2,
  Calculator,
  Clock,
  FileCheck,
  FileSearch,
  Gem,
  Globe,
  Home,
  Landmark,
  LandPlot,
  ListChecks,
  PanelsTopLeft,
  PieChart,
  Receipt,
  Rocket,
  Sparkles,
  Stamp,
  Store,
  TrendingUp,
  Vault,
  Warehouse,
}

const TINT = {
  peach: 'bg-tint-peach',
  sage: 'bg-tint-sage',
  butter: 'bg-tint-butter',
} as const

interface MegaMenuProps {
  menu: HeaderMenu
  id: string
  labelledBy: string
  onNavigate: () => void
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void
}

/**
 * Brief §7.1 — a mega-menu panel: link columns on the left, a featured card on
 * the right. Opens with a soft fade and 12px rise (CSS, `es-mega-in`).
 * Disclosure pattern: the trigger is a button with aria-expanded/aria-controls,
 * the panel is a labelled region of ordinary links.
 */
const MegaMenu = forwardRef<HTMLDivElement, MegaMenuProps>(function MegaMenu(
  { menu, id, labelledBy, onNavigate, onKeyDown },
  ref
) {
  return (
    <div
      ref={ref}
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      onKeyDown={onKeyDown}
      className="es-mega-in absolute inset-x-0 top-full pt-3"
    >
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="flex gap-8 rounded-[28px] border border-hairline bg-white p-8 text-ink shadow-lifted">
          <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-6">
            {menu.columns.map((col, ci) => (
              <div key={ci}>
                {col.heading && (
                  <p className="mb-3 px-3 text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                    {col.heading}
                  </p>
                )}
                <ul className="flex flex-col gap-0.5">
                  {col.links.map((link) => {
                    const Icon = link.icon ? ICONS[link.icon] : undefined
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={onNavigate}
                          data-mega-link
                          className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-300 hover:bg-bg-warm focus-visible:bg-bg-warm"
                        >
                          {Icon && (
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-tint-sage transition-colors duration-300 group-hover:bg-tint-peach">
                              <Icon className="h-4 w-4 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
                            </span>
                          )}
                          <span className="flex flex-col">
                            <span className="text-[15px] font-semibold text-ink transition-colors duration-300 group-hover:text-terracotta-text">
                              {link.label}
                            </span>
                            {link.hint && <span className="text-[13px] leading-snug text-ink-muted">{link.hint}</span>}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured card */}
          <div
            className={cn(
              'relative isolate flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[24px] p-6',
              TINT[menu.feature.tint]
            )}
          >
            <div className="es-glow opacity-70" aria-hidden="true" />
            <p className="relative text-[12px] font-semibold tracking-[0.14em] text-soil uppercase">
              {menu.feature.eyebrow}
            </p>
            <p className="font-heading relative mt-3 text-[22px] leading-[1.15] font-bold text-soil">
              {menu.feature.title}
            </p>
            <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">{menu.feature.description}</p>
            <Link
              href={menu.feature.href}
              onClick={onNavigate}
              data-mega-link
              className="group relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-terracotta-text"
            >
              {menu.feature.cta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
})

export default MegaMenu
