'use client'

import { useId, useRef, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import { TextField, SelectField, Honeypot } from '@/components/forms/FormParts'
import ConsentBlock from '@/components/forms/ConsentBlock'
import { validateLead, type FieldErrors } from '@/lib/lead'
import { formMessages } from '@/data/legal'
import { searchTabs, sellLeadStep, type SearchField, type SearchTab } from '@/data/search'

type Values = Record<string, string>
const EMPTY: Values = { city: '', propertyType: '', size: '', name: '', mobile: '', email: '' }

/** One field from data/search.ts, rendered with the shared form parts */
function Field({
  field,
  value,
  onChange,
  error,
}: {
  field: SearchField
  value?: string
  onChange?: (v: string) => void
  error?: string
}) {
  const controlled = onChange
    ? {
        value: value ?? '',
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange(e.target.value),
      }
    : { defaultValue: '' }

  return field.type === 'select' ? (
    <SelectField
      label={field.label}
      name={field.name}
      options={field.options ?? []}
      placeholder={field.placeholder}
      error={error}
      {...controlled}
    />
  ) : (
    <TextField
      label={field.label}
      name={field.name}
      inputMode={field.inputMode}
      placeholder={field.placeholder}
      autoComplete="off"
      error={error}
      {...controlled}
    />
  )
}

/** Buy and Invest: plain GET forms — they work before hydration and without JS */
function SearchPanel({ tab }: { tab: SearchTab }) {
  const [a, b, c] = tab.fields
  return (
    <form action={tab.action} method="get" className="grid grid-cols-2 gap-3">
      <Field field={a} />
      <Field field={b} />
      <Field field={c} />
      <div className="self-end">
        <TextRollButton type="submit" className="min-h-11 w-full px-4">
          {tab.button}
        </TextRollButton>
      </div>
    </form>
  )
}

/** Sell: city, type and size first; then name, mobile and consent (brief §10) */
function SellPanel({ tab }: { tab: SearchTab }) {
  const [step, setStep] = useState<1 | 2 | 'done'>(1)
  const [v, setV] = useState<Values>(EMPTY)
  const [consent, setConsent] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [company, setCompany] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sending, setSending] = useState(false)
  const [stub, setStub] = useState(false)
  const [formError, setFormError] = useState('')
  const stepTwoRef = useRef<HTMLHeadingElement>(null)

  const set = (k: string) => (val: string) => setV((p) => ({ ...p, [k]: val }))
  const [city, type, size] = tab.fields

  const toStepTwo = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (!v.city) errs.city = 'Please choose your city.'
    if (!v.propertyType) errs.propertyType = 'Please choose a property type.'
    if (!v.size.trim()) errs.size = 'Please tell us the size.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStep(2)
    requestAnimationFrame(() => stepTwoRef.current?.focus())
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    const payload = { ...v, intent: 'sell', consent, marketingConsent: marketing, company }
    const local = validateLead(payload)
    if (!local.ok) {
      setErrors(local.errors)
      return
    }
    setErrors({})
    setSending(true)
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { ok?: boolean; stub?: boolean; errors?: FieldErrors }
      if (res.status === 429) setFormError(formMessages.rateLimited)
      else if (!res.ok) {
        if (data.errors) setErrors(data.errors)
        else setFormError(formMessages.generic)
      } else {
        setStub(Boolean(data.stub))
        setStep('done')
      }
    } catch {
      setFormError(formMessages.generic)
    } finally {
      setSending(false)
    }
  }

  if (step === 'done') {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory">
          <Check className="h-5 w-5 text-olive" aria-hidden="true" />
        </span>
        <p className="font-heading text-2xl font-bold text-brown">{sellLeadStep.doneTitle}</p>
        <p className="text-sm text-ink">{sellLeadStep.done}</p>
        {stub && <p className="text-xs text-ink-muted">{sellLeadStep.donePreview}</p>}
        <TextRollButton
          variant="link"
          onClick={() => {
            setStep(1)
            setV(EMPTY)
            setConsent(false)
            setMarketing(false)
          }}
        >
          {sellLeadStep.startOver}
        </TextRollButton>
      </div>
    )
  }

  if (step === 2) {
    return (
      <form onSubmit={submit} noValidate className="relative flex flex-col gap-3">
        <div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="-ml-1 inline-flex min-h-6 items-center gap-1 rounded-full px-1 text-[13px] font-semibold text-burgundy"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {sellLeadStep.back}
          </button>
          <h3 ref={stepTwoRef} tabIndex={-1} className="font-heading mt-1 text-xl font-bold text-brown outline-none">
            {sellLeadStep.title}
          </h3>
          <p className="mt-1 text-[13px] leading-snug text-ink-muted">{sellLeadStep.sub}</p>
        </div>
        <TextField
          label={sellLeadStep.name}
          autoComplete="name"
          value={v.name}
          onChange={(e) => set('name')(e.target.value)}
          error={errors.name}
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label={sellLeadStep.mobile}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={v.mobile}
            onChange={(e) => set('mobile')(e.target.value)}
            error={errors.mobile}
          />
          <TextField
            label={sellLeadStep.email}
            type="email"
            autoComplete="email"
            value={v.email}
            onChange={(e) => set('email')(e.target.value)}
            error={errors.email}
          />
        </div>
        <Honeypot value={company} onChange={setCompany} />
        <ConsentBlock
          consent={consent}
          onConsentChange={setConsent}
          marketing={marketing}
          onMarketingChange={setMarketing}
          error={errors.consent}
        />
        {(formError || errors.form) && (
          <p role="alert" className="text-sm font-medium text-burgundy">
            {formError || errors.form}
          </p>
        )}
        <TextRollButton type="submit" arrow className="mt-1 min-h-11 w-full">
          {sending ? sellLeadStep.sending : sellLeadStep.submit}
        </TextRollButton>
      </form>
    )
  }

  return (
    <form onSubmit={toStepTwo} noValidate action={tab.action} className="grid grid-cols-2 gap-3">
      <Field field={city} value={v.city} onChange={set('city')} error={errors.city} />
      <Field field={type} value={v.propertyType} onChange={set('propertyType')} error={errors.propertyType} />
      <Field field={size} value={v.size} onChange={set('size')} error={errors.size} />
      <div className={cn('self-end', errors.size && 'mb-[22px]')}>
        <TextRollButton type="submit" arrow magnetic className="min-h-11 w-full px-4">
          {tab.button}
        </TextRollButton>
      </div>
    </form>
  )
}

