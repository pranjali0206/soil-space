import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

/**
 * OpenNext for Cloudflare Workers. Every page on this site is prerendered and
 * nothing revalidates, so pages are served straight from the Workers static
 * assets (no R2/KV bucket needed). Switch to the R2 cache if ISR is ever added.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})
