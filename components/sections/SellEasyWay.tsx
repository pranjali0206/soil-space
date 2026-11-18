import { Calculator, Camera, Check, FileText, Lock, ShieldCheck, Stamp, Wallet, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import StepSync from './StepSync'
import {
  sellSteps,
  sellSectionEyebrow,
  sellSectionTitle,
  sellSectionIntro,
  sellStepsCta,
  type SellStep,
} from '@/data/steps'

const stepIcons: Record<string, LucideIcon> = { Calculator, Camera, ShieldCheck, FileText, Wallet, Stamp }
const ROOT_ID = 'sell-easy'

/* ---------- phone screens: real React UI, not images (brief §7.5) ---------- */

function ScreenEstimate() {
  return (
    <div className="es-stagger flex h-full flex-col gap-3 p-4">
      <div className="h-2 w-16 rounded-full bg-hairline" />
      <div className="rounded-2xl bg-tint-sage p-4">
        <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">Your estimate</p>
        <p className="mt-1 text-lg font-bold text-soil tabular-nums">₹XX L – ₹XX L</p>
        <span className="mt-2 inline-block rounded-full bg-leaf px-2.5 py-0.5 text-[10px] font-semibold text-white">
          Silver tier
        </span>
      </div>
      <div className="h-2 w-24 rounded-full bg-hairline" />
      <div className="h-2 w-20 rounded-full bg-hairline" />
    </div>
  )
}

function ScreenPhotoTour() {
  const corners = [
    'top-0 left-0 border-t-2 border-l-2',
    'top-0 right-0 border-t-2 border-r-2',
    'bottom-0 left-0 border-b-2 border-l-2',
    'bottom-0 right-0 border-b-2 border-r-2',
  ]
  return (
    <div className="relative flex h-full flex-col justify-between bg-espresso p-4">
      <div className="relative mx-auto mt-2 h-[55%] w-[88%]">
        {corners.map((pos) => (
          <span key={pos} className={cn('absolute h-5 w-5 rounded-sm border-white/90', pos)} />
        ))}
      </div>
      <div className="flex flex-col items-center gap-2 pb-1">
        <p className="text-[10px] font-medium text-espresso-muted">Living room · 2/8</p>
        <span className="h-9 w-9 rounded-full border-2 border-white/80 bg-white/20" />
      </div>
    </div>
  )
}

function ScreenChecklist() {
  const rows = ['Sale deed', 'Tax receipts', 'Encumbrance', 'ID proof']
  return (
    <div className="flex h-full flex-col gap-2.5 p-4">
      <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">Legal check</p>
      <div className="es-stagger flex flex-col gap-2.5">
        {rows.map((label) => (
          <div key={label} className="flex items-center gap-2 rounded-xl bg-bg-warm px-3 py-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-leaf text-white">
              <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="text-[11px] font-medium text-ink">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScreenOffer() {
  return (
    <div className="es-stagger flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
      <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">Final offer</p>
      <p className="text-2xl font-bold text-soil tabular-nums">₹XX,XX,XXX</p>
      <span className="inline-flex items-center gap-1 rounded-full bg-tint-sage px-3 py-1 text-[10px] font-semibold text-leaf-deep">
        <Lock className="h-3 w-3" aria-hidden="true" /> Price locked
      </span>
    </div>
  )
}

function ScreenToken() {
  return (
    <div className="es-stagger flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf text-white">
        <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
      </span>
      <p className="text-sm font-bold text-soil">Token received</p>
      <p className="text-xs font-semibold text-ink-muted tabular-nums">₹X,XX,XXX in escrow</p>
    </div>
  )
}

function ScreenTimeline() {
  const stops = ['Agreement', 'Registration day', 'Full payout']
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-5">
      <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">What happens next</p>
      <div className="es-stagger relative flex flex-col gap-5 pl-1">
        {stops.map((label, i) => (
          <div key={label} className="relative flex items-center gap-3">
            <span
              className={cn(
                'relative z-10 h-3.5 w-3.5 rounded-full border-2',
                i === 1 ? 'border-leaf bg-leaf' : 'border-hairline bg-white'
              )}
            />
            <span className={cn('text-[11px]', i === 1 ? 'font-bold text-soil' : 'font-medium text-ink-muted')}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const SCREENS: Record<SellStep['screen'], () => React.ReactElement> = {
  estimate: ScreenEstimate,
  'photo-tour': ScreenPhotoTour,
  'legal-checklist': ScreenChecklist,
  offer: ScreenOffer,
  'token-success': ScreenToken,
  'registration-timeline': ScreenTimeline,
}

/**
 * Brief §7.5 — "Sell the easy way". Server component.
 * Desktop: six steps scroll on the left past a sticky phone on the right whose
 * screen cross-fades to match; a leaf progress line fills as you go.
 * Mobile: a swipeable snap stepper, nothing pinned.
 */
export default function SellEasyWay() {
  const last = sellSteps.length - 1

  return (
    <section id={ROOT_ID} aria-labelledby={`${ROOT_ID}-title`} className="bg-bg-warm py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">{sellSectionEyebrow}</p>
          <h2
            id={`${ROOT_ID}-title`}
            className="font-heading mt-4 text-[34px] leading-[1.06] font-bold text-soil md:text-[56px]"
          >
            {sellSectionTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">{sellSectionIntro}</p>
        </div>

        <div className="mt-10 md:mt-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,480px)] md:gap-16">
          {/* Phone — first on mobile, sticky on the right from 768px */}
          <div className="md:order-2">
            <div className="md:sticky md:top-[max(96px,calc(50vh-300px))]">
              <div className="relative isolate mx-auto flex h-[370px] items-center justify-center overflow-hidden rounded-[32px] bg-tint-peach md:h-[600px]">
                <div className="es-glow opacity-80" aria-hidden="true" />
                <div className="relative w-[176px] rotate-[-3deg] md:w-[260px]" aria-hidden="true">
                  <div className="rounded-[36px] bg-espresso p-2.5 shadow-lifted">
                    <div className="relative aspect-[9/18.5] overflow-hidden rounded-[28px] bg-white">
                      <span className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-espresso" />
                      <div className="absolute inset-0 pt-7">
                        {sellSteps.map((step, i) => {
                          const Screen = SCREENS[step.screen]
                          return (
                            <div
                              key={step.id}
                              data-screen={i}
                              data-on={i === 0 ? '' : undefined}
                              className="es-screen absolute inset-0"
                            >
                              <Screen />
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Registration-day calendar, with the last step only */}
                <div
                  data-screen={last}
                  aria-hidden="true"
                  className="es-screen absolute bottom-6 left-5 w-36 -rotate-6 rounded-2xl bg-white p-3 shadow-lifted md:bottom-10 md:left-8"
                >
                  <div className="mb-2 grid grid-cols-7 gap-1">
                    {Array.from({ length: 21 }, (_, i) => (
                      <span key={i} className={cn('h-2.5 w-2.5 rounded-[3px]', i === 16 ? 'bg-leaf' : 'bg-hairline')} />
                    ))}
                  </div>
                  <p className="font-heading text-sm text-soil italic">Registration day</p>
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="relative mt-6 md:order-1 md:mt-0">
            {/* Leaf progress line — desktop */}
            <div aria-hidden="true" className="absolute top-[25vh] bottom-[25vh] left-[23px] hidden w-0.5 bg-hairline md:block">
              <span
                data-progress-fill
                className="block h-full w-full origin-top bg-leaf transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ transform: `scaleY(${1 / sellSteps.length})` }}
              />
            </div>

            <ol
              data-step-scroller
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:block md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {sellSteps.map((step, i) => {
                const Icon = stepIcons[step.icon] ?? Calculator
                return (
                  <li
                    key={step.id}
                    data-step={i}
                    data-on={i === 0 ? '' : undefined}
                    aria-current={i === 0 ? 'step' : undefined}
                    className="group w-[84%] shrink-0 snap-center md:flex md:min-h-[50vh] md:w-auto md:items-center"
                  >
                    <div className="flex h-full gap-4 rounded-[24px] border border-hairline bg-white p-5 md:border-0 md:bg-transparent md:p-0">
                      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-hairline bg-white text-ink-muted transition-colors duration-500 group-data-[on]:border-transparent group-data-[on]:bg-tint-sage group-data-[on]:text-leaf-deep">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase tabular-nums">
                          Step {String(i + 1).padStart(2, '0')}
                        </p>
                        <h3 className="font-heading mt-1 text-[22px] leading-snug font-bold text-ink-muted transition-colors duration-500 group-data-[on]:text-soil md:text-[32px]">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-muted md:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Mobile position dots */}
            <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
              {sellSteps.map((step, i) => (
                <span
                  key={step.id}
                  data-dot={i}
                  data-on={i === 0 ? '' : undefined}
                  className="h-1.5 w-1.5 rounded-full bg-hairline transition-all duration-300 data-[on]:w-5 data-[on]:bg-leaf"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-4">
          <TextRollButton href={sellStepsCta.href} variant="outline-soil" arrow>
            {sellStepsCta.label}
          </TextRollButton>
        </div>
      </div>

      <StepSync rootId={ROOT_ID} />
    </section>
  )
}
