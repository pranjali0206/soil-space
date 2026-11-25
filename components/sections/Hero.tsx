import HeroSearchCard from '@/components/sections/HeroSearchCard'
import CinematicVideo from '@/components/media/CinematicVideo'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import { cn } from '@/lib/utils'
import { hero } from '@/data/search'

/**
 * Brief §7.2 — cinematic hero. A server component: the headline, subhead and
 * kicker are in the HTML and animate with CSS only, so they paint before any
 * JavaScript arrives. The only client islands are the search card and, once
 * it exists, the background film. Without a film it is a white → ivory → white
 * fade with dark brown text; over a film the text turns white on a flat brown wash.
 */
export default function Hero() {
  const words = hero.headline.split(' ')
  const film = hero.media

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={cn(
        'relative isolate overflow-hidden pt-[92px] pb-24 md:pt-36 md:pb-32 lg:flex lg:min-h-[max(92vh,720px)] lg:items-center lg:pt-28',
        film ? 'bg-brown' : 'es-ivory-band'
      )}
    >
      {film && (
        <>
          {/* Settles 1.08 → 1.0, then drifts slowly on desktop (data-parallax, GSAP) */}
          <div className="absolute inset-0 -z-10" data-parallax="0.12">
            <div className="es-settle absolute inset-0">
              <CinematicVideo sources={film} isHero />
            </div>
          </div>
          <div className="es-scrim -z-[5]" aria-hidden="true" />
        </>
      )}

      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-6 px-4 md:gap-10 md:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div className={film ? 'text-white' : 'text-brown'}>
          <p className={cn('es-rise font-heading text-[17px] italic md:text-xl', film ? 'text-ivory' : 'text-burgundy')}>{hero.kicker}</p>

          {/* Word-by-word mask reveal, ≤800ms, CSS only */}
          <h1
            id="hero-title"
            className="font-heading mt-2 text-[clamp(38px,10.5vw,44px)] leading-[1.04] font-bold tracking-[-0.02em] md:mt-4 md:text-[60px] lg:text-[clamp(64px,5.4vw,80px)] lg:leading-[1.02]"
          >
            <span className="sr-only">{hero.headline}</span>
            <span aria-hidden="true">
              {words.map((word, i) => (
                <span key={i}>
                  {i > 0 && ' '}
                  <span className="es-mask">
                    <span style={{ animationDelay: `${0.05 + i * 0.05}s` }}>{word}</span>
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <p
            className={cn('es-rise mt-3 max-w-xl text-[15px] leading-relaxed md:mt-6 md:text-lg', film ? 'text-white' : 'text-ink-muted')}
            style={{ animationDelay: '0.3s' }}
          >
            {hero.sub}
          </p>
          <LegalReviewTag className="mt-3" />
        </div>

        <div className="es-fade-up w-full lg:max-w-[460px] lg:justify-self-end" style={{ animationDelay: '0.25s' }}>
          <HeroSearchCard />
          {/* Solid brown, so it reads the same over white, ivory or any video frame */}
          <p className="mt-3 rounded-2xl bg-brown px-4 py-3 text-[13px] leading-relaxed text-ivory">
            {hero.qualifier}
          </p>
        </div>
      </div>
    </section>
  )
}
