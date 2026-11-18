'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import TextRollButton from '@/components/motion/TextRollButton'
import { searchTabs, rentComingSoon, type SearchField, type SearchTab } from '@/data/search'

const EASE = [0.22, 1, 0.36, 1] as const

function Field({ field }: { field: SearchField }) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')
  const active = focused || value.length > 0
  const id = `hero-field-${field.name}`

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-0 transition-all duration-200',
          active
            ? 'top-0 text-[11px] font-semibold text-green-700'
            : 'top-[20px] text-[15px] text-muted'
        )}
      >
        {field.label}
      </label>

      <div className="pt-4 pb-2">
        {field.type === 'select' ? (
          <div className="relative">
            <select
              id={id}
              className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[15px] text-ink outline-none"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            >
              <option value="" disabled hidden />
              {field.options?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        ) : (
          <input
            id={id}
            type={field.type === 'tel' ? 'tel' : 'text'}
            inputMode={field.inputMode ?? 'text'}
            className="w-full bg-transparent text-[15px] text-ink outline-none"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete={field.type === 'tel' ? 'tel' : 'off'}
          />
        )}
      </div>

      {/* bottom border — green fills from centre on focus */}
      <div className="relative h-[1.5px] w-full bg-soil-200">
        <span
          className={cn(
            'absolute inset-0 origin-center bg-terracotta transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            focused ? 'scale-x-100' : 'scale-x-0'
          )}
        />
      </div>
    </div>
  )
}

function RentPanel() {
  return (
    <div className="flex flex-col gap-5 py-2">
      <p className="text-sm text-muted">{rentComingSoon.message}</p>
      <Field field={{ name: 'notify-mobile', label: 'Mobile number', type: 'tel', inputMode: 'tel' }} />
      <TextRollButton variant="outline-green" className="w-full">
        Notify me
      </TextRollButton>
    </div>
  )
}

/** §5.2 — hero search card with sliding pill tabs */
export default function HeroSearchCard() {
  const [activeId, setActiveId] = useState<SearchTab['id']>('sell')
  const activeTab = searchTabs.find((t) => t.id === activeId)!

  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.25)] md:p-7 lg:ml-auto">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="What would you like to do?"
        className="mb-6 flex items-center gap-1 overflow-x-auto rounded-full bg-mist p-1 [scrollbar-width:none]"
      >
        {searchTabs.map((tab) => {
          const selected = tab.id === activeId
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                'relative shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200',
                selected
                  ? 'text-white'
                  : tab.comingSoon
                    ? 'text-ink-muted'
                    : 'text-muted hover:text-ink'
              )}
            >
              {selected && (
                <motion.span
                  layoutId="hero-tab-pill"
                  className="absolute inset-0 rounded-full bg-terracotta"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.label}
                {tab.comingSoon && (
                  <span className="rounded-full bg-marigold px-1.5 py-px text-[9px] font-bold text-soil-900 uppercase tracking-wide">
                    soon
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          role="tabpanel"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {activeTab.comingSoon ? (
            <RentPanel />
          ) : (
            <div className="flex flex-col gap-5">
              {activeTab.fields.map((field) => (
                <Field key={`${activeId}-${field.name}`} field={field} />
              ))}
              <TextRollButton variant="solid" arrow className="mt-1 w-full">
                {activeTab.button}
              </TextRollButton>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
