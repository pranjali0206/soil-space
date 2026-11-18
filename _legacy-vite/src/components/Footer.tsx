import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'

const footerLinks = {
  Sell: ['Sell your property', 'Get price estimate', 'Platinum access', 'Seller FAQ'],
  Buy: ['Verified properties', 'Search by city', 'New launches', 'Buyer FAQ'],
  Invest: ['Investment plots', 'Land parcels', 'Growth reports', 'Investor guide'],
  Services: ['Home loans', 'Seller loan closure', 'Title verification', 'Registration help', 'Mutation assistance'],
  Company: ['About us', 'Careers', 'Contact', 'Press'],
  Legal: ['Terms of service', 'Privacy policy', 'Disclaimer', 'RERA compliance'],
}

export default function Footer() {
  const { ref, inView } = useInView(0.15)

  const tagline = 'Rooted in trust.'

  return (
    <footer ref={ref} className="bg-soil text-cream/80 pt-16 md:pt-24 pb-8">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-10 md:gap-6 mb-16">
          {/* Brand column */}
          <div className="md:w-1/4 shrink-0">
            <h3 className="font-heading text-2xl font-semibold text-cream mb-4">
              Earth Spaces
            </h3>
            <p className="text-sm text-cream/60 leading-relaxed mb-6">
              India's 24-hour property platform. Transparent, verified and handled end to end.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-2 hover:text-cream transition-colors">
                <Phone className="w-4 h-4 text-marigold" />
                +91 XXXXX XXXXX
              </a>
              <a href="mailto:hello@earthspaces.in" className="flex items-center gap-2 hover:text-cream transition-colors">
                <Mail className="w-4 h-4 text-marigold" />
                hello@earthspaces.in
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-cream transition-colors">
                <MessageCircle className="w-4 h-4 text-marigold" />
                WhatsApp
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-marigold shrink-0" />
                [Office address placeholder]
              </span>
            </div>
          </div>

          {/* Link columns */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 md:gap-4">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-cream font-semibold text-sm mb-3">{heading}</h4>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs text-cream/60 hover:text-cream transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* RERA and legal */}
        <div className="border-t border-cream/10 pt-8 mb-12">
          <p className="text-xs text-cream/40 text-center">
            RERA Registration No: [PLACEHOLDER] · All property details are verified but buyers should conduct independent due diligence.
          </p>
        </div>

        {/* Tagline */}
        <div className="text-center pb-4">
          <h2 className="font-heading text-4xl md:text-6xl font-semibold text-cream/15 leading-none">
            {tagline.split('').map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.05 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char === ' ' ? ' ' : char}
              </motion.span>
            ))}
          </h2>
        </div>

        <p className="text-center text-xs text-cream/30 mt-4">
          © {new Date().getFullYear()} Earth Spaces. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
