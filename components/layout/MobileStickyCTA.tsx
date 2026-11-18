'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { site } from '@/data/site'

const EASE = [0.22, 1, 0.36, 1] as const

/** §4.3 — mobile sticky bottom CTA bar, slides up after the hero */
export default function MobileStickyCTA() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.div
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      initial={false}
      animate={{ y: visible ? 0 : '110%' }}
      transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="flex items-center gap-3 border-t border-soil-200 bg-white/95 px-4 pt-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <Link
          href="/sell"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-terracotta text-sm font-semibold text-white transition-transform active:scale-[0.97] motion-reduce:transition-none"
        >
          Get my offer in 24 hrs
        </Link>
        <a
          href={site.whatsapp}
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-500 text-white transition-transform active:scale-[0.97] motion-reduce:transition-none"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  )
}
