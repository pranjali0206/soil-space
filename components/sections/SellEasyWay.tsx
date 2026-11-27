'use client'

import { useEffect, useRef, useState } from 'react'
import { Calculator, Camera, FileText, Pause, Play, ShieldCheck, Stamp, Wallet, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import { sellSteps, sellSectionEyebrow, sellSectionTitle, sellSectionIntro, sellStepsCta } from '@/data/steps'
import { sellStepMedia, stepAdvanceMs } from '@/data/sellFlow'

const ROOT_ID = 'sell-easy'
const stepIcons: Record<string, LucideIcon> = { Calculator, Camera, ShieldCheck, FileText, Wallet, Stamp }
const N = sellSteps.length

/* ---------- media body: the clip / photo / placeholder for a step ---------- */

function StepVisual({ index, active }: { index: number; active: boolean }) {
  const step = sellSteps[index]
  const media = sellStepMedia[index]
  const Icon = stepIcons[step.icon] ?? Calculator
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (active) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      v.play().then(() => reduced && v.pause()).catch(() => {})
    } else {
      v.pause()
      try {
        v.currentTime = 0
      } catch {}
    }
  }, [active])

  if (media.video) {
    return (
      // No `loop`: the step advances when its clip ends (see the tick in SellEasyWay)
      <video
        ref={videoRef}
        data-step={index}
        className="h-full w-full object-cover"
        src={media.video}
        poster={media.poster ?? undefined}
        muted
        playsInline
        preload={active ? 'auto' : 'metadata'}
        aria-hidden="true"
      />
    )
  }
  if (media.poster) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={media.poster} alt="" className="h-full w-full object-cover" />
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ivory text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-olive text-white">
        <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <p className="font-heading max-w-[22ch] px-6 text-xl leading-snug font-bold text-brown">{step.title}</p>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink-muted">
        <Play className="h-3 w-3 fill-current" aria-hidden="true" /> Video placeholder
      </span>
    </div>
  )
}

