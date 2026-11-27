import { Award, Droplets, TreePine, type LucideIcon } from 'lucide-react'
import CinematicVideo from '@/components/media/CinematicVideo'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import ScrollLit from './ScrollLit'
import { consciousCommitment as copy } from '@/data/site'

const iconMap: Record<string, LucideIcon> = { TreePine, Award, Droplets }

// Unlit words: 3.5:1 on ivory (passes AA for the large text used here). Lit: brown, 13.3:1.
const DIM = '#8F7F6F'
const LIT = '#3B2417'

/** Deterministic pseudo-random — no hydration mismatch */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}

const leaves = Array.from({ length: 10 }, (_, i) => ({
  left: 4 + seeded(i, 1) * 92,
  size: 12 + seeded(i, 2) * 10,
  dur: 18 + seeded(i, 3) * 12,
  delay: seeded(i, 4) * 16,
  opacity: 0.18 + seeded(i, 5) * 0.16,
  drift: -30 + seeded(i, 6) * 60,
}))

/**
 * Brief §7.16 — Conscious Commitment on the ivory band. Scroll-lit text,
 * tree per deal / Green Property badge / soil and water data (all with Legal
 * review tags until proof exists), slow drifting leaves on desktop, and the
 * V3 film once it exists. Server component; ScrollLit is the only client code.
 */
export default function ConsciousCommitment() {
  const words = copy.paragraph.split(' ')

  return (
    <section aria-labelledby="commitment-heading" className="es-ivory-band relative isolate overflow-hidden">

      {/* Drifting leaves — desktop only, CSS only */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {leaves.map((l, i) => (
          <span
            key={i}
            className="es-leaf absolute -bottom-6"
            style={
              {
                left: `${l.left}%`,
                '--leaf-dur': `${l.dur}s`,
                '--leaf-delay': `${l.delay}s`,
                '--leaf-opacity': l.opacity,
                '--leaf-drift': `${l.drift}px`,
              } as React.CSSProperties
            }
          >
            <svg width={l.size} height={l.size} viewBox="0 0 24 24" fill="none">
              <path d="M12 21C7 17 4 12.5 4 8.5C4 5 7 3 12 3C17 3 20 5 20 8.5C20 12.5 17 17 12 21Z" fill="#5D6C20" />
            </svg>
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 py-[72px] md:px-8 md:py-32">
        {copy.media && (
          <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-[32px]">
            <CinematicVideo sources={copy.media} />
          </div>
        )}

        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase" data-reveal>
            {copy.eyebrow}
          </p>
          <h2 id="commitment-heading" className="es-sparkle es-sparkle-center font-heading mt-4 text-[34px] leading-[1.06] font-bold text-brown md:text-[56px]" data-reveal>
            {copy.heading}
          </h2>

          {/* Scroll-lit paragraph — large text, so the dim state still passes 3:1 */}
          <p id="commitment-lit" className="font-heading mx-auto mt-8 max-w-3xl text-[24px] leading-[1.4] font-semibold md:mt-10 md:text-[32px]" style={{ color: LIT }}>
            {words.map((w, i) => (
              <span key={i} data-lit className="transition-colors duration-300 motion-reduce:transition-none">
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 md:mt-16 md:grid-cols-3">
          {copy.points.map((pt, i) => {
            const Icon = iconMap[pt.icon] ?? TreePine
            return (
              <li key={pt.label} data-reveal data-reveal-delay={String(i * 0.08)} className="flex flex-col items-start gap-4 rounded-[28px] border border-hairline bg-white p-6">
                <span data-draw className="flex h-12 w-12 items-center justify-center rounded-2xl bg-olive">
                  <Icon className="h-6 w-6 text-white" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-base leading-snug font-semibold text-ink">{pt.label}</span>
                <LegalReviewTag />
              </li>
            )
          })}
        </ul>
      </div>

      <ScrollLit targetId="commitment-lit" dim={DIM} lit={LIT} />
    </section>
  )
}
