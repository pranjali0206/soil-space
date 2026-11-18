import { motion } from 'framer-motion'
import { CheckCircle, TrendingUp } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const benefits = [
  'Clear title verification',
  'Approved layouts and maps',
  'Road access confirmed',
  'Nearby growth projects documented',
  'Resale support through Earth Spaces',
]

const plots = [
  {
    size: '1,200 sq ft',
    price: '₹18,50,000',
    location: 'Pune — Wagholi',
    growth: '+12% area growth',
    sparkline: [10, 14, 13, 18, 22, 26, 30, 35],
  },
  {
    size: '2,400 sq ft',
    price: '₹42,00,000',
    location: 'Bangalore — Devanahalli',
    growth: '+18% area growth',
    sparkline: [8, 12, 15, 20, 28, 32, 38, 44],
  },
  {
    size: '5,000 sq ft',
    price: '₹1,10,00,000',
    location: 'Hyderabad — Shamshabad',
    growth: '+15% area growth',
    sparkline: [12, 14, 16, 20, 23, 28, 33, 38],
  },
]

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 100
  const h = 32
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((v - min) / range) * h
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-8" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke="#3E7B4F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function InvestLand() {
  const { ref, inView } = useInView(0.2)

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: 'rgba(62, 123, 79, 0.05)' }}
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <motion.h2
          className="font-heading text-3xl md:text-[44px] leading-tight font-semibold text-soil mb-14 md:mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Land doesn't just hold value. It holds the future.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left: benefits */}
          <div>
            <motion.p
              className="text-body-light text-base md:text-lg mb-8 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              Every plot listed on Earth Spaces is verified for ownership, access
              and growth potential — so you invest with confidence.
            </motion.p>
            <ul className="space-y-4">
              {benefits.map((b, i) => (
                <motion.li
                  key={b}
                  className="flex items-center gap-3 text-body text-base md:text-lg"
                  custom={i}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  variants={fadeUp}
                >
                  <span className="flex-shrink-0 w-6 h-6 text-leaf">
                    <CheckCircle className="w-6 h-6" />
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right: plot cards */}
          <div className="grid gap-5">
            {plots.map((plot, i) => (
              <motion.div
                key={plot.location}
                className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center"
                custom={i}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeUp}
              >
                {/* placeholder image area */}
                <div
                  className="flex-shrink-0 w-20 h-20 rounded-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, #EADBC8 0%, #d4c4ab 50%, #c8b89a 100%)',
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-body">{plot.size}</span>
                    <span className="text-sm font-semibold text-soil tabular-nums">
                      {plot.price}
                    </span>
                  </div>
                  <p className="text-xs text-body-light mb-2 truncate">{plot.location}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <Sparkline data={plot.sparkline} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-medium text-leaf whitespace-nowrap">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {plot.growth}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          className="text-body-light text-sm italic mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Past growth does not guarantee future returns.
        </motion.p>
      </div>
    </section>
  )
}
