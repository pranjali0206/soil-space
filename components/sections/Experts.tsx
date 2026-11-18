'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { experts, expertsSectionTitle } from '@/data/experts'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'

/** §5.12 — expert profile carousel */
export default function Experts() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateArrows = () => {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.getBoundingClientRect().width + 20 : 300
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="experts-title" className="bg-white py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <WordReveal
          as="h2"
          className="font-heading text-3xl font-bold text-soil-900 md:text-[44px] md:leading-tight"
        >
          {expertsSectionTitle}
        </WordReveal>
        <Reveal delay={0.1}>
          <p className="mt-3 max-w-xl text-muted">
            Real people, RERA-registered, who stay with you from first call to
            registration day.
          </p>
          <p className="mt-2 text-xs text-muted">Sample profiles — replaced before launch.</p>
        </Reveal>

        <div className="relative mt-10 md:mt-12">
          {/* edge arrows */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous experts"
              className="absolute -left-3 top-1/3 z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-soil-900 shadow-[0_8px_24px_rgba(59,38,24,0.14)] transition-transform hover:scale-105 md:flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="More experts"
              className="absolute -right-3 top-1/3 z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-soil-900 shadow-[0_8px_24px_rgba(59,38,24,0.14)] transition-transform hover:scale-105 md:flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <ul
            ref={trackRef}
            onScroll={updateArrows}
            data-cursor="drag"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {experts.map((expert) => (
              <li
                key={expert.name}
                className="group w-[260px] shrink-0 snap-start md:w-[280px]"
              >
                {/* portrait with hover bio */}
                <div data-cursor="view" className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-soil-50 via-soil-200 to-green-100"
                  />
                  <span className="absolute inset-x-0 bottom-3 text-center text-[11px] text-soil-500/70">
                    Image slot: {expert.photo}
                  </span>
                  {/* bio overlay — desktop hover */}
                  <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-white/95 p-4 text-sm leading-relaxed text-ink backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 md:block motion-reduce:transition-none">
                    {expert.bio}
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-ink">{expert.name}</h3>
                  <p className="text-sm text-muted">{expert.role}</p>
                  <p className="mt-1 text-xs text-muted">{expert.reraId}</p>
                  <p className="mt-1 text-sm text-soil-700">{expert.cities.join(' · ')}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Languages">
                    {expert.languages.map((lang) => (
                      <li
                        key={lang}
                        className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-900"
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                  {/* bio inline — mobile */}
                  <p className="mt-3 text-sm leading-relaxed text-muted md:hidden">
                    {expert.bio}
                  </p>
                  <TextRollButton
                    href="/contact"
                    variant="outline-green"
                    className={cn('mt-4 w-full')}
                  >
                    Book a call
                  </TextRollButton>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
