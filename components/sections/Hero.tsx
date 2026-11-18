'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import HeroSearchCard from '@/components/sections/HeroSearchCard'
import { hero } from '@/data/search'

const EASE = [0.22, 1, 0.36, 1] as const

/** §5.2 — cinematic black-video hero */
export default function Hero() {
  const reduced = useReducedMotion()
  const [videoReady, setVideoReady] = useState(false)

  const fadeUp = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        }

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[max(100vh,680px)] items-center bg-black pb-44 md:pb-52"
    >
      {/* Background video — stays pure black until /videos/hero.mp4 exists */}
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: videoReady ? 1 : 0 }}
        src={hero.videoSrc}
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => setVideoReady(true)}
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* Bottom gradient so the category strip reads well */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[60%] bg-gradient-to-t from-black via-black/55 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1240px] px-4 pt-32 md:px-8 md:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left — copy */}
          <div className="text-white">
            <span
              className="es-fade-up mb-6 inline-flex items-center rounded-full border border-white/30 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm md:text-sm"
              style={{ animationDelay: '0.1s' }}
            >
              {hero.eyebrow}
            </span>

            {/* CSS-keyframe word reveal: paints and animates before hydration (LCP) */}
            <h1 className="font-heading mb-6 text-[38px] leading-[1.12] font-bold md:text-[56px] lg:text-[68px] lg:leading-[1.08]">
              <span className="sr-only">{hero.headline}</span>
              <span aria-hidden="true">
                {hero.headline.split(' ').map((word, i) => (
                  <span key={i} className="inline-block align-bottom">
                    <span
                      className="es-hero-word inline-block"
                      style={{ animationDelay: `${0.15 + i * 0.06}s` }}
                    >
                      {word}
                    </span>
                    {' '}
                  </span>
                ))}
              </span>
            </h1>

            <p
              className="es-fade-up mb-7 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
              style={{ animationDelay: '0.9s' }}
            >
              {hero.sub}
            </p>

            <motion.div {...fadeUp(1.3)}>
              <Dialog>
                <DialogTrigger
                  render={
                    <button
                      type="button"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
                    />
                  }
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:border-white group-hover:bg-white/10">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                  Watch how it works
                </DialogTrigger>
                <DialogContent className="max-w-3xl border-none bg-black p-0">
                  <DialogTitle className="sr-only">How Earth Spaces works</DialogTitle>
                  <video
                    className="aspect-video w-full rounded-lg bg-black"
                    src={hero.videoSrc}
                    controls
                    autoPlay
                    playsInline
                  />
                </DialogContent>
              </Dialog>
            </motion.div>

            <p
              className="es-fade-up mt-8 max-w-lg text-xs leading-relaxed text-white/50"
              style={{ animationDelay: '1.2s' }}
            >
              {hero.footnote}
            </p>
          </div>

          {/* Right — search card */}
          <motion.div
            className="w-full lg:justify-self-end"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduced ? 0.2 : 0.9, ease: EASE }}
          >
            <HeroSearchCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
