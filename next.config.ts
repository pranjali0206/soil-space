import type { NextConfig } from 'next'

/**
 * Security headers — brief §10.
 *
 * ASSUMPTION (Q7 still open): these are served by Next itself, which works on
 * Vercel and on any `next start` Node host. A purely static export to a CDN
 * would ignore them and need the same list in the host's own config.
 *
 * CSP notes:
 * - 'unsafe-inline' on script-src is required today: Next injects inline
 *   bootstrap scripts, and the §7.0 intro script is inline. Moving to nonces
 *   needs middleware and dynamic rendering, which would cost the static build.
 * - challenges.cloudflare.com is allowed for Turnstile (brief §10).
 * - 'unsafe-eval' is added in development only (React refresh needs it).
 */
const isDev = process.env.NODE_ENV !== 'production'
// Only upgrade sub-requests when the site is actually served over HTTPS.
// WebKit upgrades even http://localhost, so an unconditional directive left a
// local or HTTP-preview build with no scripts or styles in Safari.
const servedOverHttps = (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https://')

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? ' ws: wss:' : ''} https://challenges.cloudflare.com`,
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(servedOverHttps ? ['upgrade-insecure-requests'] : []),
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // HSTS only means anything over HTTPS; browsers ignore it on localhost.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'X-Frame-Options', value: 'DENY' }, // legacy twin of frame-ancestors
]

// Opt-in: cap build workers on low-memory machines (e.g. NEXT_BUILD_CPUS=2).
// Unset → Next's default (one worker per core).
const buildCpus = Number(process.env.NEXT_BUILD_CPUS) || undefined

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(buildCpus ? { experimental: { cpus: buildCpus } } : {}),
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
