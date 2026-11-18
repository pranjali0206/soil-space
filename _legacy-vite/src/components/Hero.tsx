import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Landmark, FileCheck, Building2 } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import HeroSearchCard from './HeroSearchCard'

const headline = 'Your land holds your story. We help you pass it on — in 24 hours.'
const words = headline.split(' ')

const trustChips = [
  { icon: ShieldCheck, label: 'Title verified' },
  { icon: Landmark, label: 'Bank loan support' },
  { icon: FileCheck, label: 'Registration handled' },
  { icon: Building2, label: 'RERA compliant platform' },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 md:pt-0"
    >
      {/* Background gradient simulating golden-hour farmland */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={reducedMotion ? {} : { scale: 1.12 }}
        animate={reducedMotion ? {} : { scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 120% 80% at 20% 80%, rgba(91,58,41,0.6) 0%, transparent 60%),
              radial-gradient(ellipse 100% 60% at 80% 20%, rgba(232,163,61,0.35) 0%, transparent 50%),
              linear-gradient(165deg, #3E2A1C 0%, #5B3A29 20%, #7A5640 35%, #A8764A 50%, #C8963B 65%, #E8A33D 80%, #D4944A 100%)
            `,
          }}
        />
        {/* Overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(43,27,16,0.75)] via-[rgba(43,27,16,0.5)] to-[rgba(43,27,16,0.3)]" />
        {/* Subtle grain texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8 w-full py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="order-2 lg:order-1">
            {/* Eyebrow */}
            <motion.p
              className="text-marigold text-sm md:text-base font-semibold tracking-wide uppercase mb-5"
              {...fadeUp(0.3)}
            >
              India's 24-hour property platform
            </motion.p>

            {/* Headline — word by word reveal */}
            <h1 className="font-heading text-cream text-[36px] leading-[1.15] md:text-[56px] lg:text-[64px] md:leading-[1.1] font-semibold mb-6">
              {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.28em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reducedMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.6,
                            delay: 0.5 + i * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Sub-headline */}
            <motion.p
              className="text-cream/80 text-base md:text-lg leading-relaxed max-w-xl mb-8"
              {...fadeUp(1.2)}
            >
              Get a verified offer and token money within 24 hours. Transparent price,
              legal checks done for you, zero running around.
            </motion.p>

            {/* Trust chips */}
            <motion.div
              className="flex flex-wrap gap-3 mb-6"
              {...fadeUp(1.5)}
            >
              {trustChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/15 text-cream/90 text-xs md:text-sm font-medium"
                >
                  <chip.icon className="w-3.5 h-3.5 text-marigold" />
                  {chip.label}
                </span>
              ))}
            </motion.div>

            {/* Footnote */}
            <motion.p
              className="text-cream/50 text-xs leading-relaxed max-w-md"
              {...fadeUp(1.7)}
            >
              *Verified offer and token amount within 24 hours of inspection. Final
              registration as per government process.
            </motion.p>
          </div>

          {/* Right: Search Card */}
          <motion.div
            className="order-1 lg:order-2"
            initial={reducedMotion ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reducedMotion ? {} : { duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroSearchCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
