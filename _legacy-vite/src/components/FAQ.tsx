import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const faqs = [
  {
    q: 'Can my property really be sold in 24 hours?',
    a: 'Yes, verified offer and token money within 24 hours of our inspection visit. The full registration process follows government timelines, typically 3–15 days.',
  },
  {
    q: 'What documents do I need to sell?',
    a: "Basic property documents: sale deed, tax receipts, encumbrance certificate and ID proof. Our team guides you through exactly what's needed for your property type.",
  },
  {
    q: 'How is the price decided?',
    a: 'We use verified market data, recent comparable sales, location factors and property condition. You see the full breakdown — no hidden logic.',
  },
  {
    q: 'What if my property has an existing home loan?',
    a: 'We handle loan closure, bank NOC and balance transfer as part of our service. The outstanding amount is settled from the sale proceeds.',
  },
  {
    q: 'My papers are unregistered (sada chitthi). Can you help?',
    a: 'Yes. Our legal team can help regularise unregistered agreements and convert them into clean, registered titles before or during the sale.',
  },
  {
    q: 'What are Earth Spaces\' charges?',
    a: 'Our service fee depends on the property tier and services used. You see the complete fee structure before you commit — no surprises.',
  },
  {
    q: 'How does Platinum private access work?',
    a: "Platinum is our white-glove service for high-value properties. You get a private deal team, NDA protection and access to invite-only buyer networks. Request access and we'll reach out within 24 hours.",
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-sand-dark">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer group"
        aria-expanded={open}
      >
        <span className="font-semibold text-body text-sm md:text-base pr-4 group-hover:text-terracotta transition-colors duration-200">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 text-terracotta"
        >
          <Plus className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-body-light text-sm leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const { ref, inView } = useInView(0.15)

  return (
    <section ref={ref} className="bg-cream py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <motion.h2
          className="font-heading text-3xl md:text-5xl font-semibold text-soil text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Questions you might have
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
