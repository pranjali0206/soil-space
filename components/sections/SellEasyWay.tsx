'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'
import {
  Calculator,
  Camera,
  ShieldCheck,
  FileText,
  Wallet,
  Stamp,
  Check,
  Lock,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import {
  sellSteps,
  sellSectionTitle,
  sellStepsCta,
  stepAdvanceMs,
  type SellStep,
} from '@/data/steps'

const stepIcons: Record<string, LucideIcon> = {
  Calculator,
  Camera,
  ShieldCheck,
  FileText,
  Wallet,
  Stamp,
}

const EASE = [0.22, 1, 0.36, 1] as const

/* ---------- phone screens ---------- */

function ScreenEstimate() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="h-2 w-16 rounded-full bg-soil-200" />
      <div className="rounded-2xl bg-green-50 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
          Your estimate
        </p>
        <p className="mt-1 text-lg font-bold tabular-nums text-green-900">
          ₹XX L – ₹XX L
        </p>
        <span className="mt-2 inline-block rounded-full bg-green-700 px-2.5 py-0.5 text-[10px] font-semibold text-white">
          Silver tier
        </span>
      </div>
      <div className="h-2 w-24 rounded-full bg-soil-200/70" />
      <div className="h-2 w-20 rounded-full bg-soil-200/50" />
    </div>
  )
}

function ScreenPhotoTour() {
  return (
    <div className="relative flex h-full flex-col justify-between bg-green-900 p-4">
      <div className="relative mx-auto mt-2 h-[55%] w-[88%]">
        {(['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'] as const).map(
          (pos) => (
            <span
              key={pos}
              className={cn('absolute h-5 w-5 rounded-sm border-white/90', pos)}
            />
          )
        )}
      </div>
      <div className="flex flex-col items-center gap-2 pb-1">
        <p className="text-[10px] font-medium text-white/80">Living room · 2/8</p>
        <span className="h-9 w-9 rounded-full border-2 border-white/80 bg-white/20" />
      </div>
    </div>
  )
}

function ScreenChecklist({ animate }: { animate: boolean }) {
  const rows = ['Sale deed', 'Tax receipts', 'Encumbrance', 'ID proof']
  return (
    <div className="flex h-full flex-col gap-2.5 p-4">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
        Legal check
      </p>
      {rows.map((label, i) => (
        <motion.div
          key={label}
          className="flex items-center gap-2 rounded-xl bg-mist px-3 py-2"
          initial={animate ? { opacity: 0, x: -8 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.18, duration: 0.35, ease: EASE }}
        >
          <motion.span
            className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-white"
            initial={animate ? { scale: 0 } : false}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + i * 0.18, type: 'spring', stiffness: 300, damping: 18 }}
          >
            <Check className="h-2.5 w-2.5" strokeWidth={3} />
          </motion.span>
          <span className="text-[11px] font-medium text-ink">{label}</span>
        </motion.div>
      ))}
    </div>
  )
}

function ScreenOffer() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
        Final offer
      </p>
      <p className="text-2xl font-bold tabular-nums text-green-900">₹XX,XX,XXX</p>
      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-[10px] font-semibold text-green-900">
        <Lock className="h-3 w-3" /> Price locked
      </span>
    </div>
  )
}

function ScreenToken({ animate }: { animate: boolean }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
      <motion.span
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-white"
        initial={animate ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
      >
        <Check className="h-6 w-6" strokeWidth={3} />
      </motion.span>
      <p className="text-sm font-bold text-green-900">Token received</p>
      <p className="text-xs font-semibold tabular-nums text-muted">₹X,XX,XXX in escrow</p>
    </div>
  )
}

