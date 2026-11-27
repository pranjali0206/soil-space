import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import MotionProvider from '@/components/motion/MotionProvider'
import MagneticEnhancer from '@/components/motion/MagneticEnhancer'
import RippleEnhancer from '@/components/motion/RippleEnhancer'
import JsonLd from '@/components/seo/JsonLd'
import { site } from '@/data/site'
import './globals.css'

/*
 * Fonts. next/font downloads both families at BUILD time and serves them from
 * this origin, so visitors never connect to Google. It also generates metric-
 * matched fallback faces (size-adjust / ascent-override) automatically, which
 * is exactly what fontaine does — so nothing shifts when the real font lands.
 * Fraunces uses the default weight axis only (brief §4: no extra axes).
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: true,
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
})

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Earth Spaces — Sell your property in 24 hours',
    template: '%s · Earth Spaces',
  },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Earth Spaces — Sell your property in 24 hours',
    description:
      'A verified offer and token money within 24 hours of inspection, for document-ready properties.',
    type: 'website',
    locale: 'en_IN',
    siteName: site.brand,
    // TODO: REAL DATA — add /og.jpg (1200×630) once the hero poster exists
  },
  robots: { index: true, follow: true },
}

const INTRO_SCRIPT = `try{var k='es-intro-shown';if(!sessionStorage.getItem(k)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-intro','1');sessionStorage.setItem(k,'1');setTimeout(function(){document.documentElement.removeAttribute('data-intro')},1200)}}catch(e){}`

/** Real details only (brief §11). Phone, address and RERA join once confirmed. */
const organisation = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.brand,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  areaServed: { '@type': 'Country', name: 'India' },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* §7.0 intro: decide before first paint, so there is no flash and no
            hydration wait. Static string, no user input. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        {/* WCAG 2.4.1 — first focusable element on every page */}
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-white px-5 py-3 text-sm font-semibold text-brown shadow-lifted focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <JsonLd data={organisation} />
        {children}
        <MotionProvider />
        <MagneticEnhancer />
        <RippleEnhancer />
      </body>
    </html>
  )
}
