// Re-corrida enfocada de la prueba de uso (corrige locators del primer pase y añade chequeos).
// Uso: BASE=http://localhost:3010 node pruebas/prueba-de-uso-reruns.mjs
// Intercepta a nivel CONTEXTO (incluye popups) Formspree y wa.me: ningún wa.me real se abre.
import { chromium } from 'playwright'
import path from 'path'

const BASE = process.env.BASE || 'http://localhost:3010'
const SHOTS = process.env.SHOTS || 'C:/Users/alfre/AppData/Local/Temp/claude/ff96e57665a2f624/4a6a68fb-8a95-4c01-a186-e5df8163d6e2/scratchpad'
const log = (task, vp, ok, msg, extra) => console.log(`[${ok === true ? 'OK ' : ok === false ? 'FAIL' : 'NOTE'}] T${task} ${vp} — ${msg}${extra ? ' ' + JSON.stringify(extra).slice(0, 500) : ''}`)
const err = (e) => String(e.message || e).split('\n')[0].slice(0, 200)
const VPS = {
  desk: { viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false },
  mob: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 },
}
const EXPECT_PRO = 'Hola Rallusigence, quiero el paquete Profesional de $12,000 MXN. ¿Cómo empezamos?'

const browser = await chromium.launch()
async function open(vpKey, opts = {}) {
  const ctx = await browser.newContext({ ...VPS[vpKey], locale: 'es-MX', ...opts })
  const seen = { wa: [], formspree: [] }
  await ctx.route('https://wa.me/**', (r) => { seen.wa.push(r.request().url()); return r.fulfill({ status: 200, contentType: 'text/html', body: '<html><body>simulado</body></html>' }) })
  await ctx.route('https://formspree.io/**', async (r) => { seen.formspree.push({ url: r.request().url(), body: r.request().postData() }); await new Promise((x) => setTimeout(x, 1200)); return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }) })
  const page = await ctx.newPage()
  return { ctx, page, seen }
}
// Hit-test: el elemento o un descendiente es lo que recibe el toque en su centro
const hitInfo = (loc) => loc.evaluate((el) => {
  const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2
  const top = document.elementFromPoint(cx, cy)
  return { ok: !!top && (el === top || el.contains(top)), cover: top ? `${top.tagName.toLowerCase()}.${String(top.className).slice(0, 50)}` : 'nada', inView: cy >= 0 && cy <= innerHeight }
})

// ---------- T1: precio en el primer pantallazo ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page } = await open(vp)
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(900)
  await page.screenshot({ path: path.join(SHOTS, `t1-home-fold-${vp}.png`) })
  const r = await page.evaluate(() => {
    const re = /\$\s?\d[\d,]*/
    const w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT)
    let n; const prices = []
    while ((n = w.nextNode())) if (re.test(n.textContent)) { const r = n.parentElement.getBoundingClientRect(); prices.push({ t: n.textContent.trim().slice(0, 40), y: Math.round(r.top + scrollY) }) }
    const h1 = document.querySelector('h1')?.textContent.trim()
    return { innerH: innerHeight, h1, firstPrice: prices[0] || null }
  })
  log(1, vp, r.firstPrice && r.firstPrice.y < r.innerH, `primer precio en Home: ${JSON.stringify(r.firstPrice)} (alto de pantalla ${r.innerH}); H1="${r.h1}"`)
  await ctx.close()
}

