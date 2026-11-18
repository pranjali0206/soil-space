'use client'

import { useEffect, useState } from 'react'

export interface ScrollState {
  /** scrolled at all — the header turns to frosted glass and shrinks (brief §7.1) */
  scrolled: boolean
  /** scrolling down and far enough from the top to hide chrome */
  hidden: boolean
  /** within the very top of the page */
  atTop: boolean
}

/**
 * Scroll state for the header: shrink + glass once scrolled, hide while
 * scrolling down, return on scroll up.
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
          scrolled: y > 24,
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

