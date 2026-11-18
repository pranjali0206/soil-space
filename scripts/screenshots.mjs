#!/usr/bin/env node
/**
 * Screenshot sheets — brief §11/§12.
 *
 *   node scripts/screenshots.mjs [baseUrl] [--pages=/,/__styleguide] [--engines=chromium,firefox,webkit]
 *                                [--widths=360,390,768,1024,1280,1440,1920] [--viewport-only]
 *
 * Git Bash on Windows rewrites `--pages=/x` into a file path; prefix the
 * command with MSYS_NO_PATHCONV=1 there (PowerShell and npm scripts are fine).
 *
 * Defaults: http://localhost:3000, the home page, Chromium, all seven widths.
 * Output: artifacts/screenshots/<engine>/<page>@<width>.png (gitignored).
 *
 * Full-page shots run with prefers-reduced-motion: reduce, so every scroll-
 * triggered reveal is already in its final state; otherwise anything below the
 * fold would be captured mid-animation or invisible. --viewport-only keeps
 * motion on and captures just the first screen, for checking the hero.
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium, firefox, webkit } from '@playwright/test'

const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`))
  return hit ? hit.split('=')[1] : fallback
}
const baseUrl = (args.find((a) => !a.startsWith('--')) ?? 'http://localhost:3000').replace(/\/$/, '')
const pages = flag('pages', '/').split(',')
const engines = flag('engines', 'chromium').split(',')
const widths = flag('widths', '360,390,768,1024,1280,1440,1920').split(',').map(Number)
const viewportOnly = args.includes('--viewport-only')

const launchers = { chromium, firefox, webkit }
const heightFor = (w) => (w < 768 ? 800 : w < 1280 ? 1024 : 900)
const slug = (p) => (p === '/' ? 'home' : p.replace(/^\/+/, '').replace(/[^\w-]+/g, '-'))

const outRoot = path.resolve('artifacts/screenshots')
let failures = 0

for (const engine of engines) {
  const launcher = launchers[engine]
  if (!launcher) {
    console.error(`unknown engine: ${engine}`)
    failures++
    continue
  }
  let browser
  try {
    browser = await launcher.launch()
  } catch (err) {
    console.error(`[${engine}] not installed — run: npx playwright install ${engine}`)
    failures++
    continue
  }
  const dir = path.join(outRoot, engine)
  await mkdir(dir, { recursive: true })

  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: heightFor(width) },
      deviceScaleFactor: 1,
      reducedMotion: viewportOnly ? 'no-preference' : 'reduce',
    })
    const page = await context.newPage()
    const consoleErrors = []
    page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()))

    for (const p of pages) {
      const url = `${baseUrl}${p}`
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      if (!viewportOnly) {
        // A full-page capture never scrolls, so IntersectionObserver-gated
        // reveals would stay in their hidden state and photograph as blank
        // space. Walk the page once so every one of them fires, then return.
        await page.evaluate(async () => {
          const step = Math.round(window.innerHeight * 0.6)
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
            window.scrollTo(0, y)
            await new Promise((r) => setTimeout(r, 80))
          }
          window.scrollTo(0, 0)
        })
      }
      await page.waitForTimeout(viewportOnly ? 1500 : 600)
      const file = path.join(dir, `${slug(p)}${viewportOnly ? '-viewport' : ''}@${width}.png`)
      await page.screenshot({ path: file, fullPage: !viewportOnly })

      // Horizontal overflow is a layout bug at any width (brief §3: no sideways scroll)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      const flags = [
        overflow > 0 ? `OVERFLOW +${overflow}px` : null,
        consoleErrors.length ? `${consoleErrors.length} console error(s)` : null,
      ].filter(Boolean)
      console.log(`[${engine}] ${p} @${width}  ${flags.length ? flags.join(' · ') : 'ok'}`)
      if (flags.length) failures++
      consoleErrors.length = 0
    }
    await context.close()
  }
  await browser.close()
}

console.log(`\nSaved to ${outRoot}`)
process.exit(failures ? 1 : 0)
