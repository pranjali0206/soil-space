'use client'

import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site, footerColumns } from '@/data/site'

const EASE = [0.22, 1, 0.36, 1] as const

interface FooterProps {
  /** true when mounted inside FooterReveal: fixed behind the page content */
  reveal?: boolean
}

/** §5.17 — soil-900 footer with the huge "Rooted in trust." tagline */
const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  { reveal = false },
  ref
) {
  const reduced = useReducedMotion()
  const letters = site.tagline.split('')

  return (
    <footer
      ref={ref}
      className={cn(
        'bg-soil-900 text-soil-200',
        reveal ? 'fixed inset-x-0 bottom-0 z-0' : 'relative'
      )}
    >
      <div className="mx-auto max-w-[1240px] px-4 pt-16 md:px-8 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(6,1fr)]">
          {/* Contact block */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="font-heading text-2xl font-bold text-white">
              {site.brand}
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="inline-flex min-h-6 items-center gap-2.5 py-0.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-6 items-center gap-2.5 py-0.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  className="inline-flex min-h-6 items-center gap-2.5 py-0.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={`Footer — ${col.heading}`}>
              <p className="text-sm font-semibold text-white">{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-snug text-soil-200/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-12 text-xs text-soil-200/60">{site.rera}</p>

        <div className="mt-6 border-t border-white/10" />

        {/* Huge tagline */}
        <p className="font-heading mt-8 select-none whitespace-nowrap text-center text-[clamp(40px,11.5vw,148px)] font-bold leading-none text-white/10">
          <span className="sr-only">{site.tagline}</span>
          {reduced ? (
            <span aria-hidden="true">{site.tagline}</span>
          ) : (
            letters.map((char, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: i * 0.035, ease: EASE }}
                >
                  {char === ' ' ? ' ' : char}
                </motion.span>
              </span>
            ))
          )}
        </p>

        <p className="pb-6 pt-4 text-center text-xs text-soil-200/50">
          © {new Date().getFullYear()} {site.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  )
})

export default Footer

/**
 * Reveal-footer wrapper: the page content scrolls up to uncover the fixed
 * footer underneath. Falls back to a static footer until measured or under
 * reduced motion.
 */
export function FooterReveal({ children }: { children: ReactNode }) {
  const footerRef = useRef<HTMLElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = footerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fixed = !reduced && height !== null

  return (
    <>
      <div
        className="relative z-10 bg-white"
        style={fixed ? { marginBottom: height } : undefined}
      >
        {children}
      </div>
      <Footer ref={footerRef} reveal={fixed} />
    </>
  )
}
