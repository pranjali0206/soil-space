import type { Metadata } from 'next'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'
import StubPage from '@/components/ui/StubPage'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Talk to an expert — Earth Spaces',
  description:
    'Reach the Earth Spaces team by phone, email or WhatsApp — we respond within one working day.',
}

const contacts = [
  { icon: Phone, label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: site.whatsapp },
  { icon: MapPin, label: 'Office', value: site.address, href: undefined },
]

export default function ContactPage() {
  return (
    <StubPage
      title="Talk to an expert"
      description="Questions about selling, buying or your documents — our team responds within one working day."
    >
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {contacts.map(({ icon: Icon, label, value, href }) => {
          const inner = (
            <>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wide text-muted">
                  {label}
                </span>
                <span className="block truncate text-sm font-semibold text-ink">{value}</span>
              </span>
            </>
          )
          const cardClass =
            'flex items-center gap-4 rounded-[20px] bg-white p-5 shadow-[0_4px_20px_rgba(59,38,24,0.06)] ring-1 ring-soil-200'
          return href ? (
            <a key={label} href={href} className={`${cardClass} transition-shadow hover:shadow-[0_12px_32px_rgba(59,38,24,0.1)]`}>
              {inner}
            </a>
          ) : (
            <div key={label} className={cardClass}>
              {inner}
            </div>
          )
        })}
      </div>
    </StubPage>
  )
}
