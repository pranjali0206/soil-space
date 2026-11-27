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

/*
 * House geometry, in a 1200 × 240 roof box that scales with the width.
 *  - Roof: a burgundy band 28 units deep, pitched 0.4 (≈22°), overhanging the
 *    walls: its outer line runs (0,240) → apex (600,0) → (1200,240), its inner
 *    line (70,240) → (600,28) → (1130,240).
 *  - Walls stand at x = 84 and 1116 (7% in from each edge). The inner roof line
 *    crosses x = 84 at y = 234.4, i.e. 0.47% of the width above the roof's
 *    bottom — so the walls box starts with `-mt-[0.47%]` and `mx-[7%]` and its
 *    corners land exactly on the roof (percent margins resolve against width).
 *  - Chimney on the right slope, its base hidden behind the band.
 *  - The leaf mark sits high in the gable like an attic window.
 */
const ROOF_BAND = '0,240 600,0 1200,240 1130,240 600,28 70,240'
const GABLE = '84,234.4 600,28 1116,234.4 1116,240 84,240'
const LEAF =
  'M14 25C14 25 5 18.5 5 11.5C5 6.5 9 3 14 3C14 3 12 8.5 14 14C16 8.5 14 3 14 3C19 3 23 6.5 23 11.5C23 18.5 14 25 14 25Z'

/**
 * Brief §7.3 — "Where would you like to begin?", drawn as a house.
 * Desktop: the heading sits in the roof's gable; the subline and the eight clay
 * stickers fill the walls. Phones: a smaller roof, everything inside the walls,
 * stickers as a snap swipe row. Server component: entrance and hover are CSS.
 */
export default function CategoryStrip() {
  return (
    <div id="category-strip" className="relative z-10 mt-12 px-4 md:mt-16 md:px-8">
      <nav
        aria-labelledby="category-strip-heading"
        className="es-rise relative mx-auto max-w-[1180px]"
        style={{ animationDelay: '0.35s' }}
      >
        {/* Roof */}
        <svg viewBox="0 0 1200 240" className="block h-auto w-full" aria-hidden="true">
          <rect x="852" y="38" width="76" height="14" rx="3" className="fill-burgundy" />
          <rect x="860" y="46" width="60" height="96" className="fill-burgundy" />
          <polygon points={GABLE} className="fill-white" />
          <polygon points={ROOF_BAND} className="fill-burgundy" />
          <path d={LEAF} transform="translate(578 84) scale(1.6)" className="fill-olive" />
          <path d="M14 25V14" transform="translate(578 84) scale(1.6)" className="stroke-white" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>

        {/* Walls */}
        {/* flow-root: the heading's negative margin must not collapse through and drag the walls up */}
        <div className="relative flow-root mx-[7%] -mt-[0.47%] border-x-[1.5px] border-b-[1.5px] border-brown-line bg-white px-3 pt-6 pb-6 text-center md:px-8 md:pb-8 lg:pt-0">
          {/* lg+: pulled up into the gable; the roof's lowest 48px is wide enough for it */}
          <h2
            id="category-strip-heading"
            className="es-sparkle es-sparkle-center font-heading text-[26px] leading-tight font-bold text-brown md:text-[34px] lg:-mt-12"
          >
            {categoryStripIntro.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-base">{categoryStripIntro.sub}</p>

          <ul className="-mx-3 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 pt-3 pb-1 text-left [scrollbar-width:none] md:mx-0 md:mt-8 md:grid md:snap-none md:grid-cols-4 md:gap-y-6 md:overflow-visible md:px-0 lg:grid-cols-8 lg:gap-1 [&::-webkit-scrollbar]:hidden">
            {categoryTabs.map((tab, i) => (
              <li key={tab.id} className="es-fade-up shrink-0 snap-start" style={{ animationDelay: `${0.45 + i * 0.06}s` }}>
                <Link href={tab.href} data-ripple className="es-lift-tilt group relative flex w-[92px] flex-col items-center gap-2.5 rounded-[24px] px-1 py-1 md:w-auto">
                  <span className="es-tilt-face relative flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border border-hairline bg-white md:h-[84px] md:w-[84px]">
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
        </div>
      </nav>
    </div>
  )
}
