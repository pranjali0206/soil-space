// Runs after `npm run build` (npm "postbuild" hook).
//
// On Cloudflare Workers Builds only (WORKERS_CI is set there), it turns the
// plain Next.js build into the Worker bundle (.open-next/) by running the
// OpenNext Cloudflare build. That makes the deploy work even when the
// dashboard's build command is still `npm run build`.
//
// It does nothing:
//   - on your own machine (no WORKERS_CI), so local builds are unchanged;
//   - inside OpenNext's own Next.js build (it sets NEXT_PRIVATE_STANDALONE),
//     so it never recurses — and the recommended dashboard settings
//     (build: `npx opennextjs-cloudflare build`) keep working as before.
import { execSync } from 'node:child_process'

if (!process.env.WORKERS_CI) process.exit(0)
if (process.env.NEXT_PRIVATE_STANDALONE) process.exit(0)

console.log('\n[cf-postbuild] Cloudflare build detected: bundling the Worker with OpenNext…\n')
execSync('npx opennextjs-cloudflare build', { stdio: 'inherit' })
