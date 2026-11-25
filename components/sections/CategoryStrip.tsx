import Link from 'next/link'
import { Building2, FileSearch, Globe, HandCoins, Home, Landmark, Stamp, TrendingUp, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { categoryTabs, categoryStripIntro } from '@/data/categories'

const TONE = { burgundy: 'bg-burgundy', olive: 'bg-olive', brown: 'bg-brown' } as const

const ICONS: Record<string, LucideIcon> = { Building2, FileSearch, Globe, HandCoins, Home, Landmark, Stamp, TrendingUp }

/**
 * Brief §7.3 — the category strip rises from the hero's bottom edge and
 * overlaps it by 48px. Eight line icons, each on a solid brown, burgundy or
 * olive tile, lifting 6px on hover. A swipe row with scroll-snap on mobile. Server component:
 * entrance and hover are CSS only.
 */
export default function CategoryStrip() {
  return (
    <div id="category-strip" className="relative z-10 -mt-12 px-4 md:px-8">
      <nav
        aria-labelledby="category-strip-heading"
        className="es-rise relative mx-auto max-w-[1180px] rounded-[28px] border border-hairline bg-white"
        style={{ animationDelay: '0.35s' }}
      >
        <div className="px-5 pt-7 text-center md:px-10 md:pt-10">
          <h2
            id="category-strip-heading"
            className="font-heading text-[26px] leading-tight font-bold text-brown md:text-[34px]"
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
            '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          )}
        >
          {categoryTabs.map((tab, i) => {
            const Icon = ICONS[tab.icon] ?? Home
            return (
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
                    'relative flex h-[76px] w-[76px] items-center justify-center rounded-[24px] md:h-[84px] md:w-[84px]',
                    TONE[tab.tone]
                  )}
                >
                  <Icon className="h-8 w-8 text-white md:h-9 md:w-9" strokeWidth={1.5} aria-hidden="true" />
                  {tab.badge && (
                    <span className="absolute -top-2 -right-2 rounded-full border-2 border-white bg-olive px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-white">
                      {tab.badge}
                    </span>
                  )}
                </span>
                <span className="text-center text-[13px] leading-tight font-semibold text-ink transition-colors duration-300 group-hover:text-burgundy md:text-[14px]">
                  {tab.label}
                </span>
              </Link>
            </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
