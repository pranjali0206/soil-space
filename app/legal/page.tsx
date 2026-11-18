import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Legal & registration — Earth Spaces',
  description:
    'Registration, stamp duty, mutation (namantaran) and sada chitthi regularisation — handled end to end.',
}

export default function LegalPage() {
  return (
    <StubPage
      title="Legal & registration"
      description="One legal team from title check to namantaran. Registration, stamp duty and agreements, handled for you."
    />
  )
}
