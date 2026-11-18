import IntroLoader from '@/components/sections/IntroLoader'
import ScrollProgress from '@/components/layout/ScrollProgress'
import Header from '@/components/layout/Header'
import StickyCategoryNav from '@/components/layout/StickyCategoryNav'
import { FooterReveal } from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import MobileStickyCTA from '@/components/layout/MobileStickyCTA'
import CustomCursor from '@/components/motion/CustomCursor'
import dynamic from 'next/dynamic'
import Hero from '@/components/sections/Hero'
import CategoryStrip from '@/components/sections/CategoryStrip'
import TrustWhy from '@/components/sections/TrustWhy'

// Below-the-fold sections ship as separate chunks (SSR kept) to spread hydration work
const SellEasyWay = dynamic(() => import('@/components/sections/SellEasyWay'))
const Comparison = dynamic(() => import('@/components/sections/Comparison'))
const CheckValueBand = dynamic(() => import('@/components/sections/CheckValueBand'))
const CardRows = dynamic(() => import('@/components/sections/CardRows'))
const ServiceIconRow = dynamic(() => import('@/components/sections/ServiceIconRow'))
const TierCards = dynamic(() => import('@/components/sections/TierCards'))
const EarthInvest = dynamic(() => import('@/components/sections/EarthInvest'))
const NRIBand = dynamic(() => import('@/components/sections/NRIBand'))
const Experts = dynamic(() => import('@/components/sections/Experts'))
const Insights = dynamic(() => import('@/components/sections/Insights'))
const ConsciousCommitment = dynamic(() => import('@/components/sections/ConsciousCommitment'))
const GuidesNews = dynamic(() => import('@/components/sections/GuidesNews'))
const FAQ = dynamic(() => import('@/components/sections/FAQ'))
const Stories = dynamic(() => import('@/components/sections/Stories'))
const FinalCTA = dynamic(() => import('@/components/sections/FinalCTA'))

export default function Home() {
  return (
    <>
      <IntroLoader />
      <ScrollProgress />
      <Header />
      <StickyCategoryNav />
      <FooterReveal>
        <main>
          <Hero />
          <CategoryStrip />
          <TrustWhy />
          <SellEasyWay />
          <Comparison />
          <CheckValueBand />
          <CardRows />
          <ServiceIconRow />
          <TierCards />
          <EarthInvest />
          <NRIBand />
          <Experts />
          <Insights />
          <ConsciousCommitment />
          <GuidesNews />
          <FAQ />
          <Stories />
          <FinalCTA />
        </main>
      </FooterReveal>
      <FloatingActions />
      <MobileStickyCTA />
      <CustomCursor />
    </>
  )
}
