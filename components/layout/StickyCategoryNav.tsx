'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { categoryNav } from '@/data/nav'
import { cn } from '@/lib/utils'
import MegaMenu from './MegaMenu'
import { EASE_REVEAL, useScrollState } from './useScrollState'

export default function StickyCategoryNav() {
  const { hidden } = useScrollState()
  const reduced = useReducedMotion()
  const pathname = usePathname()

  const [pastStrip, setPastStrip] = useState(false)
  const [openLabel, setOpenLabel] = useState<string | null>(null)
  const [hoverLabel, setHoverLabel] = useState<string | null>(null)
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement>(null)

  /* visible only after the hero category strip has scrolled past */
  useEffect(() => {
    const strip = document.getElementById('category-strip')
    if (strip) {
      const io = new IntersectionObserver(
        ([entry]) => {
          setPastStrip(!entry.isIntersecting && entry.boundingClientRect.top < 0)
        },
        { threshold: 0 }
      )
      io.observe(strip)
      return () => io.disconnect()
    }
    /* fallback when the strip is not on the page */
    const onScroll = () => setPastStrip(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const visible = pastStrip && !hidden

  const scheduleOpen = useCallback((label: string) => {
    if (openTimer.current) clearTimeout(openTimer.current)
    openTimer.current = setTimeout(() => setOpenLabel(label), 80)
  }, [])

  const cancelOpen = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current)
  }, [])

  const close = useCallback(() => {
    cancelOpen()
    setOpenLabel(null)
  }, [cancelOpen])

  /* escape + click-out */
  useEffect(() => {
    if (!openLabel) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [openLabel, close])

  /* close the menu whenever the bar hides — state adjustment during render
     (the React-recommended replacement for a setState-in-effect sync) */
  const [prevVisible, setPrevVisible] = useState(visible)
  if (prevVisible !== visible) {
    setPrevVisible(visible)
    if (!visible) {
      setOpenLabel(null)
      setHoverLabel(null)
    }
  }

  const activeItem =
    categoryNav.find((i) => i.href !== '/' && pathname.startsWith(i.href))?.label ??
    (pathname === '/' ? 'Home' : null)
  const highlight = hoverLabel ?? openLabel ?? activeItem

  const openItem = categoryNav.find((i) => i.label === openLabel && i.columns)

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          ref={navRef}
          aria-label="Browse categories"
          initial={{ y: -56, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -56, opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.35, ease: EASE_REVEAL }}
          className="fixed top-16 left-0 right-0 z-50 hidden lg:block bg-white border-b border-soil-200/70 shadow-[0_4px_20px_rgba(59,38,24,0.06)]"
          onMouseLeave={() => {
            setHoverLabel(null)
            close()
          }}
        >
          <div className="relative max-w-[1240px] mx-auto px-4 md:px-8">
            <ul className="flex items-center gap-1">
              {categoryNav.map((item) => {
                const hasMenu = !!item.columns
                const isOpen = openLabel === item.label
                const isHighlit = highlight === item.label
                return (
                  <li key={item.label} className="relative">
                    {hasMenu ? (
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-controls={`mega-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
                        onMouseEnter={() => {
                          setHoverLabel(item.label)
                          scheduleOpen(item.label)
                        }}
                        onMouseLeave={cancelOpen}
                        onFocus={() => setHoverLabel(item.label)}
                        onClick={() => (isOpen ? close() : setOpenLabel(item.label))}
                        className={cn(
                          'relative flex items-center gap-1 px-3.5 py-3.5 text-sm font-medium transition-colors cursor-pointer',
                          isHighlit ? 'text-green-700' : 'text-ink hover:text-green-700'
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden
                        />
                        {isHighlit && (
                          <motion.span
                            layoutId="catnav-underline"
                            className="absolute left-2 right-2 bottom-0 h-[3px] rounded-full bg-terracotta"
                            transition={{ duration: reduced ? 0 : 0.3, ease: EASE_REVEAL }}
                          />
                        )}
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onMouseEnter={() => {
                          setHoverLabel(item.label)
                          close()
                        }}
                        onFocus={() => setHoverLabel(item.label)}
                        className={cn(
                          'relative block px-3.5 py-3.5 text-sm font-medium transition-colors',
                          isHighlit ? 'text-green-700' : 'text-ink hover:text-green-700'
                        )}
                      >
                        {item.label}
                        {isHighlit && (
                          <motion.span
                            layoutId="catnav-underline"
                            className="absolute left-2 right-2 bottom-0 h-[3px] rounded-full bg-terracotta"
                            transition={{ duration: reduced ? 0 : 0.3, ease: EASE_REVEAL }}
                          />
                        )}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>

            <AnimatePresence>
              {openItem && <MegaMenu key={openItem.label} item={openItem} onNavigate={close} />}
            </AnimatePresence>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
