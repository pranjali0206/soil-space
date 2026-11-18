import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Property check — Earth Spaces',
  description:
    'Independent title reports, encumbrance checks and land record verification on any property.',
}

export default function PropertyCheckPage() {
  return (
    <StubPage
      title="Property check"
      description="Know before you sign. Independent checks on any property — yours, or one you want."
    />
  )
}
