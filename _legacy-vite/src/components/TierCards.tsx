import { motion } from 'framer-motion'
import { ArrowRight, Shield, Crown, Gem } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const tiers = [
  {
    label: 'Silver',
    icon: Shield,
    tagline: 'Homes that begin new chapters',
    price: 'Up to ₹1 Cr',
    types: 'Flats, independent houses, small plots',
    feature: 'Self-serve + dedicated agent',
    variant: 'silver' as const,
  },
  {
    label: 'Gold',
    icon: Crown,
    tagline: 'Spaces that grow with you',
    price: '₹1 Cr – ₹25 Cr',
    types: 'Villas, commercial units, larger land',
    feature: 'Personal relationship manager',
    variant: 'gold' as const,
  },
  {
    label: 'Platinum',
    icon: Gem,
    tagline: 'Legacy land, handled with discretion',
    price: '₹25 Cr – ₹500 Cr+',
    types: 'Large land parcels, agricultural land, buildings, project land',
    feature: 'Private deal team, NDA, invite-only listings',
    cta: 'Request private access',
    variant: 'platinum' as const,
  },
]

const variantStyles = {
  silver: {
    card: 'bg-white border border-sand-dark/40',
    badge: 'bg-sand text-body-light',
    icon: 'text-body-light',
    title: 'text-soil',
    price: 'text-body',
    text: 'text-body-light',
  },
  gold: {
    card: 'bg-white border-2 border-marigold/40',
    badge: 'bg-marigold/15 text-marigold',
    icon: 'text-marigold',
    title: 'text-soil',
    price: 'text-body',
    text: 'text-body-light',
  },
  platinum: {
    card: 'bg-soil text-cream border-2 border-marigold/30',
    badge: 'bg-marigold/20 text-marigold',
    icon: 'text-marigold',
    title: 'text-cream',
    price: 'text-cream/90',
    text: 'text-cream/70',
  },
}

export default function TierCards() {
  const { ref, inView } = useInView(0.15)

  return (
    <section className="bg-cream py-24 md:py-32 px-4" id="tiers">
      <div className="max-w-[1240px] mx-auto">
        <motion.h2
          className="font-heading text-soil text-3xl md:text-5xl font-semibold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Every property has its place
        </motion.h2>
        <motion.p
          className="text-body-light text-center text-lg mb-16 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Whether it's a first flat or legacy farmland, we match the right service to the right property.
        </motion.p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {tiers.map((tier, i) => {
            const styles = variantStyles[tier.variant]
            const Icon = tier.icon
            return (
              <motion.div
                key={tier.label}
                className={`rounded-2xl p-8 shadow-lg relative overflow-hidden group transition-shadow duration-300 hover:shadow-xl ${styles.card}`}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {tier.variant === 'platinum' && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-marigold/10 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={inView ? { x: '200%' } : {}}
                      transition={{ duration: 1.8, delay: 0.6, ease: 'easeInOut' }}
                    />
                  </div>
                )}

                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-6 ${styles.badge}`}>
                  <Icon className={`w-4 h-4 ${styles.icon}`} />
                  {tier.label}
                </div>

                <h3 className={`font-heading text-xl md:text-2xl font-semibold mb-2 ${styles.title}`}>
                  {tier.tagline}
                </h3>

                <p className={`text-2xl font-semibold tabular-nums mb-4 ${styles.price}`}>
                  {tier.price}
                </p>

                <p className={`text-sm mb-2 ${styles.text}`}>
                  {tier.types}
                </p>

                <div className={`flex items-center gap-2 text-sm font-medium mt-4 pt-4 border-t ${
                  tier.variant === 'platinum' ? 'border-cream/15' : 'border-sand-dark/30'
                } ${styles.text}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-leaf shrink-0" />
                  {tier.feature}
                </div>

                {tier.cta && (
                  <motion.button
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-marigold text-soil font-semibold py-3 px-6 rounded-full text-sm hover:bg-marigold-light transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {tier.cta}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
