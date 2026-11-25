import CinematicVideo from '@/components/media/CinematicVideo'
import { hero } from '@/data/search'

/**
 * Brief §7.2 — cinematic hero, pure video.
 * Full-bleed, edge-to-edge film with no overlay: no headline, subhead or search
 * card, and no scrim, so the video reads at full clarity on the white/ivory site.
 * A visually-hidden <h1> keeps one accessible heading for SEO and screen readers;
 * the film keeps its accessible pause button (brief §7.2 / §11).
 */
export default function Hero() {
  const film = hero.media

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative h-[92svh] min-h-[560px] w-full overflow-hidden bg-ivory"
    >
      <h1 id="hero-title" className="sr-only">
        {hero.headline} {hero.sub}
      </h1>

      {film ? (
        <CinematicVideo sources={film} isHero fit="cover" />
      ) : (
        <div className="absolute inset-0 bg-ivory" aria-hidden="true" />
      )}
    </section>
  )
}
