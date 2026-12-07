// parallax-check.mjs — comprueba las escenas por capas del rediseño "taller del kiwi".
// 1) Con scroll: las capas .rs-layer cambian de posición relativa a su escena (escritorio y móvil).
// 2) Con ratón (solo escritorio): mover el puntero sobre la escena desplaza las capas.
// 3) Con prefers-reduced-motion: ninguna capa se mueve y nada queda oculto.
// 4) El LCP del home no es una capa animada.
// Uso: BASE_URL=http://localhost:3007 node pruebas/parallax-check.mjs
import { chromium } from 'playwright'

const BASE = process.env.BASE_URL || 'http://localhost:3007'
const RUTAS = ['/', '/servicios/diseno-web', '/servicios/seo', '/portafolio', '/nosotros', '/como-funciona', '/paquetes', '/auditoria-gratis']
const res = []
const ok = (cond, ruta, vp, prueba, detalle = '') => res.push({ ok: !!cond, ruta, vp, prueba, detalle })

const browser = await chromium.launch()

const offsets = (page) => page.evaluate(() => [...document.querySelectorAll('.rs-scene')].slice(0, 1).flatMap(sc => {
  const s = sc.getBoundingClientRect()
  // las capas ocultas en este ancho (display:none) no cuentan
  return [...sc.querySelectorAll('.rs-layer')].filter(l => l.getBoundingClientRect().width > 0).map(l => { const b = l.getBoundingClientRect(); return [Math.round((b.left - s.left) * 10) / 10, Math.round((b.top - s.top) * 10) / 10] })
}))

for (const [vp, size, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['movil', { width: 390, height: 844 }, true]]) {
  for (const ruta of RUTAS) {
    // --- movimiento normal ---
    const ctx = await browser.newContext({ viewport: size, isMobile: mobile, hasTouch: mobile })
    await ctx.addInitScript(() => { try { localStorage.setItem('rs_intro_shown', new Date().toDateString()) } catch {} })
    const page = await ctx.newPage()
    await page.goto(BASE + ruta, { waitUntil: 'load' })
    const n = await page.locator('.rs-scene .rs-layer').count()
    ok(n > 0, ruta, vp, 'tiene escena con capas', `${n} capas`)
    if (n > 0) {
      const soporta = await page.evaluate(() => CSS.supports('animation-timeline: view()'))
      const sc = page.locator('.rs-scene').first()
      await sc.scrollIntoViewIfNeeded(); await page.waitForTimeout(300)
      const a = await offsets(page)
      await page.mouse.wheel(0, 260); await page.waitForTimeout(350)
      const b = await offsets(page)
      const movidas = a.filter((p, i) => b[i] && Math.abs(p[1] - b[i][1]) > 0.4).length
      ok(!soporta || movidas > 0, ruta, vp, 'las capas se desplazan con el scroll', `${movidas}/${a.length} capas${soporta ? '' : ' (sin soporte de animation-timeline)'}`)
      if (!mobile) {
        await page.evaluate(() => window.scrollTo(0, 0)); await sc.scrollIntoViewIfNeeded(); await page.waitForTimeout(200)
        const box = await sc.boundingBox()
        await page.mouse.move(box.x + box.width * 0.5, box.y + Math.min(box.height, 600) * 0.5); await page.waitForTimeout(900)
        const c = await offsets(page)
        await page.mouse.move(box.x + box.width * 0.92, box.y + Math.min(box.height, 600) * 0.2); await page.waitForTimeout(1100)
        const d = await offsets(page)
        const conRaton = c.filter((p, i) => d[i] && Math.abs(p[0] - d[i][0]) > 0.4).length
        ok(conRaton > 0, ruta, vp, 'las capas responden al ratón', `${conRaton}/${c.length} capas`)
      }
    }
    if (ruta === '/' ) {
      const lcpEnCapa = await page.evaluate(() => { const img = document.querySelector('img[fetchpriority="high"]'); return img ? !!img.closest('.rs-layer') : null })
      ok(lcpEnCapa === false, ruta, vp, 'la imagen LCP no está dentro de una capa animada', String(lcpEnCapa))
    }
    await ctx.close()

    // --- movimiento reducido ---
    const ctx2 = await browser.newContext({ viewport: size, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' })
    await ctx2.addInitScript(() => { try { localStorage.setItem('rs_intro_shown', new Date().toDateString()) } catch {} })
    const p2 = await ctx2.newPage()
    await p2.goto(BASE + ruta, { waitUntil: 'load' })
    if (await p2.locator('.rs-scene .rs-layer').count()) {
      const sc2 = p2.locator('.rs-scene').first()
      await sc2.scrollIntoViewIfNeeded(); await p2.waitForTimeout(250)
      const a = await offsets(p2)
      await p2.mouse.wheel(0, 260); await p2.waitForTimeout(300)
      const b = await offsets(p2)
      const movidas = a.filter((p, i) => b[i] && (Math.abs(p[1] - b[i][1]) > 0.4 || Math.abs(p[0] - b[i][0]) > 0.4)).length
      ok(movidas === 0, ruta, vp, 'con movimiento reducido las capas quedan quietas', `${movidas} se movieron`)
    }
    // nada de contenido invisible con movimiento reducido
    await p2.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) } })
    const ocultos = await p2.evaluate(() => [...document.querySelectorAll('main h1, main h2, main h3, main p, main li, main a')].filter(e => { const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(e); if (cs.visibility === 'hidden') return false; let o = 1, n = e; while (n && n !== document.body) { o *= parseFloat(getComputedStyle(n).opacity); n = n.parentElement } return o < 0.05 }).length)
    ok(ocultos === 0, ruta, vp, 'con movimiento reducido no queda texto invisible', `${ocultos} elementos`)
    await ctx2.close()
  }
}
await browser.close()

const fallos = res.filter(r => !r.ok)
console.log(`\n=== PARALLAX Y MOVIMIENTO REDUCIDO: ${res.length} verificaciones, ${fallos.length} fallos ===`)
for (const r of res) if (!r.ok) console.log(`❌ ${r.ruta} @ ${r.vp} — ${r.prueba} (${r.detalle})`)
const porPrueba = {}
for (const r of res) { porPrueba[r.prueba] ??= [0, 0]; porPrueba[r.prueba][r.ok ? 0 : 1]++ }
for (const [k, [a, b]] of Object.entries(porPrueba)) console.log(`${b ? '⚠' : '✅'} ${k}: ${a} ok${b ? `, ${b} fallos` : ''}`)
process.exit(fallos.length ? 1 : 0)