/**
 * Brief §7.2 — solid white search card. Tabs: Sell in 24 hrs (default) · Buy ·
 * Invest, with a sliding indicator. ARIA tabs pattern with roving tabindex and
 * arrow keys. No framer-motion: the indicator is a CSS transform.
 */
export default function HeroSearchCard({ title, footnote }: { title?: string; footnote?: string } = {}) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = searchTabs.length
    let to = -1
    if (e.key === 'ArrowRight') to = (i + 1) % n
    else if (e.key === 'ArrowLeft') to = (i - 1 + n) % n
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = n - 1
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    tabRefs.current[to]?.focus()
  }

  return (
    <div className="es-panel w-full rounded-[28px] p-4 text-ink sm:p-5 md:p-6">
      {title && <p className="font-heading mb-4 text-center text-[20px] leading-snug font-bold text-brown md:text-[22px]">{title}</p>}
      <div
        role="tablist"
        aria-label="What would you like to do?"
        className="relative mb-4 grid grid-cols-3 rounded-full bg-bg-warm p-1"
      >
        {/* Sliding indicator */}
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-full bg-burgundy transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: 'calc((100% - 0.5rem) / 3)', transform: `translateX(${active * 100}%)` }}
        />
        {searchTabs.map((tab, i) => {
          const selected = i === active
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`${uid}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                'relative z-10 min-h-10 rounded-full px-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300',
                selected ? 'text-white' : 'text-ink-muted hover:text-ink'
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {searchTabs.map((tab, i) => (
        <div
          key={tab.id}
          id={`${uid}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${tab.id}`}
          hidden={i !== active}
        >
          {tab.id === 'sell' ? <SellPanel tab={tab} /> : <SearchPanel tab={tab} />}
        </div>
      ))}
      {footnote && <p className="mt-4 border-t border-hairline pt-3 text-[12px] leading-relaxed text-ink-muted">{footnote}</p>}
    </div>
  )
}
