'use client'

import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const

interface WordRevealProps {
  children: string
  /** animate on mount instead of waiting for in-view */
  immediate?: boolean
  /** seconds before the first word starts */
  delay?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  id?: string
}

export default function WordReveal({
  children,
  immediate = false,
  delay = 0,
  className,
  as: Tag = 'span',
  id,
}: WordRevealProps) {
  const reduced = useReducedMotion()
  const words = children.split(' ')

  const MotionTag = motionTags[Tag]

  if (reduced) {
    return (
      <MotionTag
        id={id}
        className={className}
        initial={{ opacity: 0 }}
        {...(immediate
          ? { animate: { opacity: 1 } }
          : { whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.3 } })}
        transition={{ duration: 0.4, delay }}
      >
        {children}
      </MotionTag>
    )
  }

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{children}</span>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom mr-[0.28em] last:mr-0 pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            {...(immediate
              ? { animate: { y: '0%' } }
              : { whileInView: { y: '0%' }, viewport: { once: true, amount: 0.3 } })}
            transition={{ duration: 0.65, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
