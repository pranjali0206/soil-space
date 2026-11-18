'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { whyColumns, whyStatement } from '@/data/trust'
import WordReveal from '@/components/motion/WordReveal'

const EASE = [0.22, 1, 0.36, 1] as const

/* Original line-art icons, 72×72, soil strokes + one green accent each. */
interface IconPath {
  d: string
  accent?: boolean
}

const whyIconPaths: Record<string, IconPath[]> = {
  // clock + house
  Clock: [
    { d: 'M12 36 L36 16 L60 36' },
    { d: 'M18 32 V60 H54 V32' },
    { d: 'M31 60 V46 H41 V60' },
    { d: 'M52 10 a10 10 0 1 1 -0.01 0', accent: true },
    { d: 'M52 14 V20 L56 23', accent: true },
  ],
  // shield + document
  ShieldCheck: [
    { d: 'M20 10 H42 L50 18 V62 H20 Z' },
    { d: 'M42 10 V18 H50' },
    { d: 'M26 30 H42' },
    { d: 'M26 38 H38' },
    { d: 'M46 42 C50 44 56 44 60 42 V52 C60 58 53 62 53 62 C53 62 46 58 46 52 Z', accent: true },
    { d: 'M50 52 L52.5 55 L57 49', accent: true },
  ],
  // price tag + check
  LineChart: [
    { d: 'M38 12 H58 V32 L32 58 L12 38 Z' },
    { d: 'M50 16 a4 4 0 1 1 -0.01 0' },
    { d: 'M24 40 L30 46 L42 30', accent: true },
  ],
  // team / two people
  Users: [
    { d: 'M26 18 a8 8 0 1 1 -0.01 0' },
    { d: 'M12 56 C12 42 40 42 40 56' },
    { d: 'M46 20 a7 7 0 1 1 -0.01 0', accent: true },
    { d: 'M36 56 C38 46 60 46 60 56', accent: true },
  ],
  // lock + rupee
  Lock: [
    { d: 'M20 32 H52 V58 H20 Z' },
    { d: 'M26 32 V24 C26 14 46 14 46 24 V32' },
    { d: 'M31 40 H41', accent: true },
    { d: 'M31 44.5 H41', accent: true },
    { d: 'M33 40 C40 40 40 49 33 49 L40 55', accent: true },
  ],
  // discreet door + key
  Gem: [
    { d: 'M22 60 V12 H50 V60' },
    { d: 'M16 60 H56' },
    { d: 'M43 36 a2 2 0 1 1 -0.01 0' },
    { d: 'M56 42 a6 6 0 1 1 -0.01 0', accent: true },
    { d: 'M56 48 V62', accent: true },
    { d: 'M56 56 H61', accent: true },
  ],
}

function DrawnIcon({ icon }: { icon: string }) {
  const reduced = useReducedMotion()
  const paths = whyIconPaths[icon] ?? whyIconPaths.Clock

  return (
    <svg
      viewBox="0 0 72 72"
      width={72}
      height={72}
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      {paths.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke={p.accent ? '#3E7B4F' : '#5B3A29'}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={reduced ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.9,
            delay: 0.15 + i * 0.08,
            ease: EASE,
          }}
        />
      ))}
    </svg>
  )
}

export default function TrustWhy() {
  return (
    <section className="bg-white py-16 md:py-28" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        {/* Intro — heading + small text */}
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <motion.p
            className="mb-5 text-[12px] font-bold tracking-[0.18em] text-green-700 uppercase"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {whyStatement.eyebrow}
          </motion.p>

          <h2
            id="why-title"
            className="font-heading text-[30px] leading-[1.14] font-bold text-soil-900 md:text-[46px]"
          >
            <WordReveal as="span">{whyStatement.heading}</WordReveal>
          </h2>

          <motion.p
            className="mx-auto mt-5 text-[16px] leading-relaxed text-muted md:mt-6 md:text-[17px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            {whyStatement.sub}
          </motion.p>
        </div>

        {/* 6 columns — swipe on mobile, grid from md */}
        <ul className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-12 md:overflow-visible md:pb-0 lg:grid-cols-6">
          {whyColumns.map((col, i) => (
            <motion.li
              key={col.title}
              className="w-[220px] shrink-0 snap-center text-center md:w-auto"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            >
              <DrawnIcon icon={col.icon} />
              <h3 className="mb-1.5 mt-4 text-[16px] font-bold text-ink">
                {col.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {col.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
