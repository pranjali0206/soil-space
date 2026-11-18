'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { BadgeCheck, Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import { assured } from '@/data/trust'

/**
 * Brief §7.7 — "Earth Spaces Assured" badge whose checklist opens on hover and
 * on tap or focus (iOS doesn't focus buttons on tap, so tap is a click toggle).
 * Disclosure pattern: button[aria-expanded] → region. Esc closes.
 */
export default function AssuredBadge() {
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false) // opened by click/tap: hover-out shouldn't close it
  const wrap = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setPinned(false)
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) {
        setOpen(false)
        setPinned(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div
      ref={wrap}
      className="relative inline-flex flex-col items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => !pinned && setOpen(false)}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) {
          setOpen(false)
          setPinned(false)
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onFocus={() => setOpen(true)}
        onClick={() => {
          // A tap/click pins it open; a second click closes it.
          if (open && pinned) {
            setOpen(false)
            setPinned(false)
          } else {
            setOpen(true)
            setPinned(true)
          }
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-leaf/30 bg-tint-sage py-2 pr-4 pl-2.5 text-sm font-semibold text-leaf-deep transition-colors duration-300 hover:border-leaf"
      >
        <BadgeCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {assured.label}
        <span className="sr-only">— {assured.toggle}</span>
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
      </button>

      <div
        id={id}
        role="region"
        aria-label={assured.label}
        hidden={!open}
        className="es-mega-in absolute top-full z-20 mt-3 w-[min(92vw,380px)] rounded-[24px] border border-hairline bg-white p-5 text-left shadow-lifted"
      >
        <p className="text-sm text-ink-muted">{assured.intro}</p>
        <ul className="mt-3 space-y-2">
          {assured.checks.map((c) => (
            <li key={c} className="flex items-start gap-2 text-sm text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-deep" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
        <LegalReviewTag className="mt-3" />
      </div>
    </div>
  )
}
