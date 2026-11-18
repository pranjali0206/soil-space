import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Award, Droplets } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const commitmentPoints = [
  { icon: Leaf, text: 'A tree planted for every deal' },
  { icon: Award, text: 'Green Property badge for solar, rainwater harvesting and green cover' },
  { icon: Droplets, text: 'Soil and water details on every land listing' },
]

function ScrollLitText({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.4'],
  })

  const words = text.split(' ')

  return (
    <p
      ref={containerRef}
      className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-cream/90"
    >
      {words.map((word, i) => (
        <Word key={i} index={i} total={words.length} progress={scrollYProgress}>
          {word}
        </Word>
      ))}
    </p>
  )
}

function Word({
  children,
  index,
  total,
  progress,
}: {
  children: string
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {children}
    </motion.span>
  )
}

const particles = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${10 + Math.random() * 80}%`,
  size: 4 + Math.random() * 6,
  duration: 8 + Math.random() * 6,
  delay: Math.random() * 5,
  opacity: 0.08 + Math.random() * 0.12,
}))

export default function Commitment() {
  const { ref, inView } = useInView(0.2)
  const reduced = useReducedMotion()

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2a4a35 0%, #3E7B4F 30%, #5B3A29 100%)',
      }}
    >
      {!reduced &&
        particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-leaf-light pointer-events-none"
            style={{
              left: p.left,
              bottom: '-10px',
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animation: `floatUp ${p.duration}s ${p.delay}s linear infinite`,
            }}
          />
        ))}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0); opacity: var(--tw-opacity, 0.1); }
          50% { transform: translateY(-50vh) translateX(15px); }
          100% { transform: translateY(-110vh) translateX(-10px); opacity: 0; }
        }
      `}</style>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8 text-center">
        <motion.h2
          className="font-heading text-3xl md:text-5xl font-semibold text-cream mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          We don't just sell land. We honour it.
        </motion.h2>

        <div className="mb-16">
          <ScrollLitText text="Every property is part of the earth that feeds and shelters us. That's why every deal closed on Earth Spaces plants trees, and every eco-friendly home gets the recognition it deserves." />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
          {commitmentPoints.map((point, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center gap-3 text-cream/90"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.3 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center">
                <point.icon className="w-5 h-5 text-marigold" />
              </div>
              <p className="text-sm md:text-base font-medium leading-snug">{point.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
