'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { icons, ArrowRight, type LucideIcon } from 'lucide-react'
import type { CategoryNavItem } from '@/data/nav'
import { EASE_REVEAL } from './useScrollState'

function linkIcon(name?: string): LucideIcon | null {
  if (!name) return null
  return (icons as Record<string, LucideIcon>)[name] ?? null
}

interface MegaMenuProps {
  item: CategoryNavItem
  onNavigate: () => void
}

export default function MegaMenu({ item, onNavigate }: MegaMenuProps) {
  const reduced = useReducedMotion()
  if (!item.columns) return null

  return (
    <motion.div
      id={`mega-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
      role="region"
      aria-label={`${item.label} menu`}
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 8 }}
      transition={{ duration: reduced ? 0.1 : 0.3, ease: EASE_REVEAL }}
      className="absolute left-0 right-0 top-full pt-2"
    >
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="rounded-[20px] bg-white shadow-[0_12px_32px_rgba(59,38,24,0.1)] border border-soil-200/60 p-8 flex gap-10">
          <div className="flex-1 grid gap-10 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {item.columns.map((col, ci) => (
              <div key={ci}>
                {col.heading && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                    {col.heading}
                  </p>
                )}
                <ul className="flex flex-col gap-0.5">
                  {col.links.map((link) => {
                    const Icon = linkIcon(link.icon)
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={onNavigate}
                          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-mist transition-colors"
                        >
                          {Icon && (
                            <span className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                              <Icon className="w-4 h-4 text-green-700" aria-hidden />
                            </span>
                          )}
                          <span className="text-[15px] font-medium text-ink group-hover:text-green-700 transition-colors">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          {item.promo && (
            <div className="w-64 shrink-0 rounded-2xl bg-green-50 p-6 flex flex-col">
              <p className="font-heading text-lg font-bold text-green-900 mb-2 leading-snug">
                {item.promo.title}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-5">
                {item.promo.description}
              </p>
              <Link
                href={item.promo.href}
                onClick={onNavigate}
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-900 transition-colors"
              >
                {item.promo.cta}
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
