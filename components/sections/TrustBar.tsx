import { BadgeCheck, Landmark, Lock, MapPin, Scale, type LucideIcon } from 'lucide-react'
import SampleTag from '@/components/ui/SampleTag'
import { trustBarHeading, trustBarItems } from '@/data/trust'

const ICONS: Record<string, LucideIcon> = { BadgeCheck, Scale, Lock, Landmark, MapPin }

/**
 * Brief §7.4 — a thin trust bar: RERA · legal partner · escrow bank · partner
 * banks · cities. Hairline dividers and 1.5px line icons. Nothing here is
 * confirmed yet, so every value carries a visible Sample tag and nothing counts
 * up. Server component, zero client JS.
 */
export default function TrustBar() {
  return (
    <section aria-labelledby="trust-bar-heading" className="px-4 pt-10 pb-4 md:px-8 md:pt-14">
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="trust-bar-heading"
          className="mb-5 text-center text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase"
        >
          {trustBarHeading}
        </h2>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-hairline bg-hairline lg:grid-cols-5">
          {trustBarItems.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <li
                key={item.id}
                className={
                  // last item spans both columns on the 2-col layout so the grid has no hole
                  'flex items-start gap-3 bg-white px-4 py-4 md:px-5 md:py-5' +
                  (i === trustBarItems.length - 1 ? ' col-span-2 lg:col-span-1' : '')
                }
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[12px] leading-tight font-semibold text-ink-muted">{item.label}</p>
                  <p className="mt-1 text-[15px] leading-snug font-semibold text-ink tabular-nums">{item.value}</p>
                  {!item.confirmed && <SampleTag className="mt-2" />}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
