import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Earth Insights — Earth Spaces',
  description:
    'City price trends, registered deals and market reports — decide with data.',
}

export default function InsightsPage() {
  return (
    <StubPage
      title="Earth Insights"
      description="City-wise trends, registered deals and growth drivers — so every decision is made with clarity."
    />
  )
}
