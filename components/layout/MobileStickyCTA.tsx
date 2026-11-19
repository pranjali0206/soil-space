'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/data/site'
import { useChromeVisibility } from './useChromeVisibility'

/**
 * Brief §7 — mobile sticky "Get my offer in 24 hrs" bar. Appears after the
 * hero and hides while the Final CTA is on screen. Below 768px only.
 * CSS transition, no framer-motion.
 */
export default function MobileStickyCTA() {
  const { pastHero, atFinal } = useChromeVisibility()
  const visible = pastHero && !atFinal

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden',
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-[110%]'
      )}
      inert={!visible}
    >
      <div className="es-glass flex items-center gap-3 border-t border-hairline px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <Link
          href="/sell"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-terracotta text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
        >
          Get my offer in 24 hrs
        </Link>
        <a
          href={site.whatsapp}
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint-sage text-leaf-deep"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
