'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Send, X } from 'lucide-react'
import { site } from '@/data/site'
import { faqs } from '@/data/faqs'

/*
 * The demo AI assistant, moved out of FloatingActions so it is only ever
 * loaded when SHOW_AI_ASSISTANT is true. Brief §10: it stays hidden until it
 * runs behind a rate-limited server proxy, gives no price quotes and no legal,
 * tax or investment advice, hands off to a human, and carries the label below.
 * This version only matches canned FAQ answers locally.
 */

const LABEL = 'AI assistant. Answers may be wrong. Our team confirms everything.'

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
  if (q.includes('fast') || q.includes('24') || q.includes('quick') || q.includes('soon')) return faqs[0].answer
  if (q.includes('document') || q.includes('paper')) return faqs[1].answer
  if (q.includes('price') || q.includes('worth') || q.includes('value')) return faqs[2].answer
  if (q.includes('loan')) return faqs[3].answer
  if (q.includes('chitthi') || q.includes('unregistered')) return faqs[4].answer
  if (q.includes('fee') || q.includes('charge') || q.includes('cost')) return faqs[5].answer
  if (q.includes('platinum') || q.includes('private')) return faqs[6].answer
  return FALLBACK_REPLY
}

export default function AssistantDrawer({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages])

  const ask = (text: string, reply: string) =>
    setMessages((prev) => [...prev, { role: 'user', text }, { role: 'assistant', text: reply }])

  return (
    <>
      <button type="button" aria-label="Close assistant" className="fixed inset-0 z-[70] bg-espresso/30" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Ask ${site.brand}`}
        className="es-fade-up fixed inset-y-0 right-0 z-[70] flex w-full max-w-[380px] flex-col rounded-l-[24px] bg-white shadow-lifted"
      >
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div>
            <p className="font-heading text-lg font-bold text-soil">Ask {site.brand}</p>
            <p className="text-[12px] text-ink-muted">{LABEL}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-bg-warm hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4" aria-live="polite">
          {messages.length === 0 && (
            <div>
              <p className="text-sm text-ink-muted">Hello! Try one of these to start:</p>
              <div className="mt-3 flex flex-col items-start gap-2">
                {SUGGESTED.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => ask(chip.label, faqs[chip.faqIndex].answer)}
                    className="rounded-full border border-leaf/30 bg-tint-sage px-4 py-2 text-[13px] font-medium text-leaf-deep transition-colors hover:border-leaf"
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
                  ? 'ml-8 rounded-2xl rounded-br-md bg-leaf-deep px-4 py-2.5 text-sm text-white'
                  : 'mr-8 rounded-2xl rounded-bl-md bg-bg-warm px-4 py-2.5 text-sm text-ink'
              }
            >
              {m.text}
              {m.role === 'assistant' && m.text === FALLBACK_REPLY && (
                <Link href="/contact" className="mt-1.5 block text-[13px] font-semibold text-terracotta-text hover:underline">
                  Talk to an expert →
                </Link>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            const text = input.trim()
            if (!text) return
            ask(text, matchReply(text))
            setInput('')
          }}
          className="flex items-center gap-2 border-t border-hairline px-4 py-3"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a question…"
            aria-label="Ask the assistant"
            className="h-11 flex-1 rounded-full border border-input-border bg-white px-4 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-leaf"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta text-white transition-colors hover:bg-terracotta-hover"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </>
  )
}
