'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A horizontal swipe row with scroll-snap and prev/next arrows (fine pointers,
 * from 768px). The cards inside are server-rendered children; this only owns
 * the scroller and the two arrow buttons. Shows the "Drag" cursor label.
 */
export default function ScrollRow({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: true })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const next = { left: el.scrollLeft > 8, right: el.scrollLeft < el.scrollWidth - el.clientWidth - 8 }
    setEdges((p) => (p.left === next.left && p.right === next.right ? p : next))
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const step = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 280) + 16), behavior: 'smooth' })
  }

  const arrow =
    'absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-white text-ink shadow-card transition-colors duration-300 hover:bg-bg-warm md:flex'

  return (
    <div className={cn('relative', className)}>
      <div
        ref={ref}
        onScroll={update}
        role="region"
        aria-label={label}
        tabIndex={0}
        data-cursor="drag"
        data-draw-group
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {edges.left && (
        <button type="button" onClick={() => step(-1)} className={cn(arrow, '-left-5')}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">Scroll {label} left</span>
        </button>
      )}
      {edges.right && (
        <button type="button" onClick={() => step(1)} className={cn(arrow, '-right-5')}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">Scroll {label} right</span>
        </button>
      )}
    </div>
  )
}
