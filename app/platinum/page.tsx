import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Platinum private desk — Earth Spaces',
  description:
    'Legacy land and large holdings, handled with discretion — private deal team, NDA, invite-only listings.',
}

export default function PlatinumPage() {
  return (
    <StubPage
      title="Platinum private desk"
      description="Legacy land, handled with discretion. A private deal team, NDA protection and invite-only listings for large holdings."
    />
  )
}
