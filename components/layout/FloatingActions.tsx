'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, Phone, Sparkles, X, Send } from 'lucide-react'
import { site } from '@/data/site'
import { faqs } from '@/data/faqs'
import { SHOW_AI_ASSISTANT } from '@/lib/flags'

const EASE = [0.22, 1, 0.36, 1] as const

const SUGGESTED: { label: string; faqIndex: number }[] = [
  { label: 'How fast can I sell?', faqIndex: 0 },
  { label: 'What documents do I need?', faqIndex: 1 },
  { label: 'What are the fees?', faqIndex: 5 },
]

const FALLBACK_REPLY =
  'I’m a small demo assistant, so I can only answer a few common questions for now. For anything specific, our experts are a call away.'

interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}

function matchReply(text: string): string {
  const q = text.toLowerCase()
  if (q.includes('fast') || q.includes('24') || q.includes('quick') || q.includes('soon'))
    return faqs[0].answer
  if (q.includes('document') || q.includes('paper')) return faqs[1].answer
  if (q.includes('price') || q.includes('worth') || q.includes('value')) return faqs[2].answer
  if (q.includes('loan')) return faqs[3].answer
  if (q.includes('chitthi') || q.includes('unregistered')) return faqs[4].answer
  if (q.includes('fee') || q.includes('charge') || q.includes('cost')) return faqs[5].answer
  if (q.includes('platinum') || q.includes('private')) return faqs[6].answer
  return FALLBACK_REPLY
}

/** §4.3 — floating WhatsApp / expert / AI-assistant stack (md+) */
export default function FloatingActions() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!drawerOpen) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [drawerOpen])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages])

  const ask = (text: string, reply: string) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text },
      { role: 'assistant', text: reply },
    ])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    ask(text, matchReply(text))
    setInput('')
  }

  return (
    <>
      {/* Floating stack — md+ only (mobile gets the sticky CTA bar) */}
      <motion.div
        className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
        aria-hidden={!visible}
        inert={!visible}
      >
        <a
          href={site.whatsapp}
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf text-white shadow-lifted transition-transform hover:scale-105 active:scale-[0.97] motion-reduce:transition-none"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>

        <Link
          href="/contact"
          className="group flex h-12 items-center overflow-hidden rounded-full bg-terracotta text-white shadow-lifted transition-all hover:bg-terracotta-hover active:scale-[0.97] motion-reduce:transition-none"
          aria-label="Talk to an expert"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center">
            <Phone className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[160px] group-hover:pr-5 motion-reduce:transition-none">
            Talk to an expert
          </span>
        </Link>

        {SHOW_AI_ASSISTANT && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open the Earth Spaces assistant"
          aria-expanded={drawerOpen}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-marigold shadow-[0_4px_20px_rgba(59,38,24,0.15)] ring-1 ring-soil-200 transition-transform hover:scale-105 active:scale-[0.97] motion-reduce:transition-none"
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </button>
        )}
      </motion.div>

      {/* AI drawer — hidden until it runs behind a rate-limited server proxy (brief §10) */}
      <AnimatePresence>
        {SHOW_AI_ASSISTANT && drawerOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close assistant"
              className="fixed inset-0 z-[70] bg-soil-900/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Earth Spaces assistant"
              className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[380px] flex-col rounded-l-[24px] bg-white shadow-[0_12px_48px_rgba(59,38,24,0.2)]"
              initial={reduced ? { opacity: 0 } : { x: '100%' }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reduced ? 0.15 : 0.45, ease: EASE }}
            >
              <div className="flex items-center justify-between border-b border-soil-200 px-5 py-4">
                <div>
                  <p className="font-heading text-lg font-bold text-soil-900">
                    Ask {site.brand}
                  </p>
                  <p className="text-[11px] text-muted">
                    Demo assistant — sample answers only
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-mist hover:text-ink"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              <div
                ref={logRef}
                className="flex-1 space-y-3 overflow-y-auto px-5 py-4"
                aria-live="polite"
              >
                {messages.length === 0 && (
                  <div>
                    <p className="text-sm text-muted">
                      Hello! Try one of these to start:
                    </p>
                    <div className="mt-3 flex flex-col items-start gap-2">
                      {SUGGESTED.map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() =>
                            ask(chip.label, faqs[chip.faqIndex].answer)
                          }
                          className="rounded-full border border-green-100 bg-green-50 px-4 py-2 text-[13px] font-medium text-green-900 transition-colors hover:bg-green-100"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={
                      m.role === 'user'
                        ? 'ml-8 rounded-2xl rounded-br-md bg-green-700 px-4 py-2.5 text-sm text-white'
                        : 'mr-8 rounded-2xl rounded-bl-md bg-mist px-4 py-2.5 text-sm text-ink'
                    }
                  >
                    {m.text}
                    {m.role === 'assistant' && m.text === FALLBACK_REPLY && (
                      <Link
                        href="/contact"
                        className="mt-1.5 block text-[13px] font-semibold text-green-700 hover:underline"
                      >
                        Talk to an expert →
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-soil-200 px-4 py-3"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a question…"
                  aria-label="Ask the demo assistant"
                  className="h-11 flex-1 rounded-full border border-soil-200 bg-white px-4 text-sm text-ink outline-none placeholder:text-muted focus:border-green-700"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-700 text-white transition-colors hover:bg-green-900 active:scale-[0.97]"
                >
                  <Send className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
