/**
 * "The 24-hour promise" — the signature scroll scene after the house.
 * Copy rules (brief §2): the 24-hour claim is always qualified; offers are
 * "verified offers" from the buyer network, never "we buy your home".
 */
export const promiseSection = {
  eyebrow: 'The 24-hour promise',
  /** LEGAL REVIEW (brief §10): same claim as the hero headline */
  headline: 'We sell your property in 24 hours.',
  qualifier: 'A verified offer and token money within 24 hours of inspection, for document-ready properties.',
  steps: [
    { title: 'Inspection', text: 'Our expert walks your property with you.' },
    { title: 'Legal & title check', text: 'Our legal team verifies your papers, usually within 12 hours.' },
    { title: 'Verified offer', text: 'A price from our verified buyer network, locked in writing.' },
    { title: 'Token in your account', text: 'Your sale has begun, inside 24 hours.' },
  ],
  /** Shown here only — nowhere else on the site, at your request.
   *  LEGAL REVIEW: confirm exactly what "earn" covers and where it is donated. */
  giving: 'Everything we earn from it goes to charity.',
}

/** Words for the scrolling ribbon after the promise */
export const ribbonWords = ['Verified offer', 'Token in 24 hours', 'Title checked', 'One team', 'Rooted in trust']
