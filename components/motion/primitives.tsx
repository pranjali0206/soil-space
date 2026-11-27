import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

/**
 * Motion primitives — thin, server-safe wrappers. Each renders its element in
 * the FINISHED state with a data attribute; MotionProvider (client, loaded on
 * idle) rewinds and replays it with the shared timing in lib/motion.ts. No JS
 * or reduced motion = the finished design, untouched.
 *
 *   <Reveal>        fade + rise once on enter          [data-reveal]
 *   <Stagger>       direct children rise in sequence   [data-stagger]
 *   <ImageReveal>   curtain opens, image settles       [data-clip]
 *   <Parallax>      slow depth drift (desktop)         [data-parallax]
 *   <Magnetic>      ≤8px pull toward the pointer       [data-magnetic]
 *   <WordReveal>    plain-text heading, word by word   (h2s are split automatically;
 *                   this opts any other plain-text element in)
 */
type Poly<T extends ElementType> = { as?: T; children?: ReactNode } & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children'>

export function Reveal<T extends ElementType = 'div'>({ as, delay, ...rest }: Poly<T> & { delay?: number }) {
  const Tag = (as ?? 'div') as ElementType
  return <Tag data-reveal="" data-reveal-delay={delay} {...rest} />
}

export function Stagger<T extends ElementType = 'div'>({ as, ...rest }: Poly<T>) {
  const Tag = (as ?? 'div') as ElementType
  return <Tag data-stagger="" {...rest} />
}

export function ImageReveal<T extends ElementType = 'div'>({ as, ...rest }: Poly<T>) {
  const Tag = (as ?? 'div') as ElementType
  return <Tag data-clip="" {...rest} />
}

export function Parallax<T extends ElementType = 'div'>({ as, speed = 0.1, ...rest }: Poly<T> & { speed?: number }) {
  const Tag = (as ?? 'div') as ElementType
  return <Tag data-parallax={speed} {...rest} />
}

export function Magnetic<T extends ElementType = 'span'>({ as, ...rest }: Poly<T>) {
  const Tag = (as ?? 'span') as ElementType
  return <Tag data-magnetic="" {...rest} />
}

export function WordReveal<T extends ElementType = 'p'>({ as, ...rest }: Poly<T>) {
  const Tag = (as ?? 'p') as ElementType
  return <Tag data-words="" {...rest} />
}
