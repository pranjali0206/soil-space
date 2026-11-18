import Link from 'next/link'
import Image from 'next/image'
import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { categoryTabs, categoryStripIntro } from '@/data/categories'

const TINT = {
  peach: 'bg-tint-peach',
  sage: 'bg-tint-sage',
  butter: 'bg-tint-butter',
} as const

/** Concave shoulder on the panel's top corners, flowing into the hero */
function Shoulder({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn(
        'absolute -top-[39px] hidden h-10 w-10 text-white md:block',
        side === 'left' ? 'left-0 -scale-x-100' : 'right-0'
      )}
    >
      <path d="M40 40 L0 40 C24 40 40 24 40 0 Z" fill="currentColor" />
    </svg>
  )
}

/**
 * Brief §7.3 — the category strip rises from the hero's bottom edge and
 * overlaps it by 48px. Eight clay stickers, each on its own tint card, lifting
 * 6px on hover. A swipe row with scroll-snap on mobile. Server component:
 * entrance and hover are CSS only.
 */
export default function CategoryStrip() {
  return (
    <div id="category-strip" className="relative z-10 -mt-12 px-4 md:px-8">
      <nav
        aria-labelledby="category-strip-heading"
        className="es-rise relative mx-auto max-w-[1180px] rounded-[28px] bg-white shadow-lifted md:rounded-t-none"
        style={{ animationDelay: '0.35s' }}
      >
        <Shoulder side="left" />
        <Shoulder side="right" />

        <div className="px-5 pt-7 text-center md:px-10 md:pt-10">
          <h2
            id="category-strip-heading"
            className="font-heading text-[26px] leading-tight font-bold text-soil md:text-[34px]"
          >
            {categoryStripIntro.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-base">
            {categoryStripIntro.sub}
          </p>
        </div>

        <ul
          className={cn(
            'mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pt-3 pb-6 md:mt-8 md:grid md:snap-none md:grid-cols-8 md:gap-1 md:overflow-visible md:px-6 md:pb-8',
            '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            '[mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)] md:[mask-image:none]'
          )}
        >
          {categoryTabs.map((tab, i) => (
            <li
              key={tab.id}
              className="es-fade-up shrink-0 snap-start"
              style={{ animationDelay: `${0.45 + i * 0.06}s` }}
            >
              <Link
                href={tab.href}
                className="es-lift group flex w-[92px] flex-col items-center gap-2.5 rounded-[24px] px-1 py-1 md:w-auto"
              >
                <span
                  className={cn(
                    'relative flex h-[76px] w-[76px] items-center justify-center rounded-[24px] transition-shadow duration-300 group-hover:shadow-card md:h-[84px] md:w-[84px]',
                    TINT[tab.tint]
                  )}
                >
                  <Image
                    src={tab.icon}
                    alt=""
                    width={128}
                    height={128}
                    priority
                    sizes="64px"
                    className="h-[56px] w-[56px] object-contain md:h-[62px] md:w-[62px]"
                  />
                  {tab.badge && (
                    <span className="absolute -top-2 -right-2 rounded-full bg-marigold px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-ink shadow-soft">
                      {tab.badge}
                    </span>
                  )}
                  {tab.overlay === 'globe' && (
                    <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-leaf-deep">
                      <Globe className="h-3.5 w-3.5 text-white" strokeWidth={2} aria-hidden="true" />
                    </span>
                  )}
                </span>
                <span className="text-center text-[13px] leading-tight font-semibold text-ink transition-colors duration-300 group-hover:text-terracotta-text md:text-[14px]">
                  {tab.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
