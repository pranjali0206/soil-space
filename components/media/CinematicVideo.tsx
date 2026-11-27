'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CinematicVideoSources {
  /** /media/video/<name>/desktop.webm */
  desktopWebm?: string
  desktopMp4?: string
  mobileWebm?: string
  mobileMp4?: string
  /** poster/<name>.avif — this is the LCP image for the hero */
  posterAvif: string
  posterWebp: string
  /** Final fallback for <img>, usually the WebP */
  posterFallback?: string
}

interface CinematicVideoProps {
  sources: CinematicVideoSources
  /** Decorative description for the poster. Decorative videos are aria-hidden. */
  posterAlt?: string
  /** The hero gets preload="metadata" and a visible pause button. */
  isHero?: boolean
  className?: string
  /** 'cover' fills the section; 'contain' is for strips. */
  fit?: 'cover' | 'contain'
  /** extra classes for the pause button, e.g. to move it clear of an overlapping card */
  pauseClassName?: string
}

type Connection = { saveData?: boolean; effectiveType?: string }

const PAUSE_KEY = 'es-video-paused'

/**
 * Brief §9.7 — the poster is a real <picture> underneath the video, so it is
 * what Lighthouse measures as the LCP element. The video fades in over 600ms on
 * the `playing` event, and never loads at all when the visitor has asked for
 * less: reduced motion, Save-Data, a 2G connection, or a previous manual pause.
 */
export default function CinematicVideo({
  sources,
  posterAlt = '',
  isHero = false,
  className,
  fit = 'cover',
  pauseClassName,
}: CinematicVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // posterOnly starts true so the server render and the first paint are always
  // just the poster. Nothing about the video is decided until the client says so.
  const [posterOnly, setPosterOnly] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [nearViewport, setNearViewport] = useState(false)

  const hasVideo = Boolean(
    sources.desktopWebm || sources.desktopMp4 || sources.mobileWebm || sources.mobileMp4
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const conn = (navigator as Navigator & { connection?: Connection }).connection
    const slow = conn?.saveData === true || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g'

    let wasPaused = false
    try {
      wasPaused = sessionStorage.getItem(PAUSE_KEY) === '1'
    } catch {
      wasPaused = false
    }

    const decide = () => {
      setIsMobile(mq.matches)
      setPaused(wasPaused)
      setPosterOnly(!hasVideo || reduced.matches || slow || wasPaused)
    }
    decide()

    mq.addEventListener('change', decide)
    reduced.addEventListener('change', decide)
    return () => {
      mq.removeEventListener('change', decide)
      reduced.removeEventListener('change', decide)
    }
  }, [hasVideo])

  // Load near the viewport, play when visible, pause when off-screen.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || posterOnly) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearViewport(true)
        const v = videoRef.current
        if (!v) return
        if (entry.isIntersecting) void v.play().catch(() => setPlaying(false))
        else v.pause()
      },
      { rootMargin: '200px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [posterOnly])

  const togglePause = () => {
    const v = videoRef.current
    const next = !paused
    setPaused(next)
    try {
      sessionStorage.setItem(PAUSE_KEY, next ? '1' : '0')
    } catch {
      /* private mode — the choice just does not persist */
    }
    if (!v) return
    if (next) {
      v.pause()
    } else {
      void v.play().catch(() => setPlaying(false))
    }
  }

  const webm = isMobile ? (sources.mobileWebm ?? sources.desktopWebm) : sources.desktopWebm
  const mp4 = isMobile ? (sources.mobileMp4 ?? sources.desktopMp4) : sources.desktopMp4
  const objectFit = fit === 'cover' ? 'object-cover' : 'object-contain'

  return (
    <div ref={wrapRef} className={cn('absolute inset-0 overflow-hidden', className)}>
      {/* The poster is a real image, so it is the LCP candidate. */}
      <picture>
        <source srcSet={sources.posterAvif} type="image/avif" />
        <source srcSet={sources.posterWebp} type="image/webp" />
        {/* A plain <picture>/<img>, not next/image: the poster has to be the LCP
            element itself, with fetchpriority=high and no lazy wrapper. */}
        <img
          src={sources.posterFallback ?? sources.posterWebp}
          alt={posterAlt}
          aria-hidden={posterAlt ? undefined : 'true'}
          className={cn('h-full w-full', objectFit)}
          fetchPriority={isHero ? 'high' : 'auto'}
          decoding={isHero ? 'sync' : 'async'}
          loading={isHero ? 'eager' : 'lazy'}
        />
      </picture>

      {!posterOnly && nearViewport && (
        <video
          ref={videoRef}
          className={cn(
            'absolute inset-0 h-full w-full transition-opacity duration-[600ms]',
            objectFit,
            playing && !paused ? 'opacity-100' : 'opacity-0'
          )}
          autoPlay
          muted
          playsInline
          loop
          preload={isHero ? 'metadata' : 'none'}
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setPosterOnly(true)}
        >
          {webm && <source src={webm} type="video/webm" />}
          {mp4 && <source src={mp4} type="video/mp4" />}
        </video>
      )}

      {isHero && !posterOnly && (
        <button
          type="button"
          onClick={togglePause}
          className={cn('absolute right-4 bottom-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory bg-brown text-white transition-colors hover:bg-burgundy', pauseClassName)}
        >
          {paused ? (
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          )}
          <span className="sr-only">{paused ? 'Play background video' : 'Pause background video'}</span>
        </button>
      )}
    </div>
  )
}
