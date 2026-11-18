'use client'

import Link from 'next/link'
import {
  Globe,
  ArrowUpRight,
  FileCheck,
  Receipt,
  Shield,
  Landmark,
  type LucideIcon,
} from 'lucide-react'
import { serviceIconRow } from '@/data/site'
import Reveal from '@/components/motion/Reveal'

const icons: Record<string, LucideIcon> = {
  Globe,
  ArrowUpRight,
  FileCheck,
  Receipt,
  Shield,
  Landmark,
}

/** §5.8 — NoBroker-style service icon row */
export default function ServiceIconRow() {
  return (
    <section className="bg-white py-12 md:py-16">
      <Reveal className="mx-auto max-w-[1240px] px-4 md:px-8" amount={0.3}>
        <ul className="grid grid-cols-3 gap-x-2 gap-y-8 md:grid-cols-6">
          {serviceIconRow.map((item) => {
            const Icon = icons[item.icon] ?? Shield
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group relative flex flex-col items-center gap-3 text-center"
                >
                  {item.pill && (
                    <span className="absolute -top-4 rounded-full bg-marigold px-2 py-0.5 text-[10px] font-semibold text-soil-900">
                      {item.pill}
                    </span>
                  )}
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-green-100 group-hover:shadow-[0_4px_20px_rgba(59,38,24,0.06)]">
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ink transition-colors group-hover:text-green-700">
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}
