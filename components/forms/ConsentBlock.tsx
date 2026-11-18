'use client'

import Link from 'next/link'
import { useId } from 'react'
import { cn } from '@/lib/utils'
import { consentNotice, neverCollect } from '@/data/legal'
import SampleTag from '@/components/ui/SampleTag'

interface ConsentBlockProps {
  consent: boolean
  onConsentChange: (v: boolean) => void
  marketing: boolean
  onMarketingChange: (v: boolean) => void
  error?: string
  /** 'light' on white/warm surfaces, 'dark' on espresso */
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * Brief §10 — two separate, unticked checkboxes plus a short DPDP notice.
 * The required one gates the submit; marketing is always optional.
 */
export default function ConsentBlock({
  consent,
  onConsentChange,
  marketing,
  onMarketingChange,
  error,
  tone = 'light',
  className,
}: ConsentBlockProps) {
  const id = useId()
  const consentId = `${id}-consent`
  const marketingId = `${id}-marketing`
  const errorId = `${id}-consent-error`
  const noticeId = `${id}-notice`

  const dark = tone === 'dark'
  const text = dark ? 'text-espresso-muted' : 'text-ink-muted'
  const strong = dark ? 'text-white' : 'text-ink'
  const box = cn(
    'mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[5px] border-2 accent-leaf',
    dark ? 'border-espresso-muted' : 'border-input-border'
  )

  return (
    <fieldset className={cn('space-y-3', className)}>
      <legend className="sr-only">Consent</legend>

      <div className="flex items-start gap-3">
        <input
          id={consentId}
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => onConsentChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${noticeId} ${errorId}` : noticeId}
          className={box}
        />
        <label htmlFor={consentId} className={cn('text-sm leading-snug', strong)}>
          {consentNotice.consentLabel}
        </label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="pl-8 text-sm font-medium text-terracotta-text">
          {error}
        </p>
      )}

      <div className="flex items-start gap-3">
        <input
          id={marketingId}
          type="checkbox"
          name="marketingConsent"
          checked={marketing}
          onChange={(e) => onMarketingChange(e.target.checked)}
          className={box}
        />
        <label htmlFor={marketingId} className={cn('text-sm leading-snug', strong)}>
          {consentNotice.marketingLabel}
        </label>
      </div>

      <details id={noticeId} className={cn('group pl-8 text-xs leading-relaxed', text)}>
        <summary className="inline-flex min-h-6 cursor-pointer items-center gap-2 font-semibold underline-offset-4 hover:underline">
          How we use this
          <SampleTag />
        </summary>
        <ul className="mt-2 space-y-1">
          <li>{consentNotice.what}</li>
          <li>{consentNotice.why}</li>
          <li>{consentNotice.howLong}</li>
          <li>{consentNotice.withdraw}</li>
          <li>{consentNotice.grievance}</li>
          <li>{neverCollect}</li>
        </ul>
        <Link
          href={consentNotice.privacyHref}
          className={cn('mt-2 inline-block font-semibold underline underline-offset-4', dark ? 'text-brass' : 'text-terracotta-text')}
        >
          {consentNotice.privacyLinkLabel}
        </Link>
      </details>
    </fieldset>
  )
}
