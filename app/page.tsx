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
import { hero } from '@/data/search'
import Hero from '@/components/sections/Hero'
import CategoryStrip from '@/components/sections/CategoryStrip'
import TrustBar from '@/components/sections/TrustBar'

// Below-the-fold sections ship as separate chunks (SSR kept) to spread hydration work
const SellEasyWay = dynamic(() => import('@/components/sections/SellEasyWay'))
const TrustWhy = dynamic(() => import('@/components/sections/TrustWhy'))
const Comparison = dynamic(() => import('@/components/sections/Comparison'))
const CheckValueBand = dynamic(() => import('@/components/sections/CheckValueBand'))
const CardRows = dynamic(() => import('@/components/sections/CardRows'))
const TierCards = dynamic(() => import('@/components/sections/TierCards'))
const EarthInvest = dynamic(() => import('@/components/sections/EarthInvest'))
const CalculatorSuite = dynamic(() => import('@/components/sections/CalculatorSuite'))
const NRIBand = dynamic(() => import('@/components/sections/NRIBand'))
const Experts = dynamic(() => import('@/components/sections/Experts'))
const Insights = dynamic(() => import('@/components/sections/Insights'))
const ConsciousCommitment = dynamic(() => import('@/components/sections/ConsciousCommitment'))
const GuidesFaq = dynamic(() => import('@/components/sections/GuidesFaq'))
const Stories = dynamic(() => import('@/components/sections/Stories'))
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

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <ScrollProgress />
      <Header overFilm={Boolean(hero.media)} />
      <FooterReveal footer={<Footer />}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <CategoryStrip />
          <TrustBar />
          <SellEasyWay />
          <Comparison />
          <TrustWhy />
          <CheckValueBand />
          <CardRows />
          <EarthInvest />
          <TierCards />
          <CalculatorSuite />
          <NRIBand />
          <Experts />
          <Insights />
          <ConsciousCommitment />
          <Stories />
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
