'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'

type CursorMode = 'default' | 'view' | 'drag'

const labels: Record<Exclude<CursorMode, 'default'>, string> = {
  view: 'View',
  drag: 'Drag',
}

/** §3 — desktop custom cursor: green dot + trailing ring with contextual labels */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 120, damping: 20 })
  const ringY = useSpring(y, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(fine.matches && !reduced.matches)
    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('es-cursor-active')
      return
    }
    document.documentElement.classList.add('es-cursor-active')

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.('[data-cursor]')
      const value = target?.getAttribute('data-cursor')
      setMode(value === 'view' || value === 'drag' ? value : 'default')
    }
    const onLeaveWindow = () => setVisible(false)

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeaveWindow)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
      document.documentElement.classList.remove('es-cursor-active')
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const zoomed = mode !== 'default'

  return (
    <>
      {/* native cursor hidden only over tagged elements, never site-wide */}
      <style>{`.es-cursor-active [data-cursor], .es-cursor-active [data-cursor] * { cursor: none; }`}</style>

      {/* trailing ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border-[1.5px]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: zoomed ? 64 : 36,
          height: zoomed ? 64 : 36,
          opacity: visible ? 1 : 0,
          backgroundColor: zoomed ? 'rgba(47,107,69,0.9)' : 'rgba(47,107,69,0)',
          borderColor: zoomed ? 'rgba(47,107,69,0)' : 'rgba(47,107,69,0.6)',
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence>
          {mode !== 'default' && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              className="select-none text-[11px] font-semibold text-white"
            >
              {labels[mode]}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-green-700"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? (zoomed ? 0 : 1) : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  )
}
