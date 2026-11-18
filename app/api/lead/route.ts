import { NextResponse, type NextRequest } from 'next/server'
import { validateLead, leadShape } from '@/lib/lead'

/**
 * POST /api/lead — brief §10.
 *
 * TODO: CONNECT BACKEND. This is a stub: it validates, checks the honeypot,
 * verifies Turnstile when configured, rate-limits, and then stores NOTHING.
 * No personal data is written to logs — only the shape of the request.
 */

export const runtime = 'nodejs'

// --- Rate limit -------------------------------------------------------------
// In-memory, per server instance: 5 requests per IP per minute. Good enough for
// a stub and for a single Node server. On serverless hosts each instance has its
// own memory, so production should move this to the host's KV/edge limiter.
const WINDOW_MS = 60_000
const LIMIT = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5_000) hits.clear() // crude memory bound
  return recent.length > LIMIT
}

// --- Turnstile --------------------------------------------------------------
async function verifyTurnstile(token: unknown, ip: string): Promise<'ok' | 'failed' | 'not-configured'> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return 'not-configured'
  if (typeof token !== 'string' || !token) return 'failed'

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    })
    const data = (await res.json()) as { success?: boolean }
    return data.success ? 'ok' : 'failed'
  } catch {
    return 'failed'
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400 })
  }

  const result = validateLead(body)
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 })
  }

  const turnstile = await verifyTurnstile(body.turnstileToken, ip)
  if (turnstile === 'failed') {
    return NextResponse.json({ ok: false, error: 'bot_check_failed' }, { status: 403 })
  }

  // TODO: CONNECT BACKEND — send `result.lead` to the destination you choose
  // (CRM, sheet, email, webhook), then OTP-verify before any booking (brief §10).
  // Only the shape is logged — never the name, mobile or email.
  console.info('[lead] accepted (stub, not stored)', leadShape(result.lead), { turnstile })

  return NextResponse.json({ ok: true, stored: false, stub: true })
}

export function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405 })
}
