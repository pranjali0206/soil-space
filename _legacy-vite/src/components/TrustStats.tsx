import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'

const stats = [
  { value: 12500, suffix: '+', label: 'Properties verified' },
  { value: 8400, suffix: '+', label: 'Happy families' },
  { value: 45, suffix: '+', label: 'Cities covered' },
  { value: 3200, suffix: ' Cr+', label: 'Crores transacted' },
]

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, inView } = useInView(0.3)
  const count = useCountUp(value, 2000, inView)

  const formatted = count.toLocaleString('en-IN')

  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-2 py-4">
      <span className="font-heading text-4xl md:text-5xl font-semibold text-soil tabular-nums">
        {formatted}{suffix}
      </span>
      <motion.div
        className="h-[2px] bg-terracotta rounded-full mt-1"
        initial={{ width: 0 }}
        animate={inView ? { width: 48 } : { width: 0 }}
        transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <span className="font-body text-sm md:text-base text-body-light mt-1">
        {label}
      </span>
      <p className="text-[10px] text-body-light/50 uppercase tracking-wider">Placeholder</p>
    </div>
  )
}

export default function TrustStats() {
  return (
    <section className="bg-sand py-16 md:py-20">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
