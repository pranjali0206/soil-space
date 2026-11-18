import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FileText, Calculator, Search, Lock, Banknote, FileCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const steps = [
  {
    hour: 'Hour 0',
    title: 'List your property',
    desc: 'Share your details, documents and photos — it takes under 10 minutes.',
    icon: FileText,
    accent: true,
  },
  {
    hour: 'Hour 1',
    title: 'Instant price estimate',
    desc: 'Your property gets its tier and an AI-assisted price range within the hour.',
    icon: Calculator,
    accent: true,
  },
  {
    hour: 'Hours 1–12',
    title: 'Site visit + legal check',
    desc: 'Our experts verify title documents and inspect the property on site.',
    icon: Search,
    accent: true,
  },
  {
    hour: 'Hours 12–24',
    title: 'Final offer: your price, locked',
    desc: 'A transparent, verified offer — no last-minute negotiation.',
    icon: Lock,
    accent: true,
  },
  {
    hour: 'By hour 24',
    title: 'Token money paid',
    desc: 'Agreement signed, token amount in your account.',
    icon: Banknote,
    accent: true,
  },
  {
    hour: 'Days 3–15',
    title: 'Registration + full payout',
    desc: 'Deed and mutation (namantaran) completed. Full amount transferred.',
    icon: FileCheck,
    accent: false,
    badge: 'After 24 hrs',
  },
]

function SectionTitle() {
  const { ref, inView } = useInView(0.3)
  return (
    <div ref={ref} className="text-center mb-16 md:mb-20">
      <motion.p
        className="text-terracotta font-body text-sm font-semibold uppercase tracking-wider mb-3"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        The process
      </motion.p>
      <motion.h2
        className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-soil"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        From listing to token money — in one day
      </motion.h2>
    </div>
  )
}

function MobileTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 20%'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <div ref={containerRef} className="relative md:hidden pl-12 space-y-8">
      {/* Background line */}
      <div className="absolute left-[22px] top-4 bottom-4 w-[2px] bg-sand-dark" />
      {/* Animated fill line */}
      <motion.div
        className="absolute left-[22px] top-4 w-[2px] bg-terracotta origin-top"
        style={{ height: lineHeight }}
      />

      {steps.map((step, i) => (
        <StepCardMobile key={step.hour} step={step} index={i} />
      ))}
    </div>
  )
}

function StepCardMobile({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, inView } = useInView(0.2)
  const Icon = step.icon
  const isLast = !step.accent

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Node dot */}
      <div
        className={cn(
          'absolute -left-12 top-1 w-[18px] h-[18px] rounded-full border-[3px] z-10',
          isLast
            ? 'border-soil-light bg-cream'
            : 'border-terracotta bg-cream'
        )}
      />

      <div
        className={cn(
          'rounded-2xl p-5 border',
          isLast
            ? 'bg-soil/5 border-soil/10'
            : 'bg-white/60 border-sand-dark/50'
        )}
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
              isLast ? 'bg-soil/10' : 'bg-marigold/15'
            )}
          >
            <Icon className={cn('w-4 h-4', isLast ? 'text-soil-light' : 'text-terracotta')} />
          </div>
          <span
            className={cn(
              'text-xs font-semibold uppercase tracking-wider',
              isLast ? 'text-soil-light' : 'text-terracotta'
            )}
          >
            {step.hour}
          </span>
          {step.badge && (
            <span className="text-[10px] bg-soil/10 text-soil-light px-2 py-0.5 rounded-full font-medium">
              {step.badge}
            </span>
          )}
        </div>
        <h3 className={cn('font-heading text-lg font-semibold mb-1', isLast ? 'text-soil-light' : 'text-soil')}>
          {step.title}
        </h3>
        <p className="text-sm text-body-light leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  )
}

function DesktopTimeline() {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView(0.15)

  return (
    <div ref={ref} className="hidden md:block">
      {/* Connecting horizontal line */}
      <div className="relative mb-8">
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-sand-dark -translate-y-1/2" />
        <motion.div
          className="absolute top-1/2 left-0 h-[2px] bg-terracotta -translate-y-1/2 origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="relative grid grid-cols-6 gap-4">
          {steps.map((step, i) => {
            const isLast = !step.accent
            return (
              <motion.div
                key={step.hour}
                className="flex justify-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: reduced ? 0 : i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-full border-[3px]',
                    isLast ? 'border-soil-light bg-cream' : 'border-terracotta bg-cream'
                  )}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Step cards */}
      <div className="grid grid-cols-6 gap-4">
        {steps.map((step, i) => (
          <DesktopStepCard key={step.hour} step={step} index={i} inView={inView} />
        ))}
      </div>
    </div>
  )
}

function DesktopStepCard({
  step,
  index,
  inView,
}: {
  step: typeof steps[0]
  index: number
  inView: boolean
}) {
  const reduced = useReducedMotion()
  const Icon = step.icon
  const isLast = !step.accent

  return (
    <motion.div
      className={cn(
        'rounded-2xl p-5 border text-center flex flex-col items-center',
        isLast ? 'bg-soil/5 border-soil/10' : 'bg-white/60 border-sand-dark/50'
      )}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: reduced ? 0 : 0.3 + index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className={cn(
          'w-11 h-11 rounded-xl flex items-center justify-center mb-3',
          isLast ? 'bg-soil/10' : 'bg-marigold/15'
        )}
      >
        <Icon className={cn('w-5 h-5', isLast ? 'text-soil-light' : 'text-terracotta')} />
      </div>
      <span
        className={cn(
          'text-[11px] font-semibold uppercase tracking-wider mb-2',
          isLast ? 'text-soil-light' : 'text-terracotta'
        )}
      >
        {step.hour}
      </span>
      {step.badge && (
        <span className="text-[10px] bg-soil/10 text-soil-light px-2 py-0.5 rounded-full font-medium mb-2">
          {step.badge}
        </span>
      )}
      <h3 className={cn('font-heading text-base font-semibold mb-1', isLast ? 'text-soil-light' : 'text-soil')}>
        {step.title}
      </h3>
      <p className="text-xs text-body-light leading-relaxed">{step.desc}</p>
    </motion.div>
  )
}

export default function How24Hours() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <SectionTitle />
        <MobileTimeline />
        <DesktopTimeline />
      </div>
    </section>
  )
}
