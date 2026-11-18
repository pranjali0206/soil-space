import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Our experts — Earth Spaces',
  description:
    'RERA-registered experts you can call by name, across cities and languages.',
}

export default function ExpertsPage() {
  return (
    <StubPage
      title="Our experts"
      description="People you can call by name. RERA-registered experts across cities, speaking your language."
    />
  )
}