/* counter + handwritten caption + pause/play drawn over a media frame */
function MediaOverlay({ index, paused, onToggle }: { index: number; paused: boolean; onToggle: () => void }) {
  return (
    <>
      <span className="absolute top-4 right-4 z-20 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brown tabular-nums">
        {String(index + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
      </span>
      <figure className="absolute bottom-4 left-4 z-20 max-w-[62%] -rotate-2 rounded-xl bg-white px-3.5 py-2 shadow-lifted">
        <figcaption className="font-heading text-[15px] leading-snug text-brown italic">{sellStepMedia[index].caption}</figcaption>
      </figure>
      {/* WCAG 2.2.2: moving content needs a way to stop it */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={paused}
        className="absolute right-4 bottom-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brown text-white transition-colors hover:bg-burgundy motion-reduce:transition-none"
      >
        {paused ? <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
        <span className="sr-only">{paused ? 'Play the steps' : 'Pause the steps'}</span>
      </button>
    </>
  )
}

/**
 * §7.5 — "Sell your property the easy way". One screen.
 * The active step auto-advances (its timer bar fills) and any step is clickable.
 *   Desktop (lg+): the media is a side panel that crossfades between steps.
 *   Mobile: the active step's media plays inline, right under its text.
 * SSR renders step 1 active (and the desktop layout), so the section is complete
 * without JavaScript.
 */
export default function SellEasyWay() {
  const [active, setActive] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [paused, setPaused] = useState(false) // the visitor's pause button
  const activeRef = useRef(0)
  const pausedRef = useRef(false)
  const inViewRef = useRef(false) // nothing runs while the section is off-screen
  const reducedRef = useRef(false)
  const barRef = useRef<HTMLSpanElement | null>(null)
  const resetRef = useRef<() => void>(() => {})

  // only advance while the section is on screen, so visitors never arrive mid-way
  useEffect(() => {
    const el = document.getElementById(ROOT_ID)
    if (!el) return
    const io = new IntersectionObserver(([e]) => (inViewRef.current = e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // layout: inline media on narrow screens, side panel from lg (1024px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023.98px)')
    const on = () => setIsMobile(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedRef.current = reduce.matches
    if (reduce.matches) {
      if (barRef.current) barRef.current.style.transform = 'scaleX(1)'
      return
    }
    let raf = 0
    let last = performance.now()
    let elapsed = 0
    let heldByUs: HTMLVideoElement | null = null // a clip we paused, to resume later

    const clipFor = (i: number) => document.querySelector<HTMLVideoElement>(`#${ROOT_ID} video[data-step="${i}"]`)

    resetRef.current = () => {
      elapsed = 0
      last = performance.now()
      if (barRef.current) barRef.current.style.transform = 'scaleX(0)'
    }
    // 1 → 2 → … → 6 → back to 1, forever
    const advance = () => {
      const next = (activeRef.current + 1) % N
      activeRef.current = next // set now, so an ended clip can't trigger twice
      setActive(next)
      resetRef.current()
    }

    const tick = (now: number) => {
      const dt = now - last
      last = now
      const clip = clipFor(activeRef.current)
      const hold = pausedRef.current || !inViewRef.current

      if (hold) {
        if (clip && !clip.paused) {
          clip.pause()
          heldByUs = clip
        }
      } else {
        if (heldByUs) {
          if (heldByUs === clip) heldByUs.play().catch(() => {})
          heldByUs = null
        }
        elapsed += dt
        if (clip) {
          // Steps with a clip advance when the clip ends; the bar follows it.
          const d = clip.duration
          if (Number.isFinite(d) && d > 0) {
            if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(clip.currentTime / d, 1)})`
            if (clip.ended || clip.currentTime >= d - 0.05) advance()
          } else if (elapsed > 12000) {
            advance() // safety: a clip that never loads can't stall the loop
          }
        } else {
          // Photo / placeholder steps use the fixed timer.
          const p = Math.min(elapsed / stepAdvanceMs, 1)
          if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
          if (p >= 1) advance()
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const go = (i: number) => {
    if (i === activeRef.current) {
      // re-clicking the current step replays its clip from the start
      const clip = document.querySelector<HTMLVideoElement>(`#${ROOT_ID} video[data-step="${i}"]`)
      if (clip) {
        clip.currentTime = 0
        if (!pausedRef.current) clip.play().catch(() => {})
      }
    }
    activeRef.current = i
    setActive(i)
    resetRef.current()
    if (reducedRef.current) requestAnimationFrame(() => barRef.current && (barRef.current.style.transform = 'scaleX(1)'))
  }

  const togglePause = () => {
    const next = !pausedRef.current
    pausedRef.current = next
    setPaused(next)
  }

  return (
    <section
      id={ROOT_ID}
      aria-labelledby={`${ROOT_ID}-title`}
      className="flex min-h-screen items-center overflow-x-clip bg-white py-12 md:py-14"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-16">
          {/* LEFT: side media — desktop only */}
          {!isMobile && (
            <div className="relative lg:order-1" data-reveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[28px] bg-ivory shadow-lifted">
                {sellSteps.map((step, i) => (
                  <div
                    key={step.id}
                    aria-hidden={i !== active}
                    className={cn('absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none', i === active ? 'z-10 opacity-100' : 'pointer-events-none opacity-0')}
                  >
                    <StepVisual index={i} active={i === active} />
                  </div>
                ))}
                <MediaOverlay index={active} paused={paused} onToggle={togglePause} />
              </div>
            </div>
          )}

          {/* RIGHT: the step list */}
          <div className="lg:order-2" data-reveal data-reveal-delay="0.1">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{sellSectionEyebrow}</p>
            <h2 id={`${ROOT_ID}-title`} className="es-sparkle font-heading mt-3 text-[clamp(1.9rem,3.8vw,2.75rem)] leading-[1.04] font-bold text-brown">
              {sellSectionTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-muted md:text-base">{sellSectionIntro}</p>

            <ol className="mt-5">
              {sellSteps.map((step, i) => {
                const Icon = stepIcons[step.icon] ?? Calculator
                const on = i === active
                return (
                  <li key={step.id} className="border-b border-hairline last:border-b-0">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={on ? 'step' : undefined}
                      aria-expanded={on}
                      data-ripple
                      className="group relative flex w-full items-start gap-3.5 rounded-xl py-2.5 text-left md:py-3"
                    >
                      <span
                        data-on={on ? '' : undefined}
                        className={cn(
                          'es-pulse mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 motion-reduce:transition-none',
                          on ? 'border-transparent bg-olive text-white' : 'border-hairline bg-white text-ink-muted group-hover:text-brown'
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="text-[11px] font-semibold text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                          <span
                            className={cn(
                              'font-heading text-[19px] leading-snug font-bold transition-colors duration-300 motion-reduce:transition-none md:text-[22px]',
                              on ? 'text-brown' : 'text-ink-muted group-hover:text-brown'
                            )}
                          >
                            {step.title}
                          </span>
                        </span>

                        {/* description + timer bar — only the active step expands */}
                        <span
                          className={cn(
                            'grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                            on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                          )}
                        >
                          <span className="overflow-hidden">
                            <span className="mt-1.5 block max-w-md text-[14px] leading-relaxed text-ink-muted">{step.description}</span>
                            <span aria-hidden="true" className="mt-2.5 block h-[3px] w-full overflow-hidden rounded-full bg-hairline">
                              <span ref={on ? barRef : undefined} className="block h-full w-full origin-left rounded-full bg-olive" style={{ transform: 'scaleX(0)' }} />
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>

                    {/* MOBILE: the active step's media, inline right under its text */}
                    {isMobile && on && (
                      <div className="relative mb-4 aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-ivory shadow-lifted">
                        <StepVisual index={i} active />
                        <MediaOverlay index={i} paused={paused} onToggle={togglePause} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <TextRollButton variant="solid" href="/sell">
                Get an offer today
              </TextRollButton>
              <TextRollButton variant="link" href={sellStepsCta.href} arrow>
                {sellStepsCta.label}
              </TextRollButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
