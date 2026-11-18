import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

export default function MobileCTA() {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 600)
  })

  return (
    <>
      {/* Mobile sticky bottom bar */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-3 bg-white/95 backdrop-blur-md border-t border-sand px-4 py-3 md:hidden"
        initial={{ y: 100 }}
        animate={{ y: visible ? 0 : 100 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <button className="flex-1 bg-terracotta text-white font-body font-semibold text-sm py-3 rounded-full active:scale-[0.97] transition-transform">
          Get my offer in 24 hrs
        </button>
        <a
          href="#"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-leaf text-white active:scale-[0.97] transition-transform"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </motion.div>

      {/* Desktop floating buttons */}
      <motion.div
        className="fixed bottom-8 right-8 z-40 hidden md:flex flex-col gap-3"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <a
          href="#"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-leaf text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </motion.div>
    </>
  )
}
