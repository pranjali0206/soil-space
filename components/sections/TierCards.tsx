import { Gem, Home, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag from '@/components/ui/SampleTag'
import TierStack from './TierStack'
import { tiers, tiersSection, type Tier } from '@/data/tiers'

const ROOT_ID = 'tiers'
const tierIcons = { silver: Home, gold: TrendingUp, platinum: Gem } as const

function TierCard({ tier, index }: { tier: Tier; index: number }) {
  const Icon = tierIcons[tier.id]
  const dark = tier.id === 'platinum'

  return (
    // Sticky wrapper: each card pins a little lower than the one before
    <div className="md:sticky" style={{ top: `${112 + index * 28}px`, zIndex: index + 1 }}>
      <article
        data-tier-card
        aria-label={`${tier.name} tier`}
        className={cn(
          'relative overflow-hidden rounded-[28px] p-7 md:min-h-[400px] md:p-14',
          dark ? 'bg-brown text-white' : 'border border-hairline bg-white text-ink shadow-card'
        )}
      >
        <div className="relative grid gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <p
              className={cn(
                'mb-4 flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase',
                dark ? 'text-ivory' : 'text-olive'
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {tier.name}
            </p>
            <h3 className={cn('font-heading text-[30px] leading-[1.1] font-bold md:text-[42px]', dark ? 'text-white' : 'text-brown')}>
              {tier.tagline}
            </h3>
            {tier.privacyLine && <p className="mt-5 text-[13px] font-semibold tracking-[0.14em] text-ivory uppercase">{tier.privacyLine}</p>}
          </div>

          <div className="flex flex-col justify-center gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className={cn('text-2xl font-bold tabular-nums md:text-3xl', dark ? 'text-white' : 'text-brown')}>{tier.range}</p>
              <SampleTag className={dark ? 'border-ivory bg-brown text-ivory' : undefined} />
            </div>
            <div className={cn('border-t pt-5', dark ? 'border-brown-line' : 'border-hairline')}>
              <p className={cn('text-base leading-relaxed', dark ? 'text-ivory' : 'text-ink-muted')}>{tier.types}</p>
              <p className={cn('mt-2 text-base font-semibold', dark ? 'text-white' : 'text-ink')}>{tier.service}</p>
            </div>
            {tier.cta && (
              <div className="mt-1">
                {/* Premium CTA — ivory outline on dark brown, Platinum only (brief §6) */}
                <TextRollButton variant="outline-ivory" href={tier.cta.href} arrow>
                  {tier.cta.label}
                </TextRollButton>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

/**
 * Brief §7.11 — Choose your space: Silver · Gold · Platinum as sticky stacked
 * cards. Silver and Gold are white with hairlines; Platinum is solid
 * dark brown with ivory. Server component + a small depth scene.
 */
export default function TierCards() {
  return (
    <section id={ROOT_ID} aria-labelledby="tiers-title" className="bg-white py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{tiersSection.eyebrow}</p>
          <h2 id="tiers-title" className="es-sparkle es-sparkle-center font-heading mt-4 text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]">
            {tiersSection.heading}
          </h2>
          <p className="mt-4 text-base text-ink-muted md:text-lg">{tiersSection.sub}</p>
        </div>

        <div className="relative flex flex-col gap-5 md:gap-10 md:pb-[8vh]">
          {tiers.map((tier, i) => (
            <TierCard key={tier.id} tier={tier} index={i} />
          ))}
        </div>
      </div>
      <TierStack rootId={ROOT_ID} />
    </section>
  )
}
