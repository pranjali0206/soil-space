import Image from 'next/image'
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
          'relative grid overflow-hidden rounded-[28px] md:min-h-[440px] md:grid-cols-[1.05fr_0.95fr]',
          dark ? 'bg-brown text-white' : 'border border-hairline bg-white text-ink shadow-card'
        )}
      >
        {/* Photo — on top on phones, filling the right half from md */}
        <div data-clip className="relative aspect-[16/10] md:order-2 md:aspect-auto">
          <Image
            src={tier.image}
            alt={tier.imageAlt}
            fill
            sizes="(min-width: 1320px) 600px, (min-width: 768px) 46vw, 100vw"
            className="object-cover"
          />
          <span
            className={cn(
              'absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold',
              dark ? 'bg-brown text-ivory' : 'bg-white text-ink-muted'
            )}
          >
            {tier.imageNote}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center gap-6 p-7 md:order-1 md:p-12">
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
            <h3 className={cn('font-heading text-[28px] leading-[1.1] font-bold md:text-[38px]', dark ? 'text-white' : 'text-brown')}>
              {tier.tagline}
            </h3>
            {tier.privacyLine && <p className="mt-4 text-[13px] font-semibold tracking-[0.14em] text-ivory uppercase">{tier.privacyLine}</p>}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className={cn('text-2xl font-bold tabular-nums md:text-3xl', dark ? 'text-white' : 'text-brown')}>{tier.range}</p>
              <SampleTag className={dark ? 'border-ivory bg-brown text-ivory' : undefined} />
            </div>
            <div className={cn('mt-5 border-t pt-5', dark ? 'border-brown-line' : 'border-hairline')}>
              <p className={cn('text-base leading-relaxed', dark ? 'text-ivory' : 'text-ink-muted')}>{tier.types}</p>
              <p className={cn('mt-2 text-base font-semibold', dark ? 'text-white' : 'text-ink')}>{tier.service}</p>
            </div>
          </div>

          {tier.cta && (
            <div>
              {/* Premium CTA — ivory outline on dark brown, Platinum only (brief §6) */}
              <TextRollButton variant="outline-ivory" href={tier.cta.href} arrow>
                {tier.cta.label}
              </TextRollButton>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}

/**
 * Brief §7.11 — Choose your space: Silver · Gold · Platinum as sticky stacked
 * cards, each an editorial split: details on the left, an atmosphere photo on
 * the right (on top on phones), with a small visible "Illustrative" / "AI-
 * generated" note so no photo reads as an actual listing. Silver and Gold are
 * white with hairlines; Platinum is solid dark brown with ivory. Server
 * component + a small depth scene.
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
