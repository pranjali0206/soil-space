import type { ReactNode } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface StubPageProps {
  title: string
  description: string
  children?: ReactNode
}

export default function StubPage({ title, description, children }: StubPageProps) {
  return (
    <>
      <Header variant="solid" />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="bg-mist pt-40 pb-16 md:pt-48 md:pb-24">
          <div className="mx-auto max-w-[1240px] px-4 md:px-8">
            <h1 className="font-heading text-4xl font-bold text-soil-900 md:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">{description}</p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-4 md:px-8">
            <div className="mx-auto max-w-xl rounded-[24px] bg-white p-8 text-center shadow-[0_4px_20px_rgba(59,38,24,0.06)] ring-1 ring-soil-200 md:p-12">
              <h2 className="font-heading text-2xl font-bold text-soil-900 md:text-3xl">
                This page is being prepared.
              </h2>
              <p className="mt-3 text-muted">
                Meanwhile, our experts can help you directly.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  Talk to an expert
                </Link>
                <Link
                  href="/"
                  className="text-sm font-medium text-green-700 underline-offset-4 hover:underline"
                >
                  Back to home
                </Link>
              </div>
            </div>
            {children}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
