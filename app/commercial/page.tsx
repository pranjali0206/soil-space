import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Commercial spaces — Earth Spaces',
  description:
    'Shops, offices, warehouses, showrooms and buildings — titles checked before listing.',
}

export default function CommercialPage() {
  return (
    <StubPage
      title="Commercial spaces"
      description="Shops to full buildings, with titles checked before listing. Find the space your business needs."
    />
  )
}
