import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

const partners = Array.from({ length: 8 }, (_, i) => `Partner Bank ${i + 1}`)

export default function BankingPartners() {
  const { ref, inView } = useInView(0.3)

  return (
    <section ref={ref} className="bg-cream py-16 overflow-hidden">
      <motion.h3
        className="font-heading text-xl md:text-2xl font-semibold text-soil text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Banking partners
      </motion.h3>

      <div className="relative group">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((name, i) => (
            <div
              key={i}
              className="flex items-center justify-center bg-sand-dark/50 rounded-xl px-8 py-4 mx-3 text-body-light text-sm font-medium whitespace-nowrap"
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  )
}
