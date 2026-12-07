// shot.mjs — captura rápida de una ruta (o de un selector) en desktop y móvil, con las animaciones de
// entrada asentadas. Uso: node pruebas/shot.mjs <ruta> [selector] [--base=http://localhost:3011] [--full] [--tablet]
// Salida: pruebas/shots/<slug>[-sel]-{desktop,mobile}.png
import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const args = process.argv.slice(2)
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true] }))
const pos = args.filter(a => !a.startsWith('--'))
const route = pos[0] || '/'
const selector = pos[1]
const base = flags.base || 'http://localhost:3011'
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'shots')
fs.mkdirSync(outDir, { recursive: true })
const slug = (route.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'home') + (selector ? '-' + selector.replace(/[^a-z0-9]+/gi, '') : '')

const browser = await chromium.launch()
const VISTAS = [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]
if (flags.tablet) VISTAS.push(['tablet', { width: 820, height: 1180 }, true])
for (const [name, vp, mobile] of VISTAS) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)) })
  page.on('pageerror', e => errors.push('pageerror: ' + e.message.slice(0, 160)))
  // el intro del home se muestra una vez al día: marcarlo como visto
  await page.addInitScript(() => { try { localStorage.setItem('rs_intro_shown', new Date().toDateString()) } catch {} })
  await page.goto(base + route, { waitUntil: 'load', timeout: 60000 })
  // recorrer la página para disparar los reveal y la carga diferida
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight
    for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 70)) }
    window.scrollTo(0, 0)
  })
  await page.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important;transition:none!important}' })
  await page.waitForTimeout(900)
  const file = path.join(outDir, `${slug}-${name}.png`)
  if (selector) {
    const el = page.locator(selector).first()
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    await el.screenshot({ path: file })
  } else {
    await page.screenshot({ path: file, fullPage: !!flags.full })
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(`${name}: ${file}${overflow > 1 ? `  ⚠ desborde horizontal ${overflow}px` : ''}${errors.length ? '  ⚠ ' + errors.slice(0, 3).join(' | ') : ''}`)
  await ctx.close()
}
await browser.close()
