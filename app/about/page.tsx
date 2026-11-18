import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'About Earth Spaces — Earth Spaces',
  description:
    'The team and the promise behind the 24-hour property platform.',
}

export default function AboutPage() {
  return (
    <StubPage
      title="About Earth Spaces"
      description="We help families pass their land and homes on — with verified offers, honest pricing and one team from start to finish."
    />
  )
}
