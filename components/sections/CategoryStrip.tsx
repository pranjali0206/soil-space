'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { categoryTabs, categoryStripIntro } from '@/data/categories'

const EASE = [0.22, 1, 0.36, 1] as const

/** Curved shoulder piece sitting on the panel's top corners (Cars24 pattern) */
function Shoulder({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn(
        'absolute -top-[39px] hidden h-10 w-10 text-white md:block',
        side === 'left' ? 'left-0 -scale-x-100' : 'right-0'
      )}
    >
      {/* concave quarter-curve filled with white, flowing into the panel */}
      <path d="M40 40 L0 40 C24 40 40 24 40 0 Z" fill="currentColor" />
    </svg>
  )
}

/** §5.3 — category tab strip rising out of the hero */
export default function CategoryStrip() {
  const reduced = useReducedMotion()

  return (
    <div id="category-strip" className="relative z-10 -mt-32 px-4 md:-mt-[120px] md:px-8">
      <nav
        aria-labelledby="category-strip-heading"
        className="relative mx-auto max-w-[1100px] rounded-b-3xl rounded-t-none bg-white shadow-[0_16px_48px_rgba(59,38,24,0.12)]"
      >
        <Shoulder side="left" />
        <Shoulder side="right" />
        {/* flat top edge */}
        <div className="absolute inset-x-0 -top-px h-px bg-white" aria-hidden="true" />

        <motion.div
          className="px-5 pt-8 text-center md:px-10 md:pt-10"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2
            id="category-strip-heading"
            className="font-heading text-[26px] leading-tight font-bold text-soil-900 md:text-[34px]"
          >
            {categoryStripIntro.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
            {categoryStripIntro.sub}
          </p>
          <div
            className="mx-auto mt-7 h-px w-full max-w-3xl bg-soil-200"
            aria-hidden="true"
          />
        </motion.div>

        <ul
          className={cn(
            'flex items-stretch gap-1 overflow-x-auto px-3 py-5 md:grid md:grid-cols-8 md:gap-0 md:px-4 md:py-6',
            'snap-x snap-mandatory md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            '[mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] md:[mask-image:none]'
          )}
        >
          {categoryTabs.map((tab, i) => {
            const isActive = tab.id === 'home'
            return (
              <motion.li
                key={tab.id}
                className="shrink-0 snap-start"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: reduced ? 0 : 1.2 + i * 0.06,
                  ease: EASE,
                }}
              >
                <Link
                  href={tab.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex w-[88px] flex-col items-center gap-2 rounded-2xl px-1 py-2 md:w-auto"
                >
                  <motion.span
                    className="relative block"
                    whileHover={
                      reduced ? undefined : { y: -4, rotate: -2 }
                    }
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  >
                    <Image
                      src={tab.icon}
                      alt=""
                      width={128}
                      height={128}
                      priority={i < 8}
                      className="h-[56px] w-[56px] object-contain md:h-[60px] md:w-[60px]"
                    />
                    {tab.badge && (
                      <span className="absolute -top-1 -right-2 rounded-full bg-marigold px-1.5 py-px text-[9px] font-bold text-soil-900 shadow-sm">
                        {tab.badge}
                      </span>
                    )}
                  </motion.span>

                  <span
                    className={cn(
                      'relative pb-1.5 text-center text-[13px] leading-tight font-semibold transition-colors duration-200 md:text-[15px]',
                      isActive ? 'text-green-700' : 'text-ink group-hover:text-green-700'
                    )}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="category-underline"
                        className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-terracotta"
                      />
                    )}
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
