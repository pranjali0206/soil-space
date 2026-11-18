import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MapPin, Maximize, BadgeCheck, ChevronRight } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const filters = ['City', 'Budget', 'Type', 'Tier']

const properties = [
  {
    id: 1,
    title: '3 BHK Flat in Wakad',
    location: 'Wakad, Pune',
    price: '₹78 L',
    area: '1,200 sq ft',
    tier: 'Silver',
    gradient: 'from-terracotta/30 to-marigold/20',
  },
  {
    id: 2,
    title: 'Independent Villa with Garden',
    location: 'Whitefield, Bengaluru',
    price: '₹2.8 Cr',
    area: '3,400 sq ft',
    tier: 'Gold',
    gradient: 'from-leaf/20 to-marigold/15',
  },
  {
    id: 3,
    title: 'Commercial Shop — Main Road',
    location: 'MG Road, Indore',
    price: '₹1.4 Cr',
    area: '900 sq ft',
    tier: 'Gold',
    gradient: 'from-navy/20 to-soil/15',
  },
  {
    id: 4,
    title: '2 BHK Near Metro Station',
    location: 'Hinjewadi, Pune',
    price: '₹56 L',
    area: '850 sq ft',
    tier: 'Silver',
    gradient: 'from-marigold/25 to-terracotta/15',
  },
  {
    id: 5,
    title: 'Agricultural Land — 5 Acres',
    location: 'Nashik, Maharashtra',
    price: '₹45 Cr',
    area: '5 acres',
    tier: 'Platinum',
    gradient: 'from-leaf/25 to-soil/15',
  },
  {
    id: 6,
    title: 'Luxury Penthouse',
    location: 'Baner, Pune',
    price: '₹3.5 Cr',
    area: '4,200 sq ft',
    tier: 'Gold',
    gradient: 'from-soil/20 to-marigold/20',
  },
]

const tierColors: Record<string, string> = {
  Silver: 'bg-sand text-body-light',
  Gold: 'bg-marigold/15 text-marigold',
  Platinum: 'bg-soil text-cream',
}

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState('City')
  const [liked, setLiked] = useState<Set<number>>(new Set())
  const { ref, inView } = useInView(0.1)

  const toggleLike = (id: number) => {
    setLiked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className="bg-sand py-24 md:py-32 px-4" id="buy">
      <div className="max-w-[1240px] mx-auto">
        <motion.h2
          className="font-heading text-soil text-3xl md:text-5xl font-semibold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Every listing, checked like it's our own
        </motion.h2>
        <motion.p
          className="text-body-light text-center text-lg mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Title verified, legal checks done, RERA compliant — browse with confidence.
        </motion.p>

        <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-2 justify-center">
          {filters.map(f => (
            <motion.button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                activeFilter === f
                  ? 'text-cream'
                  : 'text-body-light bg-cream hover:bg-cream-dark'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {activeFilter === f && (
                <motion.span
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-soil rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </motion.button>
          ))}
        </div>

        <div
          ref={ref}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-3 md:overflow-visible md:snap-none scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {properties.map((prop, i) => (
            <motion.div
              key={prop.id}
              className="min-w-[300px] md:min-w-0 snap-start rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow duration-300 group"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={`relative h-48 bg-gradient-to-br ${prop.gradient} overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center text-body-light/20 text-sm font-medium">
                  Property photo
                </div>

                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-leaf/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified by Earth Spaces
                </div>

                <motion.button
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center"
                  onClick={() => toggleLike(prop.id)}
                  whileTap={{ scale: 0.85 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={liked.has(prop.id) ? 'liked' : 'unliked'}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.5 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      <Heart
                        className={`w-4.5 h-4.5 transition-colors ${
                          liked.has(prop.id) ? 'fill-terracotta text-terracotta' : 'text-body-light'
                        }`}
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.button>

                <div className="absolute bottom-3 right-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tierColors[prop.tier]}`}>
                    {prop.tier}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-body text-base mb-1.5 group-hover:text-soil transition-colors">
                  {prop.title}
                </h3>

                <div className="flex items-center gap-1.5 text-body-light text-sm mb-3">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {prop.location}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-soil tabular-nums">{prop.price}</span>
                  <span className="flex items-center gap-1 text-sm text-body-light">
                    <Maximize className="w-3.5 h-3.5" />
                    {prop.area}
                  </span>
                </div>

                <motion.button
                  className="flex items-center gap-1 text-terracotta text-sm font-semibold group/btn"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  View details
                  <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <motion.button
            className="inline-flex items-center gap-2 bg-soil text-cream font-semibold py-3.5 px-8 rounded-full text-sm hover:bg-soil-light transition-colors duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Browse all properties
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
