'use client'

import { useEffect, useId, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { LifeBuoy, MessageCircle, Phone, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/data/site'
import { SHOW_AI_ASSISTANT } from '@/lib/flags'
import { useChromeVisibility } from './useChromeVisibility'

// Only fetched if the flag is ever switched on (brief §10)
const AssistantDrawer = dynamic(() => import('./AssistantDrawer'), { ssr: false })

/**
 * Brief §7 — one floating help button, bottom right (≥768px; phones use the
 * sticky bar). Opens a warm-glass menu: Talk to an expert · WhatsApp · AI
 * property assistant (the last only when SHOW_AI_ASSISTANT is true).
 * Disclosure pattern; Esc and outside click close. No framer-motion.
 */
export default function FloatingActions() {
  const { pastHero } = useChromeVisibility()
  const [open, setOpen] = useState(false)
  const [assistant, setAssistant] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  // Close the menu if the button hides (scrolling back to the hero) — adjusted during render
  const [prevPast, setPrevPast] = useState(pastHero)
  if (prevPast !== pastHero) {
    setPrevPast(pastHero)
    if (!pastHero && open) setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const item =
    'flex min-h-12 items-center gap-3 rounded-2xl px-3 text-[15px] font-semibold text-ink transition-colors duration-300 hover:bg-bg-warm'

  return (
    <>
      <div
        ref={wrap}
        className={cn(
          'fixed right-6 bottom-6 z-40 hidden flex-col items-end gap-3 transition-[opacity,translate] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:flex',
          pastHero ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        )}
        inert={!pastHero}
      >
        {open && (
          <div id={menuId} role="region" aria-label="Help" className="es-glass es-mega-in w-64 rounded-[24px] p-2">
            <Link href="/contact" className={item} onClick={() => setOpen(false)}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint-peach">
                <Phone className="h-4 w-4 text-terracotta-text" strokeWidth={1.75} aria-hidden="true" />
              </span>
              Talk to an expert
            </Link>
            <a href={site.whatsapp} className={item} onClick={() => setOpen(false)}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint-sage">
                <MessageCircle className="h-4 w-4 text-leaf-deep" strokeWidth={1.75} aria-hidden="true" />
              </span>
              WhatsApp
            </a>
            {SHOW_AI_ASSISTANT && (
              <button
                type="button"
                className={cn(item, 'w-full')}
                onClick={() => {
                  setOpen(false)
                  setAssistant(true)
                }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint-butter">
                  <Sparkles className="h-4 w-4 text-soil" strokeWidth={1.75} aria-hidden="true" />
                </span>
                AI property assistant
              </button>
            )}
          </div>
        )}

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className="es-glass flex h-14 items-center gap-2 rounded-full pr-5 pl-4 text-sm font-semibold text-soil transition-colors duration-300 hover:bg-white"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <LifeBuoy className="h-5 w-5" aria-hidden="true" />}
          Help
        </button>
      </div>

      {SHOW_AI_ASSISTANT && assistant && <AssistantDrawer onClose={() => setAssistant(false)} />}
    </>
  )
}
