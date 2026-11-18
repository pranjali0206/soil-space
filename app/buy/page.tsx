import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Verified homes — Earth Spaces',
  description:
    'Browse homes with verified titles and completed legal checks, from flats to independent houses.',
}

export default function BuyPage() {
  return (
    <StubPage
      title="Verified homes"
      description="Every listing is title-checked and legally cleared before it reaches you. Browse with confidence."
    />
  )
}
