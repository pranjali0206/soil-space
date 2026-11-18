'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'
import { TreePine, Award, Droplets, type LucideIcon } from 'lucide-react'
import { consciousCommitment } from '@/data/site'
import WordReveal from '@/components/motion/WordReveal'

const iconMap: Record<string, LucideIcon> = {
  TreePine,
  Award,
  Droplets,
}

function LitWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  )
}

/** Deterministic pseudo-random from index — avoids hydration mismatch */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}

const LEAF_COUNT = 12

const leaves = Array.from({ length: LEAF_COUNT }, (_, i) => ({
  id: i,
  left: 4 + seeded(i, 1) * 92,
  size: 10 + seeded(i, 2) * 10,
  duration: 14 + seeded(i, 3) * 12,
  delay: seeded(i, 4) * 14,
  opacity: 0.08 + seeded(i, 5) * 0.12,
  drift: -24 + seeded(i, 6) * 48,
}))

function LeafShape({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 21C7 17 4 12.5 4 8.5C4 5 7 3 12 3C17 3 20 5 20 8.5C20 12.5 17 17 12 21Z"
        fill="#E3EFE6"
      />
      <path d="M12 20V7" stroke="#F1F7F2" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

export default function ConsciousCommitment() {
  const sectionRef = useRef<HTMLElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.85', 'end 0.45'],
  })

  const words = consciousCommitment.paragraph.split(' ')

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-28"
      aria-labelledby="commitment-heading"
    >
      {/* Nature image placeholder — asset slot: /images/nature-commitment.png (1920×900), see public/images/README.md */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, #1E3D2B 0%, #2F6B45 38%, #3B2618 100%)',
          }}
        />
        {/* organic radial shapes */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 60% 48% at 18% 78%, rgba(62,123,79,0.45) 0%, transparent 70%),
              radial-gradient(ellipse 50% 40% at 85% 18%, rgba(227,239,230,0.1) 0%, transparent 65%),
              radial-gradient(ellipse 70% 55% at 70% 90%, rgba(59,38,24,0.5) 0%, transparent 70%)
            `,
          }}
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-green-900/80" />
      </div>

      {/* drifting leaf particles */}
      {!reduced && (
        <>
          <style>{`
            @keyframes es-leaf-float {
              0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
              8% { opacity: var(--leaf-opacity); }
              90% { opacity: var(--leaf-opacity); }
              100% { transform: translateY(-105vh) translateX(var(--leaf-drift)) rotate(50deg); opacity: 0; }
            }
          `}</style>
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {leaves.map((leaf) => (
              <span
                key={leaf.id}
                className="absolute bottom-[-24px]"
                style={
                  {
                    left: `${leaf.left}%`,
                    '--leaf-opacity': leaf.opacity,
                    '--leaf-drift': `${leaf.drift}px`,
                    animation: `es-leaf-float ${leaf.duration}s linear ${leaf.delay}s infinite`,
                    opacity: 0,
                  } as React.CSSProperties
                }
              >
                <LeafShape size={leaf.size} />
              </span>
            ))}
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 md:px-8 text-center">
        <WordReveal
          as="h2"
          className="font-heading text-[28px] leading-tight text-white md:text-[44px] font-bold mb-8 md:mb-10"
        >
          {consciousCommitment.heading}
        </WordReveal>
        <span id="commitment-heading" className="sr-only">
          {consciousCommitment.heading}
        </span>

        {/* scroll-lit paragraph */}
        <p
          ref={paragraphRef}
          className="mx-auto max-w-3xl text-lg leading-relaxed text-white md:text-xl mb-12 md:mb-16"
          aria-label={consciousCommitment.paragraph}
        >
          {reduced
            ? consciousCommitment.paragraph
            : words.map((word, i) => (
                <LitWord
                  key={i}
                  word={word}
                  index={i}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))}
        </p>

        <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {consciousCommitment.points.map((point, i) => {
            const Icon = iconMap[point.icon] ?? TreePine
            return (
              <motion.li
                key={point.label}
                className="flex flex-col items-center gap-3"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Icon className="h-5 w-5 text-green-100" aria-hidden="true" />
                </span>
                <span className="max-w-[280px] text-sm font-medium leading-snug text-white/90 md:text-base">
                  {point.label}
                </span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
