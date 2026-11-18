export interface Article {
  title: string
  excerpt: string
  author: string
  date: string
  image: string
  href: string
}

export const articlesSection = {
  title: 'News and guides',
  subtitle: 'Read what’s happening in property',
  cta: { label: 'See all articles', href: '/insights' },
}

// SAMPLE — replace before launch
export const articles: Article[] = [
  {
    title: 'What documents do you need to sell a property?',
    excerpt:
      'Sale deed, tax receipts, encumbrance certificate — a plain-language checklist of what matters, what can wait, and what our legal team sorts out for you.',
    author: 'Earth Spaces editorial',
    date: '12 Nov 2026',
    image: '/images/article-documents.png',
    href: '/insights#guides',
  },
  {
    title: 'Namantaran explained: updating land records after a sale',
    excerpt:
      'Registration is not the last step. Here is how mutation works, why it protects the new owner, and how long it takes in different states.',
    author: 'Earth Spaces editorial',
    date: '5 Nov 2026',
    image: '/images/article-namantaran.png',
    href: '/insights#guides',
  },
  {
    title: 'Selling with an unregistered sada chitthi — what to do first',
    excerpt:
      'Plenty of family property changed hands on plain-paper agreements. The path to a clean, registered title is clearer than you might think.',
    author: 'Earth Spaces editorial',
    date: '28 Oct 2026',
    image: '/images/article-sada-chitthi.png',
    href: '/insights#guides',
  },
]
