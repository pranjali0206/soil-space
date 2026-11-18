import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

// PLACEHOLDER: Replace with real customer stories before launch
const testimonials = [
  {
    initials: 'RK',
    name: 'R. Kumar',
    city: 'Mumbai',
    tier: 'Gold',
    quote:
      'We were trying to sell our family flat for months. Earth Spaces gave us a fair price and the token money came through the same day. The paperwork was handled completely.',
  },
  {
    initials: 'SP',
    name: 'S. Patel',
    city: 'Ahmedabad',
    tier: 'Silver',
    quote:
      "I had unregistered papers from my grandfather's time. Their legal team sorted everything out and we finally got a clean registered title. Very grateful.",
  },
  {
    initials: 'AM',
    name: 'A. Mehta',
    city: 'Pune',
    tier: 'Platinum',
    quote:
      'Selling agricultural land is complicated. The Platinum team handled everything with discretion — from NDA to namantaran. Professional at every step.',
  },
]

const tierColors: Record<string, string> = {
  Silver: 'bg-sand-dark text-body',
  Gold: 'bg-marigold/20 text-marigold',
  Platinum: 'bg-soil/10 text-soil',
}

export default function Testimonials() {
  const { ref, inView } = useInView(0.2)

  return (
    <section ref={ref} className="bg-sand py-24 md:py-32">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <motion.h2
          className="font-heading text-3xl md:text-5xl font-semibold text-soil text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Families who moved forward with us
        </motion.h2>
        <p className="text-center text-body-light mb-12 text-sm">
          PLACEHOLDER — replace with real customer stories before launch
        </p>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible scrollbar-hide">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="min-w-[300px] md:min-w-0 snap-center bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-terracotta text-cream flex items-center justify-center text-sm font-semibold shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-body text-sm">{t.name}</p>
                  <p className="text-body-light text-xs">{t.city}</p>
                </div>
                <span
                  className={`ml-auto text-xs font-semibold px-3 py-1 rounded-full ${tierColors[t.tier] || ''}`}
                >
                  {t.tier}
                </span>
              </div>
              <p className="text-body-light text-sm leading-relaxed">"{t.quote}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
