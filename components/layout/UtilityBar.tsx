'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { utilityBar } from '@/data/nav'
import { cn } from '@/lib/utils'

export default function UtilityBar() {
  const [city, setCity] = useState(utilityBar.defaultCity)
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="h-8 bg-green-900 text-white text-[13px]">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 h-full flex items-center justify-between">
        <div ref={wrapRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className="flex min-h-6 items-center gap-1 px-2 -mx-2 py-1 -my-1 font-medium hover:text-green-100 transition-colors cursor-pointer"
          >
            {city}
            <ChevronDown
              className={cn('w-3.5 h-3.5 transition-transform duration-200', open && 'rotate-180')}
            />
          </button>

          <AnimatePresence>
            {open && (
              <motion.ul
                role="listbox"
                aria-label="Select city"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
                className="absolute left-0 top-full mt-1.5 z-50 min-w-40 rounded-xl bg-white py-1.5 shadow-[0_12px_32px_rgba(59,38,24,0.1)] border border-soil-200"
              >
                {utilityBar.cities.map((c) => (
                  <li key={c}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={c === city}
                      onClick={() => {
                        setCity(c)
                        setOpen(false)
                      }}
                      className={cn(
                        'w-full text-left px-3.5 py-1.5 text-[13px] cursor-pointer transition-colors',
                        c === city
                          ? 'text-green-700 font-semibold bg-green-50'
                          : 'text-ink hover:bg-mist'
                      )}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/contact"
            className="hidden sm:inline font-medium hover:text-green-100 transition-colors"
          >
            {utilityBar.expertLabel}
          </a>
          <a
            href={`tel:${utilityBar.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 hover:text-green-100 transition-colors"
          >
            <Phone className="w-3 h-3" aria-hidden />
            <span className="tabular-nums">{utilityBar.phone}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
