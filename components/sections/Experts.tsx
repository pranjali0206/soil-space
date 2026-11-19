import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import ScrollRow from '@/components/ui/ScrollRow'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag from '@/components/ui/SampleTag'
import { experts, expertsSection, type Expert } from '@/data/experts'

const TINTS = ['bg-tint-peach', 'bg-tint-sage', 'bg-tint-butter'] as const

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

function ExpertCard({ expert, index }: { expert: Expert; index: number }) {
  return (
    <article className="group w-[264px] shrink-0 snap-start md:w-[288px]">
      {/* Real team photo only (brief §7.14). Until then an elegant monogram, marked Sample. */}
      <div data-cursor="view" className={cn('relative aspect-[4/5] overflow-hidden rounded-[28px]', TINTS[index % 3])}>
        {expert.photo ? (
          <Image src={expert.photo} alt={`${expert.name}, ${expert.role}`} fill sizes="288px" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center" aria-hidden="true">
            <span className="font-heading flex h-28 w-28 items-center justify-center rounded-full border border-soil/15 bg-white/70 text-[44px] font-bold text-soil">
              {initials(expert.name)}
            </span>
          </div>
        )}
        <SampleTag className="absolute top-4 left-4" />
        {/* Bio — slides up on hover or keyboard focus (desktop) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[calc(100%+12px)] rounded-2xl bg-white/95 p-4 text-sm leading-relaxed text-ink shadow-card transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none md:block">
          {expert.bio}
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-heading text-[22px] font-bold text-soil">{expert.name}</h3>
        <p className="text-sm text-ink-muted">{expert.role}</p>
        <p className="mt-1 text-[13px] text-ink-muted tabular-nums">{expert.reraId}</p>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-ink">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
          <span>
            {expert.cities.join(' · ')} <span className="text-ink-muted">· {expert.areas}</span>
          </span>
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Languages">
          {expert.languages.map((lang) => (
            <li key={lang} className="rounded-full bg-tint-sage px-2.5 py-0.5 text-xs font-semibold text-leaf-deep">
              {lang}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink">
          {expertsSection.dealsLabel}:{' '}
          <span className="font-semibold tabular-nums">{expert.dealsClosed ?? '[XX]'}</span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted md:hidden">{expert.bio}</p>
        {/* Tertiary CTA per card — the brief allows one secondary per section */}
        <TextRollButton href="/contact" variant="link" arrow className="mt-3">
          {expertsSection.bookCall}
        </TextRollButton>
      </div>
    </article>
  )
}

/**
 * Brief §7.14 — Meet our experts. Real team photos only, never AI or stock
 * faces; monogram placeholders marked Sample until they arrive. Server
 * component; the row scroller is the only client part.
 */
export default function Experts() {
  return (
    <section id="experts" aria-labelledby="experts-title" className="bg-white py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{expertsSection.eyebrow}</p>
          <h2 id="experts-title" className="font-heading mt-4 text-[32px] leading-[1.08] font-bold text-soil md:text-[52px]">
            {expertsSection.heading}
          </h2>
          <p className="mt-4 text-base text-ink-muted md:text-lg">{expertsSection.sub}</p>
          <p className="mt-2 text-[13px] text-ink-muted">{expertsSection.sampleNote}</p>
        </div>

        <div className="mt-10 md:mt-12" data-reveal>
          <ScrollRow label="Our experts">
            {experts.map((e, i) => (
              <ExpertCard key={e.name} expert={e} index={i} />
            ))}
          </ScrollRow>
        </div>
      </div>
    </section>
  )
}
