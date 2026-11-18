/**
 * Consent copy for every lead form (brief §10, DPDP Act 2023).
 *
 * SAMPLE — replace before launch.
 * TODO: REAL DATA — this wording is a placeholder until your lawyer supplies
 * the final notice. The structure (what / why / how long / how to withdraw /
 * grievance contact) is what the Act asks for; the words are not legal advice.
 */
export const consentNotice = {
  /** Required, unticked by default */
  consentLabel:
    'I agree that Earth Spaces may use my name and mobile number to contact me about this request.',
  /** Separate, optional, unticked by default */
  marketingLabel: 'Also send me occasional updates about properties and services. (Optional)',

  /** The short notice that sits under the checkboxes */
  what: 'We collect only your city, property type, size, name, mobile number and (optionally) email.',
  why: 'We use them to prepare your estimate or offer and to call you back about it. Nothing else.',
  howLong:
    'We keep them for [XX] months after your request closes, then delete them. TODO: REAL DATA',
  withdraw:
    'You can withdraw consent at any time by writing to [privacy@domain] or replying STOP. TODO: REAL DATA',
  grievance: 'Grievance officer: [Name], [email], [phone]. TODO: REAL DATA',

  privacyLinkLabel: 'Read our privacy notice',
  privacyHref: '/legal#privacy',
}

/** What we promise never to ask for (brief §10) */
export const neverCollect = 'We never ask for Aadhaar, PAN or documents through this form.'

export const formMessages = {
  sending: 'Sending…',
  success: 'Thank you. Our team will call you shortly.',
  successSample:
    'Thank you. (Preview build — this form validates but does not store anything yet.)',
  rateLimited: 'Too many attempts. Please wait a minute and try again.',
  generic: 'Something went wrong. Please try again, or call us directly.',
}
