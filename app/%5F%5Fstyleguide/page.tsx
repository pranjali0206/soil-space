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
    group: 'Backgrounds and surfaces · ~60%',
    items: [
      { name: '--bg', hex: '#FFFFFF', note: 'Page, cards' },
      { name: '--bg-warm', hex: '#FFF8F1', note: 'Alternate sections, inputs' },
      { name: '--hairline', hex: '#EFE7DD', note: 'Decorative borders only · 1.2:1' },
      { name: '--input-border', hex: '#93847A', note: 'Control edges · 3.4:1', dark: true },
      { name: '--tint-peach', hex: '#FDEBDD', note: 'Stickers, glow, chips' },
      { name: '--tint-sage', hex: '#E6F2EA', note: 'Trust cards, NRI band' },
      { name: '--tint-butter', hex: '#FFF4DC', note: 'Commitment band' },
    ],
  },
  {
    group: 'Text · ~30%',
    items: [
      { name: '--ink', hex: '#1F1A17', note: 'Body · 17.2:1', dark: true },
      { name: '--ink-muted', hex: '#6B5E55', note: 'Captions · 6.3:1', dark: true },
      { name: '--soil', hex: '#5B3A29', note: 'Headings, icons · 10.1:1', dark: true },
    ],
  },
  {
    group: 'Accents · ~8% and signals · ~2%',
    items: [
      { name: '--terracotta', hex: '#C2552A', note: 'THE action colour · white 4.54:1', dark: true },
      { name: '--terracotta-hover', hex: '#A8461F', note: 'Hover/pressed · white 5.9:1', dark: true },
      { name: '--terracotta-text', hex: '#B24A22', note: 'Small links · 5.4:1', dark: true },
      { name: '--sunset', hex: '#E2733A', note: 'Check-value band · ink text only' },
      { name: '--leaf', hex: '#2F7D4F', note: 'Verified, focus · white 5.0:1', dark: true },
      { name: '--leaf-deep', hex: '#266B44', note: 'Small green text · 6.4:1', dark: true },
      { name: '--marigold', hex: '#F2A93B', note: '"24 hrs" badge only · never text on white' },
    ],
  },
  {
    group: 'The two dark moments',
    items: [
      { name: '--espresso', hex: '#3A2618', note: 'Platinum, footer, scrim', dark: true },
      { name: '--brass', hex: '#C9A46A', note: 'On espresso · 6.1:1' },
      { name: '--espresso-muted', hex: '#D8CABB', note: 'On espresso · 8.9:1' },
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
      <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-terracotta-text uppercase">
        Dev only · Phase 2 foundation
      </p>
      <h1 className="font-heading text-[42px] leading-[1.05] font-bold text-soil md:text-[72px]">
        Earth Bright
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-muted">
        Morning sunlight on fresh land. Every token, button, surface and form part the redesign is built from.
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
                      style={{ background: s.hex, color: s.dark ? '#FFFFFF' : '#1F1A17' }}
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
          <p className="font-heading text-[38px] leading-[1.05] font-bold text-soil md:text-[80px] md:leading-[1.02]">
            Sell your property in 24 hours.
          </p>
          <p className="font-heading text-[30px] leading-[1.14] font-bold text-soil md:text-[46px]">
            A promise this big deserves an explanation.
          </p>
          <p className="font-heading text-2xl italic text-soil">Your land holds your story.</p>
          <p className="text-[12px] font-semibold tracking-[0.14em] text-leaf-deep uppercase">Eyebrow · Manrope 600 · 0.14em</p>
          <p className="max-w-2xl text-lg leading-relaxed text-ink">
            Body, 18px / 1.6. A verified offer and token money within 24 hours of inspection, for
            document-ready properties. Registration and full payout in 3–15 days.
          </p>
          <p className="text-base text-ink-muted">Muted, 16px. Captions and labels.</p>
          <p className="font-heading text-4xl font-bold text-soil tabular-nums">₹ 1,24,50,000</p>
        </div>
      </Section>

      <Section title="CTA levels · brief §6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-[28px] border border-hairline bg-white p-8 shadow-card">
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton arrow>Get my offer</TextRollButton>
              <span className="text-sm text-ink-muted">Primary · terracotta, text-roll</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="outline-soil">Book a free inspection</TextRollButton>
              <span className="text-sm text-ink-muted">Secondary · soil outline, max one per section</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="link" arrow>
                How we score
              </TextRollButton>
              <span className="text-sm text-ink-muted">Tertiary · terracotta link</span>
            </div>
          </div>
          <div className="space-y-5 rounded-[28px] bg-espresso p-8">
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="brass">Request private access</TextRollButton>
              <span className="text-sm text-espresso-muted">Premium · Platinum only</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TextRollButton variant="white" arrow>
                Get my offer
              </TextRollButton>
              <TextRollButton variant="outline-white">Talk to an expert</TextRollButton>
            </div>
            <p className="text-sm text-espresso-muted">Over video and espresso surfaces</p>
          </div>
        </div>
      </Section>

      <Section title="Surfaces · glass, grain, glow, cards">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-espresso p-8">
            <div className="es-glow opacity-40" aria-hidden="true" />
            <div className="es-glass es-liquid-edge relative rounded-[24px] p-6">
              <p className="text-sm font-semibold text-ink">Warm glass</p>
              <p className="mt-1 text-sm text-ink-muted">
                Hero card, frosted header, help menu only. Solid on mobile.
              </p>
            </div>
          </div>
          <div className="es-grain es-grain-strong relative overflow-hidden rounded-[28px] bg-sunset p-8">
            <p className="relative text-sm font-semibold text-ink">Sunset band + grain</p>
            <p className="relative mt-1 text-sm text-ink">Ink text only on sunset — 5.5:1.</p>
          </div>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-bg-warm p-8">
            <div className="es-glow" aria-hidden="true" />
            <p className="relative text-sm font-semibold text-ink">Sunrise glow</p>
            <p className="relative mt-1 text-sm text-ink-muted">Drifts 26s on desktop, still on mobile.</p>
          </div>
          <div className="rounded-[28px] border border-hairline bg-white p-8 shadow-card">
            <p className="text-sm font-semibold text-ink">Card</p>
            <p className="mt-1 text-sm text-ink-muted">White, hairline, 28px radius, warm shadow.</p>
          </div>
          <div className="rounded-[28px] bg-tint-sage p-8">
            <ShieldCheck className="h-7 w-7 text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-ink">Sage trust card</p>
            <p className="mt-1 text-sm text-ink-muted">Escrow, legal, loans, NRI.</p>
          </div>
          <div className="relative overflow-hidden rounded-[28px] bg-espresso p-8">
            <span
              className="es-brass-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-brass/20 to-transparent"
              aria-hidden="true"
            />
            <p className="relative text-[12px] font-semibold tracking-[0.14em] text-brass uppercase">
              Private · Invite-only · Under NDA
            </p>
            <p className="relative mt-2 font-heading text-2xl font-bold text-white">Platinum</p>
            <p className="relative mt-1 text-sm text-espresso-muted">Espresso + brass, slow light sweep.</p>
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
          <a href="#focus" className="rounded-md text-terracotta-text underline underline-offset-4">
            A text link
          </a>
          <button type="button" className="rounded-full border-2 border-soil px-5 py-2.5 text-sm font-semibold text-soil">
            A button
          </button>
          <a href="#focus" className="inline-flex items-center gap-1 text-sm font-semibold text-terracotta-text">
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
