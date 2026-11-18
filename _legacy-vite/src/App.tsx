import { useState, useCallback, useEffect } from 'react'
import IntroLoader from './components/IntroLoader'
import ScrollProgress from './components/ScrollProgress'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustStats from './components/TrustStats'
import How24Hours from './components/How24Hours'
import TierCards from './components/TierCards'
import Properties from './components/Properties'
import InvestLand from './components/InvestLand'
import Services from './components/Services'
import Commitment from './components/Commitment'
import Testimonials from './components/Testimonials'
import BankingPartners from './components/BankingPartners'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

function App() {
  const [loaded, setLoaded] = useState(false)

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const shown = sessionStorage.getItem('es-intro-shown')
    if (shown) setLoaded(true)
  }, [])

  return (
    <>
      <IntroLoader onComplete={handleLoaderComplete} />
      {loaded && (
        <>
          <ScrollProgress />
          <Header />
          <main>
            <Hero />
            <TrustStats />
            <How24Hours />
            <TierCards />
            <Properties />
            <InvestLand />
            <Services />
            <Commitment />
            <Testimonials />
            <BankingPartners />
            <FAQ />
            <FinalCTA />
          </main>
          <Footer />
          <MobileCTA />
        </>
      )}
    </>
  )
}

export default App
