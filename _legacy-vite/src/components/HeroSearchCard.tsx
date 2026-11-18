import { useState, useRef, type FC } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = ['Sell', 'Buy', 'Invest'] as const
type Tab = (typeof tabs)[number]

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Jaipur']
const propertyTypes = ['Flat', 'House', 'Plot', 'Commercial', 'Agricultural land']
const budgetRanges = ['Under ₹50 Lakh', '₹50 Lakh – ₹1 Cr', '₹1 Cr – ₹5 Cr', '₹5 Cr – ₹25 Cr', '₹25 Cr+']
const investBudgets = ['Under ₹25 Lakh', '₹25 Lakh – ₹1 Cr', '₹1 Cr – ₹5 Cr', '₹5 Cr+']
const plotTypes = ['Residential Plot', 'Agricultural Land', 'Commercial Plot', 'Farm Land']

const tabContent: Record<Tab, { fields: FieldConfig[]; button: string }> = {
  Sell: {
    fields: [
      { name: 'city', label: 'City', type: 'select', options: cities },
      { name: 'propertyType', label: 'Property type', type: 'select', options: propertyTypes },
      { name: 'area', label: 'Approx. area (sq ft)', type: 'text', inputMode: 'numeric' as const },
      { name: 'mobile', label: 'Mobile number', type: 'tel' },
    ],
    button: 'Get my price estimate',
  },
  Buy: {
    fields: [
      { name: 'city', label: 'City', type: 'select', options: cities },
      { name: 'budget', label: 'Budget range', type: 'select', options: budgetRanges },
      { name: 'propertyType', label: 'Property type', type: 'select', options: propertyTypes },
    ],
    button: 'Explore verified properties',
  },
  Invest: {
    fields: [
      { name: 'city', label: 'City', type: 'select', options: cities },
      { name: 'budget', label: 'Budget', type: 'select', options: investBudgets },
      { name: 'plotType', label: 'Plot / Land type', type: 'select', options: plotTypes },
    ],
    button: 'See investment plots',
  },
}

interface FieldConfig {
  name: string
  label: string
  type: 'text' | 'select' | 'tel'
  options?: string[]
  inputMode?: 'numeric' | 'tel' | 'text'
}

function FloatingField({ field }: { field: FieldConfig }) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')
  const isActive = focused || value.length > 0
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null)

  return (
    <div
      className="relative w-full cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <motion.label
        className={cn(
          'pointer-events-none absolute left-0 origin-left transition-colors duration-200',
          isActive
            ? 'text-[11px] font-medium text-terracotta top-0'
            : 'text-[15px] text-body-light top-[18px]'
        )}
        animate={{
          y: isActive ? 0 : 0,
          scale: isActive ? 1 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {field.label}
      </motion.label>

      <div className="relative pt-4 pb-2">
        {field.type === 'select' ? (
          <div className="relative">
            <select
              ref={inputRef as React.RefObject<HTMLSelectElement>}
              className="w-full appearance-none bg-transparent text-[15px] text-body outline-none cursor-pointer pr-6"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            >
              <option value="" disabled hidden></option>
              {field.options?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-body-light" />
          </div>
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type={field.type === 'tel' ? 'tel' : 'text'}
            inputMode={field.inputMode || 'text'}
            className="w-full bg-transparent text-[15px] text-body outline-none"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
        )}
      </div>

      {/* Bottom border with center-out terracotta fill */}
      <div className="relative h-[1.5px] w-full bg-sand-dark">
        <motion.div
          className="absolute inset-0 bg-terracotta origin-center"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

const HeroSearchCard: FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Sell')
  const content = tabContent[activeTab]

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 md:p-8">
      {/* Tab bar */}
      <div className="flex items-center gap-1 bg-cream rounded-full p-1 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              'relative flex-1 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 z-10',
              activeTab === tab ? 'text-white' : 'text-body-light hover:text-body'
            )}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="tab-pill"
                className="absolute inset-0 bg-terracotta rounded-full"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5"
        >
          {content.fields.map((field) => (
            <FloatingField key={`${activeTab}-${field.name}`} field={field} />
          ))}

          <button
            type="button"
            className="group relative w-full mt-2 py-3.5 bg-terracotta text-white text-[15px] font-semibold rounded-full overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-terracotta/20 active:scale-[0.97]"
          >
            <span className="absolute inset-0 bg-marigold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">{content.button}</span>
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default HeroSearchCard
