import TextRollButton from '@/components/motion/TextRollButton'
import CinematicVideo from '@/components/media/CinematicVideo'
import { finalCta } from '@/data/site'

/* One period of a seamless wave is 1440 units; the path holds two periods so a
   -50% translate loops without a seam (end slope = start slope). */
const WAVE_FRONT = 'M0 50 C180 10 540 10 720 50 S1260 90 1440 50 S1980 10 2160 50 S2700 90 2880 50 V100 H0 Z'
const WAVE_BACK = 'M0 38 C240 4 480 4 720 38 S1200 72 1440 38 S1920 4 2160 38 S2640 72 2880 38 V100 H0 Z'

/**
 * Brief §7.18 — Final CTA, one of the page's four decision points: "Your next
 * chapter starts today." with two magnetic buttons.
 * On white: a hairline "land plot" grid floor recedes behind the buttons, and a
 * soft two-layer cream wave closes the section just above the footer. Both are
 * contained to this section, flat EARTH SOLID colour, and still under reduced
 * motion. With the V4 film it switches to video + flat brown scrim + white text.
 * Server component. `id="final-cta"` lets the mobile sticky bar step aside.
 */
export default function FinalCTA() {
  const film = finalCta.media
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className={film ? 'relative isolate overflow-hidden bg-brown text-white' : 'es-ivory-fade relative isolate overflow-hidden text-brown'}
    >
      {film ? (
        <>
          <CinematicVideo sources={film} className="-z-10" />
          <div className="es-scrim -z-[5]" aria-hidden="true" />
        </>
      ) : (
        <>
          {/* Retro grid — hairline floor, faded toward the horizon */}
          <div className="es-retro-grid -z-10" aria-hidden="true">
            <div className="es-retro-grid-plane" />
          </div>
          {/* Soft wave band — sits on the section's bottom edge, above the footer */}
          <div className="es-wave-band -z-[5] h-20 md:h-28" aria-hidden="true">
            <svg className="es-wave es-wave-back" viewBox="0 0 2880 100" preserveAspectRatio="none">
              <path d={WAVE_BACK} className="fill-hairline" />
            </svg>
            <svg className="es-wave es-wave-front" viewBox="0 0 2880 100" preserveAspectRatio="none">
              <path d={WAVE_FRONT} className="fill-ivory" />
            </svg>
          </div>
        </>
      )}

      <div className="mx-auto max-w-[1320px] px-4 pt-24 pb-32 text-center md:px-8 md:pt-40 md:pb-48">
        <p className={`text-[12px] font-semibold tracking-[0.14em] uppercase ${film ? 'text-ivory' : 'text-olive'}`} data-reveal>
          {finalCta.eyebrow}
        </p>
        <h2
          id="final-cta-heading"
          data-reveal
          className={`font-heading mx-auto mt-5 max-w-4xl text-[40px] leading-[1.04] font-bold md:text-[72px] lg:text-[84px] ${film ? '' : 'es-sparkle es-sparkle-center'}`}
        >
          {finalCta.heading}
        </h2>
        <p className={`mx-auto mt-5 max-w-xl text-base md:text-lg ${film ? 'text-white' : 'text-ink-muted'}`} data-reveal>
          {finalCta.sub}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" data-reveal>
          <TextRollButton href={finalCta.primary.href} size="lg" arrow magnetic>
            {finalCta.primary.label}
          </TextRollButton>
          <TextRollButton href={finalCta.secondary.href} size="lg" variant={film ? 'outline-white' : 'outline-brown'} magnetic>
            {finalCta.secondary.label}
          </TextRollButton>
        </div>
      </div>
    </section>
  )
}
