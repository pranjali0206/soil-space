'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ReactNode, ComponentPropsWithoutRef } from 'react'

type Variant = 'solid' | 'white' | 'outline-white' | 'outline-green'

const variantClasses: Record<Variant, string> = {
  solid:
    'bg-green-700 text-white hover:bg-green-900 shadow-[0_4px_20px_rgba(59,38,24,0.06)]',
  white: 'bg-white text-green-900 hover:bg-mist',
  'outline-white':
    'border-2 border-white/80 text-white hover:bg-white/10 bg-transparent',
  'outline-green':
    'border-2 border-green-700 text-green-700 hover:bg-green-50 bg-transparent',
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
}: TextRollButtonProps) {
  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold',
    'transition-colors duration-200 active:scale-[0.97] select-none',
    'motion-reduce:transition-none',
    size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm',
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
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {inner}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {inner}
    </button>
  )
}

export type { TextRollButtonProps }
export type TextRollButtonNativeProps = ComponentPropsWithoutRef<'button'>
