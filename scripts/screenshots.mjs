import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const out = path.resolve('public', 'before')
await mkdir(out, { recursive: true })

const targets = [
  { name: 'home-en', url: 'https://lezamateam.com/en', full: true },
  { name: 'home-es', url: 'https://lezamateam.com/es' },
  { name: 'websites-en', url: 'https://lezamateam.com/en/websites' },
  { name: 'work-en', url: 'https://lezamateam.com/en/work' },
]

const viewports = [
  { tag: '1440', width: 1440, height: 900 },
  { tag: '390', width: 390, height: 844 },
]

let browser
try {
  browser = await chromium.launch({ channel: 'chrome' })
  console.log('Using installed Chrome.')
} catch {
  browser = await chromium.launch()
  console.log('Using bundled Chromium.')
}

for (const target of targets) {
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    try {
      await page.goto(target.url, { waitUntil: 'load', timeout: 60000 })
      await page.waitForTimeout(1400)
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(300)

      const file = path.join(out, `${target.name}-${vp.tag}.jpg`)
      await page.screenshot({ path: file, type: 'jpeg', quality: 82 })
      console.log(`saved ${path.basename(file)}`)
    } catch (error) {
      console.error(`FAILED ${target.url} @ ${vp.tag}: ${error.message}`)
    } finally {
      await context.close()
    }
  }

  if (!target.full) continue

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  try {
    await page.goto(target.url, { waitUntil: 'load', timeout: 60000 })
    await page.evaluate(async () => {
      const step = window.innerHeight
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 120))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(700)

    const file = path.join(out, `${target.name}-full.jpg`)
    await page.screenshot({ path: file, type: 'jpeg', quality: 70, fullPage: true })
    console.log(`saved ${path.basename(file)}`)
  } catch (error) {
    console.error(`FAILED full page ${target.url}: ${error.message}`)
  } finally {
    await context.close()
  }
}

await browser.close()
console.log('done')
