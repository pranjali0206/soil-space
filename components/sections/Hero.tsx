import CinematicVideo from '@/components/media/CinematicVideo'
import HeroSearchCard from '@/components/sections/HeroSearchCard'
import { LegalReviewTag } from '@/components/ui/SampleTag'
import { hero } from '@/data/search'

/* Brown panel with a curved right edge, plus a thin burgundy accent sliver along
   the curve (viewBox 0–100, stretched to the hero). Flat fills only. */
const PANEL = 'M0 0 H56 C48 28 42 62 47 100 H0 Z'
const ACCENT = 'M56 0 H59 C51 28 45 62 50 100 H47 C42 62 48 28 56 0 Z'

/**
 * Brief §7.2 — hero, Cars24-style split.
 * Desktop: the film fills the hero; a solid brown panel with a curved edge sits
 * over its left side carrying the headline in white; the offer card floats on
 * the right and overlaps into the next section.
 * Phones: brown headline block → film → card overlapping the film's bottom.
 * Server component; the film and the card are the only client islands.
 */
export default function Hero() {
  const film = hero.media
  const words = hero.headline.split(' ')

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate bg-white pt-[72px]">
      <div className="relative flex flex-col lg:block lg:h-[clamp(560px,72vh,680px)]">
        {/* Brown panel + headline */}
        <div className="relative z-10 bg-brown lg:pointer-events-none lg:absolute lg:inset-0 lg:bg-transparent">
          <svg aria-hidden="true" className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={PANEL} className="fill-brown" />
            <path d={ACCENT} className="fill-burgundy" />
          </svg>

          <div className="relative mx-auto max-w-[1320px] px-5 pt-10 pb-12 md:px-8 lg:flex lg:h-full lg:items-center lg:py-0">
            <div className="max-w-[560px] text-white lg:pointer-events-auto lg:max-w-[min(580px,39vw)]">
              <p className="es-rise font-heading text-[17px] text-ivory italic md:text-xl">{hero.kicker}</p>

              {/* Word-by-word mask reveal, ≤800ms, CSS only */}
              <h1
                id="hero-title"
                className="font-heading mt-3 text-[clamp(36px,9vw,46px)] leading-[1.04] font-bold tracking-[-0.02em] [text-wrap:balance] md:text-[56px] lg:text-[clamp(42px,3.8vw,60px)]"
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

              <p className="es-rise mt-5 max-w-md text-[15px] leading-relaxed text-ivory md:text-lg" style={{ animationDelay: '0.3s' }}>
                {hero.sub}
              </p>
              <LegalReviewTag className="mt-3" />
            </div>
          </div>
        </div>

        {/* Film — under the headline on phones, filling the hero from lg */}
        <div className="relative aspect-[16/10] overflow-hidden bg-brown lg:absolute lg:inset-0 lg:aspect-auto">
          {film && (
            <CinematicVideo
              sources={film}
              isHero
              fit="cover"
              // keep the pause control clear of the brown panel and the offer card
              pauseClassName="top-3 right-3 bottom-auto lg:top-auto lg:right-auto lg:bottom-5 lg:left-[51%]"
            />
          )}
        </div>

        {/* Offer card — floats over the film on the right, overlapping the next section */}
        <div className="relative z-20 mx-4 -mt-14 sm:mx-auto sm:w-[460px] lg:absolute lg:right-[max(2rem,calc((100%-1320px)/2+2rem))] lg:bottom-0 lg:mx-0 lg:mt-0 lg:w-[420px] lg:translate-y-12">
          <HeroSearchCard title="Unlock your property’s best price" footnote={hero.qualifier} />
        </div>
      </div>
    </section>
  )
}
