'use client'

import { useState, useId } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs, faqSectionTitle, faqSectionSub, faqSectionCta } from '@/data/faqs'
import WordReveal from '@/components/motion/WordReveal'
import TextRollButton from '@/components/motion/TextRollButton'

const EASE = [0.22, 1, 0.36, 1] as const

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}) {
  const reduced = useReducedMotion()
  const panelId = useId()
  const buttonId = useId()

  return (
    <div className="border-b border-soil-200">
      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 py-5 text-left group cursor-pointer"
      >
        <span className="text-[15px] font-semibold text-ink transition-colors duration-200 group-hover:text-green-700 md:text-base">
          {question}
        </span>
        <motion.span
          className="shrink-0 text-green-700"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reduced ? 0 : 0.25, ease: EASE }}
          aria-hidden="true"
        >
          <Plus className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-9 text-[15px] leading-relaxed text-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-linen py-16 md:py-28" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* left — title */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <WordReveal
              as="h2"
              className="font-heading text-[28px] font-bold leading-tight text-soil-900 md:text-[40px]"
            >
              {faqSectionTitle}
            </WordReveal>
            <span id="faq-heading" className="sr-only">
              {faqSectionTitle}
            </span>
            <p className="mt-4 mb-6 max-w-sm text-base text-muted">
              {faqSectionSub}
            </p>
            <TextRollButton variant="outline-green" href={faqSectionCta.href} arrow>
              {faqSectionCta.label}
            </TextRollButton>
          </div>

          {/* right — accordion */}
          <div>
            {faqs.map((faq, i) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