// ---------- T2: Profesional (tarjeta por encabezado) → wa.me con mensaje ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page, seen } = await open(vp)
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const card = page.locator('#paquetes').locator('article, li, div').filter({ has: page.locator('h3', { hasText: /^Profesional$/ }) }).filter({ has: page.locator('a[href*="wa.me"]') })
  const n = await card.count()
  let cta = card.last().locator('a[href*="wa.me"]').first()
  // Si la tarjeta contiene varios niveles, tomar el ancestro más cercano que contenga exactamente un CTA
  const hrefs = await page.locator('#paquetes a[href*="wa.me"]').evaluateAll((as) => as.map((a) => ({ h: decodeURIComponent(a.getAttribute('href')), t: a.textContent.trim().slice(0, 30), rel: a.getAttribute('rel'), target: a.getAttribute('target') })))
  const pro = hrefs.find((x) => x.h.includes('Profesional'))
  log(2, vp, !!pro && pro.h.includes(EXPECT_PRO), `CTA del Profesional en Home (n tarjetas=${n}): ${pro ? (pro.h.includes(EXPECT_PRO) ? 'mensaje correcto' : 'mensaje INCORRECTO') : 'no encontrado'}`, pro)
  const proLoc = page.locator(`#paquetes a[href*="wa.me"][href*="Profesional"]`).first()
  const h = await hitInfo(proLoc).catch((e) => ({ ok: false, cover: err(e) }))
  log(2, vp, h.ok, `hit-test del CTA Profesional: ${h.ok ? 'recibe el toque' : 'tapado por ' + h.cover}`)
  await proLoc.scrollIntoViewIfNeeded(); await page.waitForTimeout(200)
  try { await (vp === 'mob' ? proLoc.tap({ timeout: 4000 }) : proLoc.click({ timeout: 4000 })); await page.waitForTimeout(800) } catch (e) { log(2, vp, false, 'clic/toque no llegó: ' + err(e)) }
  const opened = seen.wa.map((u) => decodeURIComponent(u))
  log(2, vp, opened.length > 0 && opened[0].includes(EXPECT_PRO), `al tocar: ${opened.length ? 'wa.me interceptado con ' + (opened[0].includes(EXPECT_PRO) ? 'mensaje correcto' : 'mensaje distinto') : 'NO se disparó wa.me'}`)
  await ctx.close()
}

// ---------- T3: demo Consultorio: ¿hay forma de abrirla? ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page } = await open(vp)
  await page.goto(BASE + '/portafolio', { waitUntil: 'load' }); await page.waitForTimeout(400)
  await page.locator('[role="group"][aria-label="Filtrar demos por giro"] button', { hasText: 'Salud' }).click()
  await page.waitForTimeout(400)
  const art = page.locator('#demo-consultorio-terapia')
  await art.scrollIntoViewIfNeeded(); await page.waitForTimeout(300)
  const img = art.locator('img').first()
  const hi = await hitInfo(img).catch((e) => ({ ok: false, cover: err(e) }))
  log(3, vp, null, `imagen de la demo: hit-test=${hi.ok}, cubierta por=${hi.cover}`)
  await art.screenshot({ path: path.join(SHOTS, `t3-consultorio-${vp}.png`) })
  const before = page.url()
  await img.click({ timeout: 3000, force: true }).catch(() => {})
  await page.waitForTimeout(500)
  const dlg = await page.locator('[role="dialog"]').count()
  log(3, vp, page.url() !== before || dlg > 0, `clic en imagen (forzado): ${page.url() !== before ? 'navega a ' + page.url() : dlg ? 'abre diálogo' : 'no pasa nada'}`)
  const ints = await art.locator('a, button').evaluateAll((els) => els.map((e) => `${e.tagName.toLowerCase()}:${e.textContent.trim().slice(0, 30)}`))
  log(3, vp, null, `controles dentro de la tarjeta: ${ints.join(' | ')}`)
  const sumRes = await page.evaluate(() => {
    const d = document.querySelectorAll('[id^="demo-"]').length
    return { demosDOM: d }
  })
  log(3, vp, null, 'demos renderizadas en DOM', sumRes)
  const cntVis = await page.locator('article[id^="demo-"]').evaluateAll((as) => as.filter((a) => a.offsetParent).length)
  log(3, vp, null, `tarjetas visibles tras filtrar Salud: ${cntVis}`)
  await ctx.close()
}

