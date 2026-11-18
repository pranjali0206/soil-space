import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'NRI desk — Earth Spaces',
  description:
    'Sell or invest from abroad — power of attorney help, video inspections and calls in your time zone.',
}

export default function NriPage() {
  return (
    <StubPage
      title="NRI desk"
      description="Selling or investing from abroad? We handle it here — power of attorney, video inspections, TDS guidance and calls in your time zone."
    />
  )
}
