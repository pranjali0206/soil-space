import Link from 'next/link'
import { categoryTabs, categoryStripIntro } from '@/data/categories'

/** Clay 3D stickers (public/icons). NRI borrows the house sticker. */
const STICKERS: Record<string, string> = {
  sell: '/icons/sell.png',
  buy: '/icons/buy.png',
  invest: '/icons/invest.png',
  commercial: '/icons/commercial.png',
  loans: '/icons/loans.png',
  'property-check': '/icons/property-check.png',
  legal: '/icons/legal.png',
  nri: '/icons/home.png',
}

/**
 * Brief §7.3 — the category strip rises from the hero's bottom edge and overlaps
 * it. Eight soft clay 3D stickers, each on a clean white tile, lifting 6px on
 * hover. A swipe row with scroll-snap on mobile. Server component: entrance and
 * hover are CSS only.
 */
export default function CategoryStrip() {
  return (
    <div id="category-strip" className="relative z-10 mt-12 px-4 md:px-8 lg:mt-24">
      <nav
        aria-labelledby="category-strip-heading"
        className="es-rise relative mx-auto max-w-[1180px] rounded-[28px] border border-hairline bg-white"
        style={{ animationDelay: '0.35s' }}
      >
        <div className="px-5 pt-7 text-center md:px-10 md:pt-10">
          <h2 id="category-strip-heading" className="es-sparkle es-sparkle-center font-heading text-[26px] leading-tight font-bold text-brown md:text-[34px]">
            {categoryStripIntro.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-base">{categoryStripIntro.sub}</p>
        </div>

        <ul className="mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pt-3 pb-6 [scrollbar-width:none] md:mt-8 md:grid md:snap-none md:grid-cols-8 md:gap-1 md:overflow-visible md:px-6 md:pb-8 [&::-webkit-scrollbar]:hidden">
          {categoryTabs.map((tab, i) => (
            <li key={tab.id} className="es-fade-up shrink-0 snap-start" style={{ animationDelay: `${0.45 + i * 0.06}s` }}>
              <Link href={tab.href} data-ripple className="es-lift group relative flex w-[92px] flex-col items-center gap-2.5 rounded-[24px] px-1 py-1 md:w-auto">
                <span className="relative flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border border-hairline bg-white md:h-[84px] md:w-[84px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={STICKERS[tab.id] ?? '/icons/home.png'}
                    alt=""
                    width={72}
                    height={72}
                    loading="lazy"
                    className="h-[64px] w-[64px] object-contain md:h-[72px] md:w-[72px]"
                  />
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
          ))}
        </ul>
      </nav>
    </div>
  )
}