// ---------- T4: comparativa, botón de criterios (localizador estable) ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page } = await open(vp)
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const btn = page.locator('button[aria-expanded]').filter({ hasText: /criterios|esencial/ }).first()
  await btn.scrollIntoViewIfNeeded(); await page.waitForTimeout(300)
  const txt0 = (await btn.innerText()).trim()
  const exp0 = await btn.getAttribute('aria-expanded')
  const tbl = page.locator('table').filter({ has: page.locator('thead') }).first()
  const rows = () => tbl.locator('tbody tr').evaluateAll((trs) => trs.filter((t) => t.offsetHeight > 0).length)
  const r0 = await rows()
  const h = await hitInfo(btn).catch((e) => ({ ok: false, cover: err(e) }))
  log(4, vp, h.ok, `botón "${txt0}" aria-expanded=${exp0}, filas visibles=${r0}; hit=${h.ok}${h.ok ? '' : ' cubierto por ' + h.cover}`)
  try { await (vp === 'mob' ? btn.tap({ timeout: 4000 }) : btn.click({ timeout: 4000 })); await page.waitForTimeout(400) } catch (e) { log(4, vp, false, 'no llegó el toque: ' + err(e)) }
  const exp1 = await btn.getAttribute('aria-expanded')
  const r1 = await rows()
  const txt1 = (await btn.innerText()).trim()
  log(4, vp, exp1 === 'true' && r1 > r0, `tras tocar: aria-expanded=${exp1}, filas ${r0}→${r1}, botón "${txt1}"`)
  const sc = await tbl.evaluate((t) => { const w = t.closest('[class*="wrap"], [class*="scroll"], div'); return { wrapOverflowX: getComputedStyle(w).overflowX, wrapW: w.clientWidth, tblW: t.scrollWidth } })
  log(4, vp, null, 'tabla vs contenedor', sc)
  if (vp === 'mob') {
    await tbl.scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(SHOTS, 't4-comparativa-mob.png') })
  }
  await ctx.close()
}

// ---------- T5: auditoría — estado "enviando" (clic bien ordenado) ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page, seen } = await open(vp)
  await page.goto(BASE + '/auditoria-gratis', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const form = page.locator('form').first()
  await form.locator('input[name="name"]').fill('Ana Prueba QA')
  await form.locator('input[name="business"]').fill('Consultorio de pruebas')
  await form.locator('input[name="whatsapp"]').fill('55 1234 5678')
  const submit = form.locator('button[type="submit"]')
  await submit.scrollIntoViewIfNeeded()
  const u0 = page.url()
  const clickP = vp === 'mob' ? submit.tap() : submit.click()
  await page.waitForTimeout(150)
  const busy = { label: (await submit.innerText().catch(() => '?')).trim(), disabled: await submit.isDisabled().catch(() => null) }
  await clickP
  await page.waitForURL(/\/gracias/, { timeout: 6000 }).catch(() => {})
  log(5, vp, /enviando/i.test(busy.label) || busy.disabled === true, `estado durante el envío: "${busy.label}" disabled=${busy.disabled}`)
  log(5, vp, page.url().includes('/gracias'), `tras envío válido → ${page.url()} (formspree=${seen.formspree.length})`)
  if (page.url().includes('/gracias')) {
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(SHOTS, `t5-gracias-${vp}.png`) })
  }
  await ctx.close()
}

// ---------- T6 (móvil): ¿el botón fijo tapa controles? ----------
{
  const { ctx, page } = await open('mob')
  await page.goto(BASE + '/paquetes', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const res = await page.evaluate(() => {
    const sticky = document.querySelector('.btn-sticky')
    if (!sticky) return { none: true }
    const sr = sticky.getBoundingClientRect()
    const hidden = []
    document.querySelectorAll('main a, main button, main input, main textarea, main select, main summary').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.height === 0 || r.bottom < 0 || r.top > innerHeight) return
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const top = document.elementFromPoint(cx, cy)
      if (top && (sticky === top || sticky.contains(top))) hidden.push(`${el.tagName.toLowerCase()}:${(el.textContent || el.getAttribute('aria-label') || el.name || '').trim().slice(0, 25)}`)
    })
    return { sticky: [Math.round(sr.top), Math.round(sr.bottom)], visible: sticky.classList.contains('btn-sticky--visible') }
  })
  // Recorre la página y, en cada pantallazo, cuenta cuántos controles quedan bajo el botón fijo
  const shadows = []
  const H = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < H; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(120)
    const cov = await page.evaluate(() => {
      const sticky = document.querySelector('.btn-sticky'); if (!sticky) return []
      const out = []
      document.querySelectorAll('main a, main button, main input, main textarea, main summary').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.height === 0 || r.bottom < 0 || r.top > innerHeight) return
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
        if (top && (sticky === top || sticky.contains(top))) out.push((el.textContent || el.getAttribute('aria-label') || el.name || el.tagName).trim().slice(0, 25))
      })
      return out
    })
    if (cov.length) shadows.push({ y, cov: cov.slice(0, 3) })
  }
  log(6, 'mob', shadows.length === 0, `/paquetes en 390: controles tapados por el botón fijo en ${shadows.length} pantallazos ${JSON.stringify(shadows.slice(0, 4))}`, res)
  await ctx.close()
}

