import Link from 'next/link'
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import SampleTag from '@/components/ui/SampleTag'
import { site, footerColumns } from '@/data/site'

/**
 * Brief §7.19 — the reveal footer, one of the two dark moments: espresso with
 * brass. Menus, office addresses, phone, RERA number, social links, privacy,
 * terms, grievance contact, and a large brass Fraunces "Rooted in trust."
 * Server component — the reveal behaviour lives in FooterReveal. The wordmark
 * letters rise once it scrolls into view ([data-draw] → .es-drawn, CSS only).
 */
export default function Footer() {
  const letters = site.tagline.split('')

  return (
    <footer className="bg-espresso text-espresso-muted">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 md:px-8 md:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_repeat(6,1fr)]">
          {/* Contact */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="font-heading text-2xl font-bold text-white">{site.brand}</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="inline-flex min-h-6 items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-6 items-center gap-2.5 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.whatsapp} className="inline-flex min-h-6 items-center gap-2.5 transition-colors hover:text-white">
                  <MessageCircle className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            </ul>
            <ul className="mt-5 space-y-2.5 text-sm">
              {site.offices.map((o, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-white">{o.city}</span> · {o.address}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="inline-flex min-h-10 items-center rounded-full border border-brass/40 px-4 text-[13px] font-semibold text-brass transition-colors hover:bg-brass/10"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menus */}
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={`Footer — ${col.heading}`}>
              <p className="text-sm font-semibold text-white">{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="inline-flex min-h-6 items-center text-[13px] leading-snug transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Registration + grievance */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] md:flex-row md:flex-wrap md:items-center md:gap-x-8">
          <span>{site.rera}</span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brass" strokeWidth={1.5} aria-hidden="true" />
            {site.grievance.label}: {site.grievance.name} ·{' '}
            <a href={`mailto:${site.grievance.email}`} className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-white">
              {site.grievance.email}
            </a>
          </span>
          <span className="inline-flex items-center gap-2">
            <SampleTag className="border-brass/40 bg-espresso text-brass" />
            {site.footerNote}
          </span>
        </div>

        {/* Large brass wordmark */}
        <p
          data-draw
          className="es-wordmark font-heading mt-10 text-center text-[clamp(40px,11.5vw,148px)] leading-none font-bold whitespace-nowrap text-brass select-none"
        >
          <span className="sr-only">{site.tagline}</span>
          <span aria-hidden="true">
            {letters.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span className="es-wm-l inline-block" style={{ transitionDelay: `${i * 35}ms` }}>
                  {ch === ' ' ? ' ' : ch}
                </span>
              </span>
            ))}
          </span>
        </p>

        <p className="pt-4 pb-6 text-center text-xs">
          © {new Date().getFullYear()} {site.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
