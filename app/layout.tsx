import type { Metadata } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import LenisProvider from '@/components/layout/LenisProvider'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz'],
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Earth Spaces — Sell your property in 24 hours',
  description:
    'Verified offer and token money within 24 hours of inspection for document-ready properties. Legal checks, registration and namantaran handled — zero running around.',
  openGraph: {
    title: 'Earth Spaces — Sell your property in 24 hours',
    description:
      'Verified offer and token money within 24 hours of inspection. Transparent price, legal checks done for you.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
