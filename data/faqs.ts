export interface Faq {
  question: string
  answer: string
}

export const faqSectionTitle = 'Questions, answered honestly'

export const faqSectionSub =
  'Short answers, no fine print surprises. Anything else — ask us directly.'

export const faqSectionCta = { label: 'Talk to an expert', href: '/contact' }

export const faqs: Faq[] = [
  {
    question: 'Can my property really be sold in 24 hours?',
    answer:
      'For document-ready properties, yes: you get a verified offer from our buyer network and token money within 24 hours of inspection. Registration and full payout follow the government process, usually 3–15 days.',
  },
  {
    question: 'What does "document-ready" mean?',
    answer:
      'Your sale deed, tax receipts and encumbrance certificate are in order, and the title chain is clean. Not sure? Start with a free check — if papers need work, our Fix my papers path sorts them first.',
  },
  {
    question: 'How is the price decided?',
    answer:
      'We look at the circle rate, recent registered deals nearby and current asking prices, then adjust for your property’s condition and location. You see the full breakdown behind every offer — price with proof.',
  },
  {
    question: 'What if my property has a home loan?',
    answer:
      'That’s routine. We coordinate the bank NOC and loan closure, and the outstanding amount is settled from the sale proceeds at registration.',
  },
  {
    question: 'My papers are unregistered (sada chitthi) — can you help?',
    answer:
      'Yes. Our legal team helps regularise plain-paper agreements into a clean, registered title. It takes longer than 24 hours, but we handle the process with you from start to finish.',
  },
  {
    question: 'What are your fees?',
    answer:
      'A clear service fee, shown upfront before you commit — nothing hidden, nothing added later. You’ll see the exact figure with your estimate.',
  },
  {
    question: 'How does Platinum private access work?',
    answer:
      'Platinum is our private desk for ₹25 Cr+ properties. A dedicated deal team works under NDA with invite-only buyers. Request access and we’ll reach out within a day.',
  },
]
