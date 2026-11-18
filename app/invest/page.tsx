import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Earth Invest — Earth Spaces',
  description:
    'Plots, pre-leased commercial and more — every investment can be sold back through our 24-hour process.',
}

export default function InvestPage() {
  return (
    <StubPage
      title="Earth Invest"
      description="Invest with an exit plan. Every property bought here can be sold back through our 24-hour process."
    />
  )
}
