'use client'

import { useEffect, useState } from 'react'

export interface ScrollState {
  /** past ~80% of the viewport height (hero) */
  scrolled: boolean
  /** scrolling down and far enough from the top to hide chrome */
  hidden: boolean
  /** within the very top of the page */
  atTop: boolean
}

/**
 * Single source of truth for header/category-nav coordination so both
 * fixed elements hide and reveal in sync.
 */
export function useScrollState(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrolled: false,
    hidden: false,
    atTop: true,
  })

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      const goingDown = y > lastY
      setState((prev) => {
        const next: ScrollState = {
          scrolled: y > window.innerHeight * 0.8,
          hidden: goingDown && y > 200,
          atTop: y < 40,
        }
        if (
          next.scrolled === prev.scrolled &&
          next.hidden === prev.hidden &&
          next.atTop === prev.atTop
        ) {
          return prev
        }
        return next
      })
      lastY = y
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return state
}

export const EASE_REVEAL = [0.22, 1, 0.36, 1] as const
