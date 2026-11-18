'use client'

import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'
import { Home, TrendingUp, Gem } from 'lucide-react'
import { cn } from '@/lib/utils'
import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'
import { tiers, tiersSectionTitle, type Tier } from '@/data/tiers'
import { useMediaQuery } from '@/components/motion/useMediaQuery'

const tierIcons = { silver: Home, gold: TrendingUp, platinum: Gem } as const

const tierStyles: Record<Tier['id'], { card: string; overline: string; divider: string; body: string }> = {
  silver: {
    card: 'bg-soil-50 border border-soil-200 text-ink',
    overline: 'text-soil-500',
    divider: 'border-soil-200',
    body: 'text-muted',
  },
  gold: {
    card: 'bg-green-50 border border-green-100 text-ink',
    overline: 'text-green-700',
    divider: 'border-green-100',
    body: 'text-muted',
  },
  platinum: {
    card: 'bg-soil-900 text-white',
    overline: 'text-marigold',
    divider: 'border-marigold/40',
    body: 'text-white/70',
  },
}

function useDesktop() {
  return useMediaQuery('(min-width: 768px)')
}

function TierCard({
  tier,
  index,
  total,
  progress,
  stacked,
}: {
  tier: Tier
  index: number
  total: number
  progress: MotionValue<number>
  stacked: boolean
}) {
  const styles = tierStyles[tier.id]
  const Icon = tierIcons[tier.id]

  // As later cards arrive, this card settles back: scale toward its target and dim slightly.
  const targetScale = 1 - (total - 1 - index) * 0.05
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  const dim = useTransform(progress, [index / total, 1], [1, index === total - 1 ? 1 : 0.75])

  return (
    <div
      className={cn('md:sticky', stacked ? '' : 'static')}
      style={stacked ? { top: `${110 + index * 26}px`, zIndex: index + 1 } : undefined}
    >
      <motion.article
        style={stacked ? { scale, opacity: dim } : undefined}
        className={cn(
          'relative overflow-hidden rounded-[24px] p-8 md:min-h-[420px] md:p-14',
          'shadow-[0_4px_20px_rgba(59,38,24,0.06)] origin-top',
          styles.card
        )}
        aria-label={`${tier.name} tier`}
      >
        {tier.id === 'platinum' && <LightSweep />}

        <div className="relative grid gap-8 md:grid-cols-2 md:gap-14">
          {/* Left: identity */}
          <div>
            <p
              className={cn(
                'mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]',
                styles.overline
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tier.name}
            </p>
            <h3 className="font-heading text-[28px] leading-tight font-bold md:text-[36px]">
              {tier.tagline}
            </h3>
          </div>

          {/* Right: details */}
          <div className="flex flex-col justify-center gap-5">
            <p className="text-2xl font-bold tabular-nums md:text-3xl">{tier.range}</p>
            <div className={cn('border-t pt-5', styles.divider)}>
              <p className={cn('text-base leading-relaxed', styles.body)}>{tier.types}</p>
              <p className={cn('mt-2 text-base font-medium', tier.id === 'platinum' ? 'text-white/90' : 'text-ink')}>
                {tier.service}
              </p>
            </div>
            {tier.cta && (
              <div className="mt-2">
                <TextRollButton variant="white" href={tier.cta.href} arrow>
                  {tier.cta.label}
                </TextRollButton>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

/** One-time soft light sweep across the Platinum card */
function LightSweep() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      initial={{ left: '-40%' }}
      whileInView={{ left: '120%' }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export default function TierCards() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const desktop = useDesktop()
  const stacked = desktop && !reduced

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section className="bg-white py-16 md:py-28" aria-labelledby="tiers-title">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <WordReveal
          as="h2"
          id="tiers-title"
          className="font-heading mx-auto mb-14 max-w-2xl text-center text-[28px] font-bold text-soil-900 md:mb-20 md:text-[44px]"
        >
          {tiersSectionTitle}
        </WordReveal>

        <div ref={containerRef} className="relative flex flex-col gap-6 md:gap-10 md:pb-[10vh]">
          {tiers.map((tier, i) => (
            <TierCard
              key={tier.id}
              tier={tier}
              index={i}
              total={tiers.length}
              progress={scrollYProgress}
              stacked={stacked}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
