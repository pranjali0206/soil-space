import type { MetadataRoute } from 'next'
import { site } from '@/data/site'

const ROUTES = [
  '',
  '/sell',
  '/buy',
  '/invest',
  '/commercial',
  '/loans',
  '/property-check',
  '/legal',
  '/nri',
  '/platinum',
  '/insights',
  '/experts',
  '/about',
  '/contact',
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ROUTES.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/sell' ? 0.9 : 0.6,
  }))
}
