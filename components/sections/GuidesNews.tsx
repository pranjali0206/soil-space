import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { articles, articlesSection } from '@/data/articles'
import Reveal from '@/components/motion/Reveal'
import WordReveal from '@/components/motion/WordReveal'

export default function GuidesNews() {
  return (
    <section className="bg-white py-16 md:py-28" aria-labelledby="guides-heading">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        {/* header row */}
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
              {articlesSection.title}
            </p>
            <WordReveal
              as="h2"
              className="font-heading text-[28px] font-bold leading-tight text-soil-900 md:text-[40px]"
            >
              {articlesSection.subtitle}
            </WordReveal>
            <span id="guides-heading" className="sr-only">
              {articlesSection.subtitle}
            </span>
          </div>
          <Link
            href={articlesSection.cta.href}
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border-2 border-soil-200 px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-green-700 hover:text-green-700 md:self-auto"
          >
            {articlesSection.cta.label}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* article cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.title} delay={i * 0.08}>
              <Link
                href={article.href}
                className="group relative block h-full rounded-[20px] bg-white p-4 shadow-[0_4px_20px_rgba(59,38,24,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* image placeholder — asset slot: article images (800×500), see public/images/README.md */}
                <div
                  className="relative mb-5 flex aspect-[8/5] items-end justify-start overflow-hidden rounded-[16px] p-3"
                  style={{
                    background:
                      'linear-gradient(145deg, #F1F7F2 0%, #E3EFE6 45%, #E8DCCF 100%)',
                  }}
                >
                  <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-medium text-muted">
                    Image: {article.image}
                  </span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-ink group-hover:text-green-900">
                  {article.title}
                </h3>
                <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted">
                  {article.excerpt}
                </p>

                <div className="border-t border-soil-200 pt-3">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{article.author}</span>
                    <span>{article.date}</span>
                  </div>
                </div>

                {/* overlapping round arrow button */}
                <span
                  className="absolute -right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-700 shadow-[0_4px_20px_rgba(59,38,24,0.14)] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