function ScreenTimeline() {
  const stops = ['Agreement', 'Registration day', 'Full payout']
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-5">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
        What happens next
      </p>
      <div className="relative flex flex-col gap-5 pl-1">
        <span className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 bg-soil-200" />
        {stops.map((label, i) => (
          <div key={label} className="relative flex items-center gap-3">
            <span
              className={cn(
                'relative z-10 h-3.5 w-3.5 rounded-full border-2',
                i === 1
                  ? 'border-green-700 bg-green-700'
                  : 'border-soil-200 bg-white'
              )}
            />
            <span
              className={cn(
                'text-[11px]',
                i === 1 ? 'font-bold text-green-900' : 'font-medium text-muted'
              )}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PhoneScreen({ screen, animate }: { screen: SellStep['screen']; animate: boolean }) {
  switch (screen) {
    case 'estimate':
      return <ScreenEstimate />
    case 'photo-tour':
      return <ScreenPhotoTour />
    case 'legal-checklist':
      return <ScreenChecklist animate={animate} />
    case 'offer':
      return <ScreenOffer />
    case 'token-success':
      return <ScreenToken animate={animate} />
    case 'registration-timeline':
      return <ScreenTimeline />
  }
}

/* ---------- calendar overlay (step 6) ---------- */

function CalendarCard() {
  return (
    <motion.div
      className="absolute bottom-6 left-4 w-36 rounded-2xl bg-white p-3 shadow-[0_12px_32px_rgba(59,38,24,0.14)] md:bottom-10 md:left-8"
      style={{ rotate: -5 }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.45, ease: EASE }}
      aria-hidden="true"
    >
      <div className="mb-2 grid grid-cols-7 gap-1">
        {Array.from({ length: 21 }, (_, i) => (
          <span
            key={i}
            className={cn(
              'h-2.5 w-2.5 rounded-[3px]',
              i === 16 ? 'bg-green-700' : 'bg-soil-200/70'
            )}
          />
        ))}
      </div>
      <p className="font-heading text-sm italic text-soil-700">Registration day</p>
    </motion.div>
  )
}

/* ---------- section ---------- */

export default function SellEasyWay() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const progress = useMotionValue(0)
  const elapsedRef = useRef(0)
  const hoverRef = useRef(false)
  const hiddenRef = useRef(false)
  const [, forceAnim] = useState(0)

  // reset progress whenever the active step changes
  useEffect(() => {
    elapsedRef.current = 0
    progress.set(0)
  }, [active, progress])

  // pause while the tab is hidden, resume when it returns
  useEffect(() => {
    const onVis = () => {
      hiddenRef.current = document.hidden
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // single rAF state machine
  useEffect(() => {
    if (reduced) return
    let raf: number
    let last = performance.now()
    const tick = (now: number) => {
      const dt = now - last
      last = now
      if (!hoverRef.current && !hiddenRef.current && !document.hidden) {
        elapsedRef.current += dt
        const p = Math.min(elapsedRef.current / stepAdvanceMs, 1)
        progress.set(p)
        if (p >= 1) {
          elapsedRef.current = 0
          setActive((a) => (a + 1) % sellSteps.length)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced, progress])

  const jumpTo = (i: number) => {
    setActive(i)
    elapsedRef.current = 0
    progress.set(0)
    forceAnim((n) => n + 1)
  }

  const activeStep = sellSteps[active]

  return (
    <section className="bg-mist py-16 md:py-28" id="sell-easy">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-8">
        {/* LEFT — image card with phone mockup */}
        <div className="relative mx-auto aspect-[640/720] w-full max-w-[560px] overflow-hidden rounded-[32px]">
          {/* placeholder photo */}
          <div className="absolute inset-0 bg-linen">
            <div className="absolute inset-0 bg-[linear-gradient(160deg,#FAF7F3_0%,#F1E9DD_40%,#E8DCCF_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-[linear-gradient(180deg,transparent,rgba(138,90,60,0.12))]" />
            <p className="absolute left-4 top-4 rounded-full bg-white/70 px-3 py-1 text-[11px] text-muted">
              Image: warm home / land — see public/images/README.md
            </p>
          </div>

          {/* phone mockup */}
          <div
            className="absolute right-[8%] top-1/2 w-[230px] -translate-y-1/2 rotate-[-4deg] md:w-[260px]"
            aria-hidden="true"
          >
            <div className="rounded-[36px] bg-soil-900 p-2.5 shadow-[0_24px_60px_rgba(59,38,24,0.28)]">
              <div className="relative aspect-[9/18] overflow-hidden rounded-[28px] bg-white">
                {/* notch */}
                <span className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-soil-900" />
                <div className="h-full pt-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.screen}
                      className="h-full"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <PhoneScreen screen={activeStep.screen} animate={!reduced} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {activeStep.screen === 'registration-timeline' && <CalendarCard />}
          </AnimatePresence>
        </div>

        {/* RIGHT — heading + steps */}
        <div>
          <h2 className="font-heading text-4xl font-bold leading-[1.08] text-soil-900 md:text-[56px]">
            {sellSectionTitle}
          </h2>

          <ol
            className="mt-10"
            onMouseEnter={() => (hoverRef.current = true)}
            onMouseLeave={() => (hoverRef.current = false)}
          >
            {sellSteps.map((step, i) => {
              const Icon = stepIcons[step.icon] ?? Calculator
              const isActive = i === active
              return (
                <li
                  key={step.id}
                  aria-current={isActive ? 'step' : undefined}
                  className="relative border-t border-soil-200 first:border-t-0"
                >
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-expanded={isActive}
                    className="flex w-full items-center gap-4 py-4 text-left md:py-5"
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                        isActive ? 'bg-green-100 text-green-700' : 'bg-white text-soil-700'
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        'text-lg font-semibold transition-colors duration-300 md:text-2xl',
                        isActive ? 'text-ink' : 'text-muted'
                      )}
                    >
                      {step.title}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-md pb-5 pl-14 text-[15px] leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* progress line under active row */}
                  {isActive && !reduced && (
                    <motion.span
                      className="absolute bottom-0 left-0 z-10 block h-0.5 w-full origin-left bg-green-700"
                      style={{ scaleX: progress }}
                      aria-hidden="true"
                    />
                  )}
                </li>
              )
            })}
          </ol>

          <div className="mt-8">
            <TextRollButton href={sellStepsCta.href} variant="solid" size="lg" arrow>
              {sellStepsCta.label}
            </TextRollButton>
          </div>
        </div>
      </div>
    </section>
  )
}
