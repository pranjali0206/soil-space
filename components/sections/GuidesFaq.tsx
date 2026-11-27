import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Plus } from 'lucide-react'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag from '@/components/ui/SampleTag'
import FaqMotion from '@/components/motion/FaqMotion'
import { articles, articlesSection, guidesFaqSection } from '@/data/articles'
import { faqs, faqSectionCta, faqSectionSub, faqSectionTitle } from '@/data/faqs'

const TONES = ['bg-burgundy', 'bg-olive', 'bg-brown']

/**
 * Brief §7.17 — Guides + FAQ in one section. Left: three guide cards with
 * named authors and dates and a clip-path image reveal. Right: seven honest
 * answers in a smooth accordion. Server component, zero client JS: the
 * accordion is native <details name> (one open at a time, keyboard and
 * screen-reader native), animated with CSS where the browser supports it.
 * FAQPage JSON-LD is emitted from the same data in app/page.tsx.
 */
export default function GuidesFaq() {
  return (
    <section aria-labelledby="faq-heading" className="es-ivory-band py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{guidesFaqSection.eyebrow}</p>
          <h2 id="faq-heading" className="es-sparkle font-heading mt-4 text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]">
            {faqSectionTitle}
          </h2>
          <p className="mt-4 text-base text-ink-muted md:text-lg">{faqSectionSub}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Guides */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h3 className="font-heading text-[24px] font-bold text-brown">{articlesSection.subtitle}</h3>
                <SampleTag />
              </div>
              <Link href={articlesSection.cta.href} className="group inline-flex min-h-6 items-center gap-1.5 text-sm font-semibold text-burgundy">
                {articlesSection.cta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <ul className="space-y-4">
              {articles.map((a, i) => (
                <li key={a.title} data-reveal data-reveal-delay={String(i * 0.08)}>
                  <Link
                    href={a.href}
                    data-cursor="view"
                    className="group grid grid-cols-[112px_1fr] gap-4 rounded-[24px] border border-hairline bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-lifted sm:grid-cols-[160px_1fr]"
                  >
                    {/* Clip-path image reveal on first view ([data-draw] → .es-drawn) */}
                    <div data-draw className={`es-clip relative aspect-[4/3] overflow-hidden rounded-[18px] ${TONES[i % 3]}`}>
                      {a.image && (
                        <Image
                          src={a.image}
                          alt=""
                          fill
                          sizes="160px"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-col py-1 pr-1">
                      <h4 className="text-[16px] leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-burgundy">
                        {a.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">{a.excerpt}</p>
                      <p className="mt-auto pt-2 text-[12px] text-ink-muted">
                        {a.author} · <time>{a.date}</time>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <div id="faq-list" className="divide-y divide-hairline rounded-[28px] border border-hairline bg-white px-5 shadow-card md:px-8">
              {faqs.map((f, i) => (
                <details key={f.question} name="faq" open={i === 0} className="es-faq group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-[15px] font-semibold text-ink transition-colors duration-300 group-hover:text-burgundy md:text-base">
                      {f.question}
                    </span>
                    <Plus
                      className="h-5 w-5 shrink-0 text-olive transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pr-8 pb-5 text-[15px] leading-relaxed text-ink-muted">{f.answer}</p>
                </details>
              ))}
            </div>
            <FaqMotion rootId="faq-list" />
            <div className="mt-6">
              <TextRollButton variant="outline-brown" href={faqSectionCta.href} arrow>
                {faqSectionCta.label}
              </TextRollButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
