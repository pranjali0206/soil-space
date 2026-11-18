import { useState, useMemo, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Landmark,
  FileX,
  ShieldCheck,
  FileCheck,
  RefreshCw,
  FileText,
  ArrowRight,
} from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const services = [
  {
    icon: Landmark,
    title: 'Home loans & loan against property',
    desc: 'Partner banks, instant eligibility check',
  },
  {
    icon: FileX,
    title: 'Seller loan closure',
    desc: 'Bank NOC and existing loan settlement handled',
  },
  {
    icon: ShieldCheck,
    title: 'Title & legal verification',
    desc: 'Chain documents, encumbrance certificate',
  },
  {
    icon: FileCheck,
    title: 'Registration & stamp duty',
    desc: 'End-to-end at the sub-registrar office',
  },
  {
    icon: RefreshCw,
    title: 'Mutation (Namantaran)',
    desc: 'Revenue records updated in the new owner\'s name',
  },
  {
    icon: FileText,
    title: 'Document regularisation',
    desc: 'Help converting unregistered papers into a clean, registered title',
  },
]

function formatIndian(n: number): string {
  const s = Math.round(n).toString()
  if (s.length <= 3) return s
  let last3 = s.slice(-3)
  let remaining = s.slice(0, -3)
  let result = ''
  while (remaining.length > 2) {
    result = ',' + remaining.slice(-2) + result
    remaining = remaining.slice(0, -2)
  }
  result = remaining + result + ',' + last3
  return result
}

function DonutChart({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest
  const pRatio = principal / total
  const iRatio = interest / total
  const r = 40
  const circumference = 2 * Math.PI * r
  const pLen = circumference * pRatio
  const iLen = circumference * iRatio

  return (
    <svg viewBox="0 0 100 100" className="w-28 h-28">
      {/* interest arc */}
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#E8A33D"
        strokeWidth="12"
        strokeDasharray={`${iLen} ${circumference}`}
        strokeDashoffset={0}
        transform="rotate(-90 50 50)"
        strokeLinecap="round"
      />
      {/* principal arc */}
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#C8693B"
        strokeWidth="12"
        strokeDasharray={`${pLen} ${circumference}`}
        strokeDashoffset={-iLen}
        transform="rotate(-90 50 50)"
        strokeLinecap="round"
      />
    </svg>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Services() {
  const { ref, inView } = useInView(0.15)
  const { ref: calcRef, inView: calcInView } = useInView(0.2)

  const [loanAmount, setLoanAmount] = useState(3000000)
  const [interestRate, setInterestRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)

  const emi = useMemo(() => {
    const r = interestRate / 12 / 100
    const n = tenure * 12
    if (r === 0) return loanAmount / n
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  }, [loanAmount, interestRate, tenure])

  const totalPayment = emi * tenure * 12
  const totalInterest = totalPayment - loanAmount

  const handleLoan = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLoanAmount(Number(e.target.value))
  }, [])
  const handleRate = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInterestRate(Number(e.target.value))
  }, [])
  const handleTenure = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTenure(Number(e.target.value))
  }, [])

  function formatLoanLabel(v: number) {
    if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)} Cr`
    if (v >= 100000) return `₹${(v / 100000).toFixed(0)} L`
    return `₹${formatIndian(v)}`
  }

  return (
    <section className="bg-cream py-24 md:py-32">
      <div ref={ref} className="mx-auto max-w-[1240px] px-5 md:px-8">
        <motion.h2
          className="font-heading text-3xl md:text-[44px] leading-tight font-semibold text-soil mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          We handle the hard parts
        </motion.h2>
        <motion.p
          className="text-body-light text-base md:text-lg text-center mb-12 md:mb-16 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          From bank loans to mutation — every step of the property journey, under one roof.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-16 md:mb-20">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 hover:-translate-y-1.5"
              custom={i}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
            >
              <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <s.icon className="w-5 h-5 text-terracotta" />
              </div>
              <h3 className="font-semibold text-body text-base mb-1.5">{s.title}</h3>
              <p className="text-body-light text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* EMI Calculator */}
        <motion.div
          ref={calcRef}
          className="bg-white rounded-2xl p-6 md:p-8 shadow max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={calcInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-heading text-xl md:text-2xl font-semibold text-soil mb-6 text-center">
            EMI Calculator
          </h3>

          <div className="space-y-6 mb-8">
            {/* Loan amount */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-body">Loan amount</label>
                <span className="text-sm font-semibold text-terracotta tabular-nums">
                  {formatLoanLabel(loanAmount)}
                </span>
              </div>
              <input
                type="range"
                min={500000}
                max={50000000}
                step={100000}
                value={loanAmount}
                onChange={handleLoan}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-sand accent-terracotta
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-terracotta
                  [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:active:scale-125
                  [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-terracotta [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:active:scale-125"
              />
              <div className="flex justify-between text-xs text-body-light mt-1">
                <span>₹5 L</span>
                <span>₹5 Cr</span>
              </div>
            </div>

            {/* Interest rate */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-body">Interest rate</label>
                <span className="text-sm font-semibold text-terracotta tabular-nums">
                  {interestRate.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                step={0.1}
                value={interestRate}
                onChange={handleRate}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-sand accent-terracotta
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-terracotta
                  [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:active:scale-125
                  [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-terracotta [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:active:scale-125"
              />
              <div className="flex justify-between text-xs text-body-light mt-1">
                <span>6%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Tenure */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-body">Tenure</label>
                <span className="text-sm font-semibold text-terracotta tabular-nums">
                  {tenure} {tenure === 1 ? 'year' : 'years'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={tenure}
                onChange={handleTenure}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-sand accent-terracotta
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-terracotta
                  [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:active:scale-125
                  [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-terracotta [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:active:scale-125"
              />
              <div className="flex justify-between text-xs text-body-light mt-1">
                <span>1 yr</span>
                <span>30 yrs</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mb-6">
            <DonutChart principal={loanAmount} interest={totalInterest} />

            <div className="flex-1 space-y-3 text-center sm:text-left">
              <div>
                <p className="text-xs text-body-light uppercase tracking-wide">Monthly EMI</p>
                <p className="text-2xl md:text-3xl font-bold text-soil tabular-nums">
                  ₹{formatIndian(emi)}
                </p>
              </div>
              <div className="flex gap-6 justify-center sm:justify-start">
                <div>
                  <p className="text-xs text-body-light">Total interest</p>
                  <p className="text-sm font-semibold text-marigold tabular-nums">
                    ₹{formatIndian(totalInterest)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-body-light">Total payment</p>
                  <p className="text-sm font-semibold text-body tabular-nums">
                    ₹{formatIndian(totalPayment)}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 text-xs text-body-light justify-center sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-terracotta inline-block" />
                  Principal
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-marigold inline-block" />
                  Interest
                </span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white px-6 py-3 rounded-full font-medium text-sm transition-colors duration-200">
              Check my loan eligibility
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
