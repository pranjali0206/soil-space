import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'
import Magnetic from '@/components/motion/Magnetic'
import Reveal from '@/components/motion/Reveal'
import { finalCta } from '@/data/site'

/** §5.16 — final CTA band */
export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="rounded-[32px] bg-green-700 px-6 py-16 text-center md:px-16 md:py-24">
          <WordReveal
            as="h2"
            id="final-cta-heading"
            className="font-heading mx-auto max-w-3xl text-4xl font-bold text-white md:text-5xl lg:text-[56px] lg:leading-[1.1]"
          >
            {finalCta.heading}
          </WordReveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/80 md:text-lg">
              {finalCta.sub}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Magnetic>
                <TextRollButton variant="white" size="lg" arrow href={finalCta.primary.href}>
                  {finalCta.primary.label}
                </TextRollButton>
              </Magnetic>
              <TextRollButton variant="outline-white" size="lg" href={finalCta.secondary.href}>
                {finalCta.secondary.label}
              </TextRollButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
