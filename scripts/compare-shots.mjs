// Resting-state section screenshots for before/after design comparison.
// Reduced motion → every animation sits at its final state; videos show posters.
// Usage: node scripts/compare-shots.mjs <label>   (e.g. before / after)
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
const label = process.argv[2] ?? 'before'
const b = await chromium.launch()
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const dir = `artifacts/screenshots/compare/${label}/${w}`
  mkdirSync(dir, { recursive: true })
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
  await p.goto('http://localhost:3100/', { waitUntil: 'load' })
  await p.waitForTimeout(2500)
  // pause any playing clip at frame 0 so video panels are deterministic
  await p.evaluate(() => document.querySelectorAll('video').forEach((v) => { v.pause(); try { v.currentTime = 0 } catch {} }))
  // hide always-on floating chrome so it never lands inside a section shot
  await p.addStyleTag({ content: '[data-floating],.fixed{visibility:hidden!important}' })
  const blocks = await p.evaluate(() =>
    [...document.querySelectorAll('main > section, main > div, footer')].map((el, i) => {
      el.setAttribute('data-shot', String(i))
      return (el.id || el.getAttribute('aria-labelledby') || el.tagName.toLowerCase()) + ''
    })
  )
  for (let i = 0; i < blocks.length; i++) {
    const loc = p.locator(`[data-shot="${i}"]`)
    if (!(await loc.count())) continue
    await loc.scrollIntoViewIfNeeded()
    await p.waitForTimeout(250)
    await loc.screenshot({ path: `${dir}/${String(i).padStart(2, '0')}-${blocks[i]}.png` })
  }
  console.log(`${label} ${w}: ${blocks.length} blocks → ${blocks.join(', ')}`)
  await p.close()
}
await b.close()
