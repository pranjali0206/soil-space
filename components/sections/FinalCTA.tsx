import TextRollButton from '@/components/motion/TextRollButton'
import CinematicVideo from '@/components/media/CinematicVideo'
import { finalCta } from '@/data/site'

/**
 * Brief §7.18 — Final CTA, one of the page's four decision points: "Your next
 * chapter starts today." with two magnetic buttons. Warm sunrise glow until the
 * V4 film exists; then the film with the espresso scrim and white text.
 * Server component. `id="final-cta"` lets the mobile sticky bar step aside.
 */
export default function FinalCTA() {
  const film = finalCta.media
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className={film ? 'relative isolate overflow-hidden bg-espresso text-white' : 'relative isolate overflow-hidden bg-white text-soil'}
    >
      {film ? (
        <>
          <CinematicVideo sources={film} className="-z-10" />
          <div className="es-scrim -z-[5]" aria-hidden="true" />
        </>
      ) : (
        <div className="es-glow -z-10" aria-hidden="true" />
      )}

      <div className="mx-auto max-w-[1320px] px-4 py-24 text-center md:px-8 md:py-40">
        <p className={`text-[12px] font-semibold tracking-[0.14em] uppercase ${film ? 'text-espresso-muted' : 'text-leaf-deep'}`} data-reveal>
          {finalCta.eyebrow}
        </p>
        <h2
          id="final-cta-heading"
          data-reveal
          className="font-heading mx-auto mt-5 max-w-4xl text-[40px] leading-[1.04] font-bold md:text-[72px] lg:text-[84px]"
        >
          {finalCta.heading}
        </h2>
        <p className={`mx-auto mt-5 max-w-xl text-base md:text-lg ${film ? 'text-white/90' : 'text-ink-muted'}`} data-reveal>
          {finalCta.sub}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" data-reveal>
          <TextRollButton href={finalCta.primary.href} size="lg" arrow magnetic>
            {finalCta.primary.label}
          </TextRollButton>
          <TextRollButton href={finalCta.secondary.href} size="lg" variant={film ? 'outline-white' : 'outline-soil'} magnetic>
            {finalCta.secondary.label}
          </TextRollButton>
        </div>
      </div>
    </section>
  )
}
