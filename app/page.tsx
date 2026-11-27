import ScrollProgress from '@/components/layout/ScrollProgress'
import Header from '@/components/layout/Header'
import FooterReveal from '@/components/layout/FooterReveal'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import MobileStickyCTA from '@/components/layout/MobileStickyCTA'
import CustomCursor from '@/components/motion/CustomCursor'
import dynamic from 'next/dynamic'
import JsonLd from '@/components/seo/JsonLd'
import { faqs } from '@/data/faqs'
import Hero from '@/components/sections/Hero'
import CategoryStrip from '@/components/sections/CategoryStrip'

// Below-the-fold sections ship as separate chunks (SSR kept) to spread hydration work
const PromiseClock = dynamic(() => import('@/components/sections/PromiseClock'))
const Ribbon = dynamic(() => import('@/components/sections/Ribbon'))
const CardRows = dynamic(() => import('@/components/sections/CardRows'))
const SellEasyWay = dynamic(() => import('@/components/sections/SellEasyWay'))
const Comparison = dynamic(() => import('@/components/sections/Comparison'))
const CheckValueBand = dynamic(() => import('@/components/sections/CheckValueBand'))
const TierCards = dynamic(() => import('@/components/sections/TierCards'))
const NRIBand = dynamic(() => import('@/components/sections/NRIBand'))
const Stories = dynamic(() => import('@/components/sections/Stories'))
const Experts = dynamic(() => import('@/components/sections/Experts'))
const Insights = dynamic(() => import('@/components/sections/Insights'))
const GuidesFaq = dynamic(() => import('@/components/sections/GuidesFaq'))
const FinalCTA = dynamic(() => import('@/components/sections/FinalCTA'))

/** FAQPage structured data, from the same static data the accordion renders. */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

/*
 * Page flow (your order, 2026-11-27):
 *   1 Hero (pure film) + the house ("Where would you like to begin?")
 *     → The 24-hour promise (pinned dial; the one donation line) → ribbon
 *   2 Everything around your property, in one place   CardRows
 *   3 Sell your property the easy way                  SellEasyWay
 *   4 An offer today, not in months                    Comparison
 *   5 Ready to sell? See what your property is worth   CheckValueBand
 *   6 Every property has its place                     TierCards
 *   7 Selling from abroad? We handle it here           NRIBand
 *   8 Testimonials                                     Stories (Sample until real)
 *   9 Research                                         Insights
 *  10 FAQ                                              GuidesFaq
 *  11 Footer                                           (Final CTA leads into it)
 * Removed: TrustWhy ("…an explanation"), EarthInvest, CalculatorSuite,
 * ConsciousCommitment. Their components stay in the repo, unused.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <ScrollProgress />
      {/* Header sits on white above the Cars24-style hero, so it keeps dark text */}
      <Header overFilm={false} />
      <FooterReveal footer={<Footer />}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <CategoryStrip />
          <PromiseClock />
          <Ribbon />
          <CardRows />
          <SellEasyWay />
          <Comparison />
          <CheckValueBand />
          <TierCards />
          <NRIBand />
          <Stories />
          <Experts />
          <Insights />
          <GuidesFaq />
          <FinalCTA />
        </main>
      </FooterReveal>
      <FloatingActions />
      <MobileStickyCTA />
      <CustomCursor />
    </>
  )
}
