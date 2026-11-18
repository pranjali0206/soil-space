import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Sell in 24 hours — Earth Spaces',
  description:
    'Get a verified offer and token money within 24 hours of inspection for document-ready properties.',
}

export default function SellPage() {
  return (
    <StubPage
      title="Sell in 24 hours"
      description="A verified offer and token money within 24 hours of inspection, for document-ready properties. Papers not ready? We fix them first."
    />
  )
}
