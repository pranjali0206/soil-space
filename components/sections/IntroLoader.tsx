'use client'

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const
const SESSION_KEY = 'es-intro-shown'

/** §5.1 — first visit per session only, max 1.4s */
export default function IntroLoader() {
  const reduced = useReducedMotion()
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (reduced) return
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      return
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration gate: loader must stay hidden on the server render and appear only after the client confirms first visit this session
    setShow(true)
    const t = setTimeout(() => setShow(false), 1400)
    return () => clearTimeout(t)
  }, [reduced])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease: EASE }}
          aria-hidden="true"
        >
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="mb-5">
            {/* stem */}
            <motion.path
              d="M36 62 C36 50 36 42 36 34"
              stroke="#2F6B45"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
            {/* left leaf */}
            <motion.path
              d="M36 40 C30 40 22 36 20 26 C30 26 36 31 36 40Z"
              stroke="#3E7B4F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            />
            {/* right leaf */}
            <motion.path
              d="M36 34 C42 34 50 29 52 18 C41 18 36 24 36 34Z"
              stroke="#2F6B45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.45, ease: EASE }}
            />
            {/* soil line */}
            <motion.path
              d="M22 62 L50 62"
              stroke="#8A5A3C"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
            />
          </svg>
          <motion.span
            className="font-heading text-2xl font-bold text-soil-900"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
          >
            Earth Spaces
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
