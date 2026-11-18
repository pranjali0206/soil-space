import { stories, storiesSectionTitle } from '@/data/stories'
import { SHOW_REVIEWS } from '@/lib/flags'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'

const tierStyles: Record<string, string> = {
  Silver: 'bg-soil-50 text-soil-700 border border-soil-200',
  Gold: 'bg-green-50 text-green-900 border border-green-100',
  Platinum: 'bg-soil-900 text-white',
}

/**
 * Customer stories. Hidden behind SHOW_REVIEWS (lib/flags.ts) until real,
 * consented stories replace the SAMPLE entries in data/stories.ts.
 */
export default function Stories() {
  if (!SHOW_REVIEWS) return null

  return (
    <section className="bg-white py-16 md:py-28" aria-labelledby="stories-heading">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <WordReveal
          as="h2"
          className="mb-12 text-center font-heading text-[28px] font-bold leading-tight text-soil-900 md:text-[40px]"
        >
          {storiesSectionTitle}
        </WordReveal>
        <span id="stories-heading" className="sr-only">
          {storiesSectionTitle}
        </span>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <Reveal key={story.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col gap-5 rounded-[20px] bg-mist p-6 shadow-[0_4px_20px_rgba(59,38,24,0.06)]">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-700 text-sm font-bold text-white">
                    {story.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {story.name}
                    </span>
                    <span className="block text-xs text-muted">{story.city}</span>
                  </span>
                  <span
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${tierStyles[story.tier]}`}
                  >
                    {story.tier}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
