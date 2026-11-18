'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Search, X } from 'lucide-react'
import { mainHeader, categoryNav } from '@/data/nav'
import { cn } from '@/lib/utils'
import { EASE_REVEAL, useScrollState } from './useScrollState'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

function LeafMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      aria-hidden
      fill="none"
    >
      {/* Brief §7.0 — on the first visit per session the seedling draws itself
          here (stem, then leaf outline, then fill; ≤900ms). Pure CSS keyed off
          html[data-intro], set by an inline script before first paint, so the
          hero is never covered and nothing waits on hydration. */}
      <path
        className="es-logo-leaf"
        pathLength={1}
        d="M14 25C14 25 5 18.5 5 11.5C5 6.5 9 3 14 3C14 3 12 8.5 14 14C16 8.5 14 3 14 3C19 3 23 6.5 23 11.5C23 18.5 14 25 14 25Z"
        fill="currentColor"
        fillOpacity="0.9"
        stroke="currentColor"
        strokeWidth="0"
        strokeLinejoin="round"
      />
      <path
        className="es-logo-stem"
        pathLength={1}
        d="M14 25V14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  )
}

interface HeaderProps {
  /** 'transparent' = over a dark hero at top (home); 'solid' = always solid (stub pages) */
  variant?: 'transparent' | 'solid'
}

export default function Header({ variant = 'transparent' }: HeaderProps) {
  const { scrolled, hidden } = useScrollState()
  const reduced = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  const isSolid = variant === 'solid' || scrolled

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60]"
        animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
        transition={{ duration: reduced ? 0 : 0.35, ease: EASE_REVEAL }}
      >
        <div
          className={cn(
            'transition-[background-color,box-shadow,color] duration-300',
            isSolid
              ? 'bg-white text-ink shadow-[0_1px_0_rgba(59,38,24,0.06),0_4px_20px_rgba(59,38,24,0.06)]'
              : 'bg-transparent text-white'
          )}
        >
          <div
            className={cn(
              'max-w-[1240px] mx-auto px-4 md:px-8 flex items-center gap-4 lg:gap-6 transition-[height] duration-300',
              isSolid ? 'h-16' : 'h-[72px]'
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Earth Spaces — home">
              <LeafMark
                className={cn('w-7 h-7', isSolid ? 'text-green-700' : 'text-white')}
              />
              <span className="font-heading text-xl lg:text-[22px] font-bold tracking-tight">
                {mainHeader.brand}
              </span>
            </Link>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div
                className={cn(
                  'flex items-center gap-2.5 w-full rounded-full px-4 py-2.5 text-sm transition-colors duration-300',
                  isSolid
                    ? 'bg-mist border border-soil-200 text-muted'
                    : 'bg-white/15 border border-white/20 text-white/90 backdrop-blur-sm'
                )}
              >
                <Search className="w-4 h-4 shrink-0 opacity-70" aria-hidden />
                <input
                  type="text"
                  placeholder={mainHeader.searchPlaceholder}
                  className={cn(
                    'w-full bg-transparent outline-none text-sm',
                    isSolid
                      ? 'text-ink placeholder:text-muted'
                      : 'text-white placeholder:text-white/70'
                  )}
                  aria-label={mainHeader.searchPlaceholder}
                />
              </div>
            </div>

            <div className="flex-1 md:hidden" />

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-5 shrink-0 ml-auto">
              <Link
                href={mainHeader.nriLink.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isSolid ? 'text-ink hover:text-green-700' : 'text-white/90 hover:text-white'
                )}
              >
                {mainHeader.nriLink.label}
              </Link>
              <Link
                href={mainHeader.login.href}
                className={cn(
                  'text-sm font-semibold rounded-full px-5 py-2 border transition-colors',
                  isSolid
                    ? 'border-soil-200 text-ink hover:border-green-700 hover:text-green-700'
                    : 'border-white/40 text-white hover:bg-white/10'
                )}
              >
                {mainHeader.login.label}
              </Link>
              <Link
                href={mainHeader.primaryCta.href}
                className="relative inline-flex items-center rounded-full bg-terracotta text-white text-sm font-semibold px-5 py-2.5 hover:bg-terracotta-hover active:scale-[0.97] transition-[background-color,transform] duration-200"
              >
                {mainHeader.primaryCta.label}
                <span className="absolute -top-1.5 -right-1 rounded-full bg-marigold text-soil-900 text-[10px] font-bold leading-none px-1.5 py-[3px] shadow-sm">
                  {mainHeader.primaryCta.badge}
                </span>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={cn(
                'lg:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors',
                isSolid ? 'text-ink hover:bg-mist' : 'text-white hover:bg-white/10'
              )}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[80] bg-white flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: EASE_REVEAL }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between h-[72px] px-4 border-b border-soil-200">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <LeafMark className="w-7 h-7 text-green-700" />
                <span className="font-heading text-xl font-bold text-ink tracking-tight">
                  {mainHeader.brand}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center rounded-full text-ink hover:bg-mist"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <Accordion multiple={false} className="w-full">
                {categoryNav.map((item) =>
                  item.columns ? (
                    <AccordionItem key={item.label} value={item.label}>
                      <AccordionTrigger className="text-base font-semibold text-ink py-4">
                        {item.label}
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="flex flex-col gap-1 pb-2">
                          {item.columns.flatMap((col) => col.links).map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="block rounded-lg px-3 py-2.5 text-[15px] text-muted hover:text-green-700 hover:bg-mist transition-colors"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ) : (
                    <div key={item.label} className="border-b">
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block py-4 text-base font-semibold text-ink hover:text-green-700 transition-colors"
                      >
                        {item.label}
                      </Link>
                    </div>
                  )
                )}
              </Accordion>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={mainHeader.primaryCta.href}
                  onClick={() => setMenuOpen(false)}
                  className="relative inline-flex items-center justify-center rounded-full bg-terracotta text-white font-semibold px-6 py-3.5 active:scale-[0.97] transition-transform"
                >
                  {mainHeader.primaryCta.label}
                </Link>
                <Link
                  href={mainHeader.login.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-full border border-soil-200 text-ink font-semibold px-6 py-3.5"
                >
                  {mainHeader.login.label}
                </Link>
                <Link
                  href={mainHeader.nriLink.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-center text-sm font-medium text-muted py-2"
                >
                  {mainHeader.nriLink.label}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
