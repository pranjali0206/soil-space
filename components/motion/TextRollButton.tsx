'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ReactNode, ComponentPropsWithoutRef } from 'react'

/**
 * Brief §6 — four CTA levels, and only four.
 *
 *   solid         Primary.   Filled terracotta pill. Header, hero, Check your
 *                            value, Final CTA, mobile sticky bar.
 *   brass         Premium.   Brass outline on espresso. Platinum only.
 *   outline-soil  Secondary. Soil outline pill, at most one per section.
 *   link          Tertiary.  Terracotta text link with an arrow.
 *
 * `white` and `outline-white` are the over-video forms of primary and
 * secondary, for the hero and any espresso surface.
 *
 * Primary buttons only ever get *darker* on hover, never lighter.
 */
type Variant =
  | 'solid'
  | 'brass'
  | 'outline-soil'
  | 'link'
  | 'white'
  | 'outline-white'
  /** @deprecated use 'outline-soil' — kept so v1 call sites keep compiling */
  | 'outline-green'

const variantClasses: Record<Variant, string> = {
  solid:
    'es-liquid-edge bg-terracotta text-white hover:bg-terracotta-hover shadow-soft',
  brass:
    'border-2 border-brass bg-transparent text-brass hover:bg-brass/10',
  'outline-soil':
    'border-2 border-soil bg-transparent text-soil hover:bg-tint-peach',
  link:
    'bg-transparent px-0 py-0 text-terracotta-text underline-offset-4 hover:underline',
  white: 'bg-white text-soil hover:bg-bg-warm',
  'outline-white':
    'border-2 border-white/80 bg-transparent text-white hover:bg-white/10',
  'outline-green':
    'border-2 border-soil bg-transparent text-soil hover:bg-tint-peach',
}

interface TextRollButtonProps {
  children: ReactNode
  variant?: Variant
  href?: string
  arrow?: boolean
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  size?: 'md' | 'lg'
  /** Brief §8 — magnetic pull (≤8px), fine pointers only; MagneticEnhancer does the work */
  magnetic?: boolean
}

export default function TextRollButton({
  children,
  variant = 'solid',
  href,
  arrow = false,
  className,
  onClick,
  type = 'button',
  size = 'md',
  magnetic = false,
}: TextRollButtonProps) {
  const isLink = variant === 'link'
  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 font-semibold',
    'transition-colors duration-300 select-none',
    'motion-reduce:transition-none',
    isLink
      ? 'min-h-6 text-sm'
      : cn(
          'rounded-full active:scale-[0.97]',
          size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'
        ),
    variantClasses[variant],
    className
  )

  const inner = (
    <>
      <span className="relative block overflow-hidden">
        {/* resting label */}
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[110%] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          {children}
        </span>
        {/* rolling duplicate */}
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:hidden"
        >
          {children}
        </span>
      </span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick} data-magnetic={magnetic ? '' : undefined}>
        {inner}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} data-magnetic={magnetic ? '' : undefined}>
      {inner}
    </button>
  )
}

export type { TextRollButtonProps }
export type TextRollButtonNativeProps = ComponentPropsWithoutRef<'button'>
