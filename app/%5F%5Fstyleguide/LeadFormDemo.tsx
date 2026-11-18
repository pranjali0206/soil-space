'use client'

import { useState } from 'react'
import { TextField, SelectField, Honeypot } from '@/components/forms/FormParts'
import ConsentBlock from '@/components/forms/ConsentBlock'
import TextRollButton from '@/components/motion/TextRollButton'
import { validateLead, type FieldErrors } from '@/lib/lead'
import { formMessages } from '@/data/legal'

const CITIES = ['Lucknow', 'Noida', 'Gurugram', 'Pune', 'Bengaluru'] as const
const TYPES = ['Flat', 'House / villa', 'Plot', 'Commercial'] as const

/** Dev-only: proves the form parts, the consent block and /api/lead end to end. */
export default function LeadFormDemo() {
  const [v, setV] = useState({ city: '', propertyType: '', size: '', name: '', mobile: '', email: '' })
  const [consent, setConsent] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [company, setCompany] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [serverNote, setServerNote] = useState('')

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = { ...v, intent: 'sell', consent, marketingConsent: marketing, company }
    const local = validateLead(payload)
    if (!local.ok) {
      setErrors(local.errors)
      return
    }
    setErrors({})
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      setServerNote(`${res.status} ${JSON.stringify(data)}`)
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-4 md:grid-cols-2">
      <SelectField label="City" value={v.city} onChange={set('city')} options={CITIES} placeholder="Choose a city" error={errors.city} />
      <SelectField label="Property type" value={v.propertyType} onChange={set('propertyType')} options={TYPES} placeholder="Choose a type" error={errors.propertyType} />
      <TextField label="Size" placeholder="e.g. 1,200 sq ft" value={v.size} onChange={set('size')} error={errors.size} />
      <TextField label="Your name" autoComplete="name" value={v.name} onChange={set('name')} error={errors.name} />
      <TextField label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" value={v.mobile} onChange={set('mobile')} error={errors.mobile} />
      <TextField label="Email (optional)" type="email" autoComplete="email" value={v.email} onChange={set('email')} error={errors.email} />
      <Honeypot value={company} onChange={setCompany} />
      <ConsentBlock
        className="md:col-span-2"
        consent={consent}
        onConsentChange={setConsent}
        marketing={marketing}
        onMarketingChange={setMarketing}
        error={errors.consent}
      />
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <TextRollButton type="submit" arrow>
          {status === 'sending' ? formMessages.sending : 'Get my offer'}
        </TextRollButton>
        <p aria-live="polite" className="text-sm text-ink-muted">
          {status === 'done' && formMessages.successSample}
          {status === 'error' && formMessages.generic}
        </p>
      </div>
      {serverNote && (
        <code className="block rounded-lg bg-bg-warm p-3 text-xs text-ink-muted md:col-span-2">{serverNote}</code>
      )}
    </form>
  )
}
