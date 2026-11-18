import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { ArrowRight, Phone } from 'lucide-react'

export default function FinalCTA() {
  const { ref, inView } = useInView(0.3)

  return (
    <section ref={ref} className="bg-terracotta py-20 md:py-28">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 text-center">
        <motion.h2
          className="font-heading text-3xl md:text-5xl font-semibold text-cream mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Your next chapter starts today.
        </motion.h2>
        <motion.p
          className="text-cream/80 text-lg md:text-xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Get your verified offer in 24 hours.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button className="bg-cream text-soil font-semibold rounded-full px-8 py-4 text-sm md:text-base flex items-center gap-2 hover:bg-white transition-colors duration-200 cursor-pointer">
            Sell my property
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="border-2 border-cream text-cream font-semibold rounded-full px-8 py-4 text-sm md:text-base flex items-center gap-2 bg-transparent hover:bg-cream/10 transition-colors duration-200 cursor-pointer">
            <Phone className="w-4 h-4" />
            Talk to an expert
          </button>
        </motion.div>
      </div>
    </section>
  )
}
