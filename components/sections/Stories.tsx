import { stories, storiesSectionTitle, storiesSampleNote } from '@/data/stories'
import { SHOW_REVIEWS } from '@/lib/flags'
import SampleTag from '@/components/ui/SampleTag'

const tierStyles: Record<string, string> = {
  Silver: 'border border-hairline bg-white text-brown',
  Gold: 'bg-ivory text-olive',
  Platinum: 'bg-brown text-ivory',
}

/**
 * Customer stories. Hidden behind SHOW_REVIEWS (lib/flags.ts) until real,
 * consented stories replace the SAMPLE entries in data/stories.ts.
 */
export default function Stories() {
  if (!SHOW_REVIEWS) return null

  return (
    <section className="bg-white py-[72px] md:py-32" aria-labelledby="stories-heading">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <h2
          id="stories-heading"
          data-reveal
          className="es-sparkle es-sparkle-center font-heading text-center text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]"
        >
          {storiesSectionTitle}
        </h2>
        {/* Honesty: these are placeholders until real, consented stories arrive */}
        <p className="mx-auto mt-4 mb-12 flex max-w-xl flex-wrap items-center justify-center gap-2 text-center text-sm text-ink-muted">
          <SampleTag />
          {storiesSampleNote}
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <figure
              key={story.name}
              data-reveal
              data-reveal-delay={String(i * 0.08)}
              className="flex h-full flex-col gap-5 rounded-[28px] border border-hairline bg-bg-warm p-6 shadow-card"
            >
                <SampleTag className="w-fit" />
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive text-sm font-bold text-white">
                    {story.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {story.name}
                    </span>
                    <span className="block text-xs text-ink-muted">{story.city}</span>
                  </span>
                  <span
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${tierStyles[story.tier]}`}
                  >
                    {story.tier}
                  </span>
                </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
