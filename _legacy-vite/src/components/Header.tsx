import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const navLinks = [
  { label: 'Sell', href: '#sell' },
  { label: 'Buy', href: '#buy' },
  { label: 'Invest', href: '#invest' },
  { label: 'Home Loans', href: '#loans' },
  { label: 'Legal Help', href: '#legal' },
  { label: 'About', href: '#about' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const lastScrollY = useRef(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsScrolled(currentY > 20)
      if (currentY > lastScrollY.current && currentY > 100) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
          isScrolled
            ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(91,58,41,0.08)]'
            : 'bg-transparent'
        )}
        animate={{
          y: isHidden && !isMenuOpen ? -100 : 0,
        }}
        transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <span className="text-leaf">
              <Leaf className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2.2} />
            </span>
            <span className="font-heading text-soil text-xl md:text-2xl font-semibold tracking-tight">
              Earth Spaces
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-body-light hover:text-soil transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-terracotta transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="#login"
              className="text-sm font-medium text-body-light hover:text-soil transition-colors duration-200"
            >
              Login
            </a>
            <a
              href="#sell"
              className="inline-flex items-center px-5 py-2.5 bg-terracotta text-cream text-sm font-semibold rounded-full hover:bg-terracotta-dark transition-colors duration-200"
            >
              Sell in 24 hrs
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative z-[60] w-10 h-10 flex items-center justify-center text-soil"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6 text-cream" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[55] bg-soil flex flex-col items-center justify-center"
            initial={reducedMotion
              ? { opacity: 0 }
              : { clipPath: 'circle(0% at calc(100% - 36px) 32px)' }
            }
            animate={reducedMotion
              ? { opacity: 1 }
              : { clipPath: 'circle(150% at calc(100% - 36px) 32px)' }
            }
            exit={reducedMotion
              ? { opacity: 0 }
              : { clipPath: 'circle(0% at calc(100% - 36px) 32px)' }
            }
            transition={{ duration: reducedMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col items-center gap-7">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-heading text-cream text-3xl font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.5,
                    delay: reducedMotion ? 0 : 0.2 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                className="flex flex-col items-center gap-4 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.2 + navLinks.length * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <a href="#login" className="text-cream/70 text-lg font-medium" onClick={() => setIsMenuOpen(false)}>
                  Login
                </a>
                <a
                  href="#sell"
                  className="inline-flex items-center px-8 py-3 bg-terracotta text-cream text-lg font-semibold rounded-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sell in 24 hrs
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
