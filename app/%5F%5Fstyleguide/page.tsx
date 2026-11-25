import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import TextRollButton from '@/components/motion/TextRollButton'
import SampleTag, { LegalReviewTag } from '@/components/ui/SampleTag'
import LeadFormDemo from './LeadFormDemo'

/*
 * /__styleguide — dev-only tour of the Phase 2 foundation (brief §12).
 * The folder is named %5F%5Fstyleguide because Next treats a leading "_" as a
 * private folder; the encoded form gives the literal /__styleguide URL.
 * Returns 404 in production builds.
 */

export const metadata: Metadata = { title: 'Styleguide', robots: { index: false, follow: false } }

const SWATCHES: { group: string; items: { name: string; hex: string; note: string; dark?: boolean }[] }[] = [
  {
    group: 'Backgrounds — pure white or white → ivory only',
    items: [
      { name: '--bg', hex: '#FFFFFF', note: 'Page, cards' },
      { name: '--bg-warm', hex: '#FDF9F0', note: 'Inputs, hovers, inset panels' },
      { name: '--ivory', hex: '#F5ECD7', note: 'Chips, tracks, text on solid colour' },
      { name: '--hairline', hex: '#E8DFCB', note: 'Decorative borders only' },
      { name: '--input-border', hex: '#8F7F6F', note: 'Control edges · 3.9:1', dark: true },
    ],
  },
  {
    group: 'The three colours — solid fills only',
    items: [
      { name: '--brown', hex: '#3B2417', note: 'Text, Platinum, footer · 14.5:1', dark: true },
      { name: '--burgundy', hex: '#7A1B2E', note: 'THE action colour · white 10.4:1', dark: true },
      { name: '--burgundy-deep', hex: '#5E1222', note: 'Hover/pressed · white 13.2:1', dark: true },
      { name: '--olive', hex: '#5D6C20', note: 'Verified, focus, charts · white 5.8:1', dark: true },
      { name: '--ink-muted', hex: '#6A564A', note: 'Captions · 6.9:1', dark: true },
    ],
  },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-hairline py-12">
      <h2 className="mb-6 text-[12px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{title}</h2>
      {children}
    </section>
  )
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <main className="mx-auto max-w-[1320px] px-4 pb-24 pt-16 md:px-8">
      <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-burgundy uppercase">
        Dev only · Phase 2 foundation
      </p>
      <h1 className="font-heading text-[42px] leading-[1.05] font-bold text-brown md:text-[72px]">
        Earth Solid
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-muted">
        White and ivory, with dark brown, burgundy and olive as solid colour. Every token, button, surface and form part the redesign is built from.
      </p>

      <Section title="Colour tokens">
        <div className="space-y-8">
          {SWATCHES.map((g) => (
            <div key={g.group}>
              <h3 className="mb-3 text-sm font-semibold text-ink">{g.group}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
                {g.items.map((s) => (
                  <li key={s.name} className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-card">
                    <div
                      className="flex h-20 items-end p-2 text-[11px] font-semibold"
                      style={{ background: s.hex, color: s.dark ? '#FFFFFF' : '#3B2417' }}
                    >
                      Aa
                    </div>
                    <div className="p-2.5">
                      <p className="font-mono text-[11px] font-semibold text-ink">{s.name}</p>
                      <p className="font-mono text-[11px] text-ink-muted">{s.hex}</p>
                      <p className="mt-1 text-[11px] leading-snug text-ink-muted">{s.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography · Fraunces + Manrope">
        <div className="space-y-6">
          <p className="font-heading text-[38px] leading-[1.05] font-bold text-brown md:text-[80px] md:leading-[1.02]">
            Sell your property in 24 hours.
          </p>
          <p className="font-heading text-[30px] leading-[1.14] font-bold text-brown md:text-[46px]">
            A promise this big deserves an explanation.
          </p>
          <p className="font-heading text-2xl italic text-brown">Your land holds your story.</p>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">Eyebrow · Manrope 600 · 0.14em</p>
          <p className="max-w-2xl text-lg leading-relaxed text-ink">
            Body, 18px / 1.6. A verified offer and token money within 24 hours of inspection, for
            document-ready properties. Registration and full payout in 3–15 days.
          </p>
          <p className="text-base text-ink-muted">Muted, 16px. Captions and labels.</p>
          <p className="font-heading text-4xl font-bold text-brown tabular-nums">₹ 1,24,50,000</p>
        </div>
      </Section>

      <Section title="CTA levels · brief §6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-[28px] border border-hairline bg-white p-8 shadow-card">
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton arrow>Get my offer</TextRollButton>
              <span className="text-sm text-ink-muted">Primary · burgundy, text-roll</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="outline-brown">Book a free inspection</TextRollButton>
              <span className="text-sm text-ink-muted">Secondary · brown outline, max one per section</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="link" arrow>
                How we score
              </TextRollButton>
              <span className="text-sm text-ink-muted">Tertiary · burgundy link</span>
            </div>
          </div>
          <div className="space-y-5 rounded-[28px] bg-brown p-8">
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="outline-ivory">Request private access</TextRollButton>
              <span className="text-sm text-ivory">Premium · Platinum only</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="white" arrow>
                Get my offer
              </TextRollButton>
              <TextRollButton variant="outline-white">Talk to an expert</TextRollButton>
            </div>
            <p className="text-sm text-ivory">Over video and solid colour</p>
          </div>
        </div>
      </Section>

      <Section title="Surfaces · white, ivory, solid colour">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] border border-hairline bg-white p-8">
            <p className="text-sm font-semibold text-ink">Card</p>
            <p className="mt-1 text-sm text-ink-muted">White, hairline, 28px radius, no blurred shadow.</p>
          </div>
          <div className="es-ivory-fade rounded-[28px] p-8">
            <p className="text-sm font-semibold text-ink">Ivory fade</p>
            <p className="mt-1 text-sm text-ink-muted">White to ivory: hero, final CTA.</p>
          </div>
          <div className="es-ivory-band rounded-[28px] p-8">
            <p className="text-sm font-semibold text-ink">Ivory band</p>
            <p className="mt-1 text-sm text-ink-muted">White to ivory to white: alternate sections.</p>
          </div>
          <div className="rounded-[28px] bg-brown p-8 text-ivory">
            <p className="text-sm font-semibold text-white">Solid dark brown</p>
            <p className="mt-1 text-sm">Platinum, footer.</p>
          </div>
          <div className="rounded-[28px] bg-burgundy p-8 text-ivory">
            <p className="text-sm font-semibold text-white">Solid burgundy</p>
            <p className="mt-1 text-sm">Actions, badges, tiles.</p>
          </div>
          <div className="rounded-[28px] bg-olive p-8 text-ivory">
            <ShieldCheck className="h-7 w-7 text-white" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-white">Solid olive</p>
            <p className="mt-1 text-sm">Verified, escrow, check your value.</p>
          </div>
        </div>
      </Section>

      <Section title="Placeholder and review markers">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm text-ink">RERA No. [XXXX]</span>
          <SampleTag />
          <span className="text-sm text-ink">Offer within 24 hours, or the service fee is waived</span>
          <LegalReviewTag />
        </div>
      </Section>

      <Section title="Focus ring · tab through these">
        <div className="flex flex-wrap gap-4">
          <a href="#focus" className="rounded-md text-burgundy underline underline-offset-4">
            A text link
          </a>
          <button type="button" className="rounded-full border-2 border-brown px-5 py-2.5 text-sm font-semibold text-brown">
            A button
          </button>
          <a href="#focus" className="inline-flex items-center gap-1 text-sm font-semibold text-burgundy">
            Guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Section>

      <Section title="Lead form · consent · /api/lead stub">
        <div className="rounded-[28px] border border-hairline bg-white p-6 shadow-card md:p-10">
          <LeadFormDemo />
        </div>
      </Section>
    </main>
  )
}
