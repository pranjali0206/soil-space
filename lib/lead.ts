/**
 * One validator, used by the browser and the server (brief §10).
 *
 * Hand-rolled rather than pulling in zod: the shape is six fields, and the
 * brief pre-approves zod "only if no validator exists". This is that validator.
 */

export interface LeadInput {
  /** Step 1 — what the visitor is asking about */
  city?: unknown
  propertyType?: unknown
  size?: unknown
  intent?: unknown
  /** Step 2 — how to reach them */
  name?: unknown
  mobile?: unknown
  email?: unknown
  /** Consent */
  consent?: unknown
  marketingConsent?: unknown
  /** Anti-bot */
  company?: unknown // honeypot — must stay empty
  turnstileToken?: unknown
}

export interface Lead {
  city: string
  propertyType: string
  size: string
  intent: string
  name: string
  mobile: string
  email: string
  consent: true
  marketingConsent: boolean
}

export type FieldErrors = Partial<Record<keyof Lead | 'form', string>>

const INTENTS = ['sell', 'buy', 'invest', 'inspection', 'nri', 'platinum', 'callback'] as const

/** Indian mobile numbers: 10 digits starting 6–9, with optional +91 / 0 prefix. */
const MOBILE = /^(?:\+?91[-\s]?|0)?[6-9]\d{9}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function validateLead(input: LeadInput): { ok: true; lead: Lead } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {}

  const city = str(input.city)
  const propertyType = str(input.propertyType)
  const size = str(input.size)
  const intent = str(input.intent) || 'sell'
  const name = str(input.name)
  const mobile = str(input.mobile).replace(/[\s-]/g, '')
  const email = str(input.email)

  if (!city) errors.city = 'Please choose your city.'
  if (!propertyType) errors.propertyType = 'Please choose a property type.'
  if (!size) errors.size = 'Please tell us the size.'
  if (!(INTENTS as readonly string[]).includes(intent)) errors.intent = 'Unknown request type.'

  if (name.length < 2) errors.name = 'Please enter your name.'
  if (name.length > 80) errors.name = 'That name is too long.'

  if (!MOBILE.test(mobile)) errors.mobile = 'Please enter a 10-digit Indian mobile number.'
  if (email && !EMAIL.test(email)) errors.email = 'Please check that email address.'

  if (input.consent !== true && input.consent !== 'on' && input.consent !== 'true') {
    errors.consent = 'Please tick the box so we can contact you about this.'
  }

  // Honeypot: a real person never sees this field, so anything in it is a bot.
  if (str(input.company)) errors.form = 'Could not submit. Please try again.'

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return {
    ok: true,
    lead: {
      city,
      propertyType,
      size,
      intent,
      name,
      mobile,
      email,
      consent: true,
      marketingConsent: input.marketingConsent === true || input.marketingConsent === 'on',
    },
  }
}

/** Never log a lead. This is what goes to logs instead. */
export function leadShape(lead: Lead) {
  return {
    intent: lead.intent,
    city: lead.city,
    propertyType: lead.propertyType,
    hasEmail: Boolean(lead.email),
    marketingConsent: lead.marketingConsent,
  }
}
