import CinematicVideo from '@/components/media/CinematicVideo'
import { hero } from '@/data/search'

/**
 * Brief §7.2 — hero, pure film.
 * No headline, no card: just the film, full width at its own aspect ratio so the
 * whole frame plays uncropped — 16:9 from md (desktop.webm/mp4), 9:16 on phones
 * (the mobile cut). It sits below the white header bar, so nothing covers it.
 * A visually-hidden <h1> keeps one accessible heading for SEO and screen
 * readers; the film keeps its pause button (brief §7.2 / §11).
 */
export default function Hero() {
  const film = hero.media

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative bg-white pt-[72px]">
      <h1 id="hero-title" className="sr-only">
        {hero.headline} {hero.sub}
      </h1>

      <div className="relative aspect-[9/16] w-full overflow-hidden bg-brown md:aspect-video">
        {film && <CinematicVideo sources={film} isHero fit="cover" />}
      </div>
    </section>
  )
}