// ---------- T6 (móvil): menú → Servicios → SEO → volver ya visto; aquí: link Contacto visible ----------
{
  const { ctx, page } = await open('mob')
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const cl = await page.locator('a[href="/#contacto"], a[href="#contacto"]').evaluateAll((as) => as.map((a) => {
    const r = a.getBoundingClientRect(); return { t: a.textContent.trim().slice(0, 25), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), inHeader: !!a.closest('header') }
  }))
  log(6, 'mob', cl.length > 0, `enlaces a #contacto en Home (390):`, cl)
  await ctx.close()
}

// ---------- T8: foco en controles plegables (botones visibles) y details en /paquetes ----------
{
  const { ctx, page } = await open('desk')
  await page.goto(BASE + '/paquetes', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const sum = page.locator('details summary').first()
  await sum.focus()
  const o1 = await sum.evaluate((s) => s.parentElement.open)
  await page.keyboard.press('Enter'); await page.waitForTimeout(150)
  const o2 = await sum.evaluate((s) => s.parentElement.open)
  await page.keyboard.press('Space'); await page.waitForTimeout(150)
  const o3 = await sum.evaluate((s) => s.parentElement.open)
  log(8, 'desk', o1 !== o2 && o2 !== o3, `details en /paquetes por teclado: ${o1} → Enter ${o2} → Espacio ${o3} (summary: "${(await sum.innerText()).trim().slice(0, 30)}")`)
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(400)
  const vis = page.locator('button[aria-expanded]').filter({ visible: true })
  const nv = await vis.count()
  if (nv) {
    const b = vis.first()
    await b.focus()
    const e1 = await b.getAttribute('aria-expanded')
    await page.keyboard.press('Enter'); await page.waitForTimeout(250)
    const e2 = await b.getAttribute('aria-expanded')
    log(8, 'desk', e1 !== e2, `aria-expanded visible por teclado: ${e1} → ${e2} ("${(await b.innerText()).trim().slice(0, 40)}")`)
  } else log(8, 'desk', null, 'no hay botones aria-expanded visibles en Home (desktop)')
  // Foco visible en el primer enlace de la navegación
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab')
  const ind = await page.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); return { t: (a.textContent || '').trim().slice(0, 30), outline: cs.outlineStyle + ' ' + cs.outlineWidth, shadow: cs.boxShadow.slice(0, 40) } })
  log(8, 'desk', ind.outline !== 'none 0px' || ind.shadow !== 'none', `foco tras 3 Tab: ${JSON.stringify(ind)}`)
  await ctx.close()
}

// ---------- T10 extra: sin JS, /servicios ----------
{
  const { ctx, page } = await open('desk', { javaScriptEnabled: false })
  await page.goto(BASE + '/servicios', { waitUntil: 'load' }); await page.waitForTimeout(200)
  const t = await page.evaluate(() => ({ h1: document.querySelector('h1')?.textContent.trim().slice(0, 50), chars: document.body.innerText.length, links: document.querySelectorAll('main a').length }))
  log(10, 'desk', t.chars > 500, `sin JS /servicios`, t)
  await ctx.close()
}

await browser.close()
console.log('DONE')
