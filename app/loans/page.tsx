import type { Metadata } from 'next'
import StubPage from '@/components/ui/StubPage'

export const metadata: Metadata = {
  title: 'Home loans — Earth Spaces',
  description:
    'Home loans and loan against property through partner banks, with instant eligibility checks.',
}

export default function LoansPage() {
  return (
    <StubPage
      title="Home loans"
      description="Loans through partner banks, with an instant eligibility check and help until disbursal."
    />
  )
}
