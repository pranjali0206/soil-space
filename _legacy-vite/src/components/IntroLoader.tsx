import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface IntroLoaderProps {
  onComplete: () => void
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const shown = sessionStorage.getItem('es-intro-shown')
    if (shown) {
      setShow(false)
      onComplete()
      return
    }
    const timer = setTimeout(() => {
      setShow(false)
      sessionStorage.setItem('es-intro-shown', '1')
      onComplete()
    }, 1400)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-cream"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            className="mb-6"
          >
            <motion.path
              d="M32 56 C32 56 16 40 16 28 C16 16 24 8 32 8 C32 8 28 20 32 32 C36 20 32 8 32 8 C40 8 48 16 48 28 C48 40 32 56 32 56Z"
              stroke="#C8693B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M32 56 L32 32"
              stroke="#3E7B4F"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M26 42 C26 42 29 38 32 38"
              stroke="#3E7B4F"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M38 36 C38 36 35 33 32 34"
              stroke="#3E7B4F"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <motion.span
            className="font-heading text-2xl text-soil tracking-tight"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Earth Spaces
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
