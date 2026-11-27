'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Mouse drag for a horizontal scroller (touch and trackpads already scroll
 * natively). Snap is suspended while dragging; on release the row glides on
 * with the throw's momentum and settles on the nearest card. A drag never
 * fires the card's click. Off under reduced motion (the row still scrolls).
 */
function useMouseDrag(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let down = false
    let moved = 0
    let startX = 0
    let startLeft = 0
    let lastX = 0
    let lastT = 0
    let v = 0

    const snapTargets = () => Array.from(el.children).map((c) => (c as HTMLElement).offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || '0'))
    const settle = (to: number) => {
      const max = el.scrollWidth - el.clientWidth
      const pts = snapTargets()
      const nearest = pts.reduce((a, b) => (Math.abs(b - to) < Math.abs(a - to) ? b : a), pts[0] ?? 0)
      el.scrollTo({ left: Math.max(0, Math.min(max, nearest)), behavior: reduced ? 'auto' : 'smooth' })
      // scrollend never fires if the row is already on that card, so also time out
      const restore = () => {
        el.style.scrollSnapType = ''
        el.removeEventListener('scrollend', restore)
      }
      el.addEventListener('scrollend', restore, { once: true })
      window.setTimeout(restore, 700)
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true
      moved = 0
      startX = lastX = e.clientX
      startLeft = el.scrollLeft
      lastT = performance.now()
      v = 0
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - startX
      if (moved === 0 && Math.abs(dx) < 5) return
      if (moved === 0) {
        el.setPointerCapture(e.pointerId)
        el.style.scrollSnapType = 'none'
        el.dataset.dragging = ''
      }
      moved = Math.abs(dx)
      el.scrollLeft = startLeft - dx
      const now = performance.now()
      const dt = Math.max(1, now - lastT)
      v = 0.8 * ((lastX - e.clientX) / dt) + 0.2 * v // px per ms, smoothed
      lastX = e.clientX
      lastT = now
    }
    const onUp = (e: PointerEvent) => {
      if (!down) return
      down = false
      if (moved === 0) return
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
      delete el.dataset.dragging
      // momentum: project the throw forward (decaying), then snap to a card
      settle(el.scrollLeft + (reduced ? 0 : v * 260))
    }
    // swallow the click that ends a drag so cards don't open
    const onClick = (e: MouseEvent) => {
      if (moved > 5) {
        e.preventDefault()
        e.stopPropagation()
        moved = 0
      }
    }
    const noNativeDrag = (e: DragEvent) => e.preventDefault()

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('dragstart', noNativeDrag)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('dragstart', noNativeDrag)
    }
  }, [ref])
}

/**
 * A horizontal swipe row with scroll-snap and prev/next arrows (fine pointers,
 * from 768px). The cards inside are server-rendered children; this only owns
 * the scroller and the two arrow buttons. Shows the "Drag" cursor label.
 */
export default function ScrollRow({
  label,
  children,
  className,
  stagger = false,
}: {
  label: string
  children: ReactNode
  className?: string
  /** cards rise one after another when the row enters (MotionProvider) */
  stagger?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: true })
  useMouseDrag(ref)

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
        data-stagger={stagger ? '' : undefined}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-4 md:scroll-px-0 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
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
