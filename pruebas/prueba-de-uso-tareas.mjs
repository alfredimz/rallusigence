// Recorrido por tareas reales (prueba de uso) — 10 tareas del brief, 1440 (mouse) y 390 (touch).
// Uso: BASE=http://localhost:3010 node pruebas/prueba-de-uso-tareas.mjs
// Salida: JSON + log en stdout. No envía formularios (Formspree interceptado), no abre WhatsApp real.
import { chromium } from 'playwright'

const BASE = process.env.BASE || 'http://localhost:3010'
const results = []
const log = (task, vp, ok, msg, extra) => {
  const row = { task, vp, ok, msg, ...(extra ? { extra } : {}) }
  results.push(row)
  console.log(`[${ok === true ? 'OK ' : ok === false ? 'FAIL' : 'NOTE'}] T${task} ${vp} — ${msg}${extra ? ' ' + JSON.stringify(extra).slice(0, 400) : ''}`)
}
const err = (e) => String(e.message || e).split('\n')[0].slice(0, 220)

const VPS = {
  desk: { viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false },
  mob: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 },
}

// Hit-test: ¿el elemento está en el punto donde lo tocaría un dedo/mouse, o lo tapa otro (sticky, header, kiwi)?
async function hit(loc) {
  return loc.evaluate((el) => {
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    const top = document.elementFromPoint(cx, cy)
    const ok = !!top && (el === top || el.contains(top))
    return { ok, inView: cy >= 0 && cy <= innerHeight, cover: ok ? null : (top ? `${top.tagName.toLowerCase()}.${String(top.className).slice(0, 60)}` : 'nada') }
  })
}

async function clickChecked(page, loc, vp, task, label) {
  await loc.scrollIntoViewIfNeeded().catch(() => {})
  await page.waitForTimeout(250)
  const h = await hit(loc).catch((e) => ({ ok: false, cover: err(e) }))
  if (!h.ok) log(task, vp, false, `${label}: tapado por "${h.cover}"`, h)
  try {
    if (vp === 'mob') await loc.tap({ timeout: 4000 })
    else await loc.click({ timeout: 4000 })
    return true
  } catch (e) {
    log(task, vp, false, `${label}: el toque/clic no llegó al control — ${err(e)}`)
    return false
  }
}

async function newPage(browser, vpKey, opts = {}) {
  const ctx = await browser.newContext({ ...VPS[vpKey], locale: 'es-MX', ...opts })
  const page = await ctx.newPage()
  const consoleErrs = []
  page.on('console', (m) => { if (m.type() === 'error') consoleErrs.push(m.text().slice(0, 140)) })
  page.on('pageerror', (e) => consoleErrs.push('pageerror: ' + err(e)))
  page._consoleErrs = consoleErrs
  return { ctx, page }
}

// Intercepta Formspree y wa.me: nunca salen de la máquina.
async function guardExternal(page, seen) {
  await page.route('https://formspree.io/**', async (route) => {
    const req = route.request()
    seen.formspree.push({ url: req.url(), body: req.postData() })
    await new Promise((r) => setTimeout(r, 700))
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  })
  await page.route('https://wa.me/**', async (route) => {
    seen.wa.push(route.request().url())
    await route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body>wa.me simulado</body></html>' })
  })
}

const browser = await chromium.launch()

// ---------- T1: precio y tiempo sin scroll ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page } = await newPage(browser, vp)
  try {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(800)
    const info = await page.evaluate(() => {
      const re = /\$\s?[\d,.]+|\d+\s+d[ií]as\s+h[aá]biles|\d+\s+d[ií]as/i
      const out = []
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      let n
      while ((n = w.nextNode())) {
        if (re.test(n.textContent)) {
          const el = n.parentElement
          const r = el.getBoundingClientRect()
          out.push({ t: n.textContent.trim().slice(0, 50), y: Math.round(r.top + scrollY), vis: r.height > 0 })
        }
      }
      return { innerH: innerHeight, items: out.slice(0, 10) }
    })
    const above = info.items.filter((i) => i.vis && i.y < info.innerH)
    log(1, vp, above.length > 0, above.length ? `precio/días visibles sin scroll: ${above.map((a) => a.t).join(' | ')}` : 'precio/días NO visibles en el primer pantallazo', info.items.slice(0, 6))
    const pricesAnywhere = info.items.length
    log(1, vp, pricesAnywhere > 0 ? true : false, `menciones de precio/días en Home (total): ${pricesAnywhere}`)
    // Paquetes en Home: ¿se entiende la escalera de precios sin scroll?
    const pk = page.locator('#paquetes')
    await pk.scrollIntoViewIfNeeded().catch(() => {})
    const pkText = await pk.innerText().catch(() => '')
    log(1, vp, null, `sección #paquetes (texto, 300 chars): ${pkText.replace(/\s+/g, ' ').slice(0, 300)}`)
  } catch (e) { log(1, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T2: Paquete Profesional → WhatsApp con mensaje correcto ----------
const EXPECT_PRO = 'Hola Rallusigence, quiero el paquete Profesional de $12,000 MXN. ¿Cómo empezamos?'
for (const vp of ['desk', 'mob']) {
  const seen = { wa: [], formspree: [] }
  const { ctx, page } = await newPage(browser, vp)
  await guardExternal(page, seen)
  try {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(500)
    // Tarjeta Profesional dentro de #paquetes
    const card = page.locator('#paquetes').locator('article, li, div').filter({ hasText: 'Profesional' }).filter({ has: page.locator('a[href*="wa.me"]') }).last()
    const cnt = await card.count()
    if (!cnt) {
      log(2, vp, false, 'no encontré la tarjeta Profesional con CTA de WhatsApp en #paquetes')
    } else {
      const cta = card.locator('a[href*="wa.me"]').first()
      const href = await cta.getAttribute('href')
      const dec = decodeURIComponent(href || '')
      log(2, vp, dec.includes(EXPECT_PRO) ? true : false, `href Home: ${dec.includes(EXPECT_PRO) ? 'mensaje correcto' : 'mensaje distinto'}`, { href: dec.slice(0, 200), target: await cta.getAttribute('target'), rel: await cta.getAttribute('rel') })
      const ok = await clickChecked(page, cta, vp, 2, 'CTA Profesional (Home)')
      if (ok) {
        await page.waitForTimeout(800)
        log(2, vp, seen.wa.length > 0, `tras tocar: ${seen.wa.length ? 'se intentó abrir ' + decodeURIComponent(seen.wa[0]).slice(0, 160) : 'NO se abrió WhatsApp'}`)
      }
    }
    // Página /paquetes: CTA del Profesional
    await page.goto(BASE + '/paquetes', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const cta2 = page.locator('a[href*="wa.me"]').filter({ hasText: /profesional|elegir|quiero|empezar|contratar/i })
    const all = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => ({ t: a.textContent.trim().slice(0, 40), h: decodeURIComponent(a.getAttribute('href')).slice(0, 170) })))
    log(2, vp, null, `/paquetes: CTAs de WhatsApp (${all.length}):`, all.slice(0, 4))
    void cta2
  } catch (e) { log(2, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T3: Portafolio → filtrar consultorio → abrir la demo ----------
for (const vp of ['desk', 'mob']) {
  const seen = { wa: [], formspree: [] }
  const { ctx, page } = await newPage(browser, vp)
  await guardExternal(page, seen)
  try {
    await page.goto(BASE + '/portafolio', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const chips = page.locator('[role="group"][aria-label="Filtrar demos por giro"] button')
    const labels = await chips.allInnerTexts()
    log(3, vp, labels.length > 0, `chips de filtro: ${labels.map((l) => l.replace(/\s+/g, ' ').trim()).join(' | ')}`)
    const salud = chips.filter({ hasText: /salud/i }).first()
    if (await salud.count()) {
      await clickChecked(page, salud, vp, 3, 'chip Salud')
      await page.waitForTimeout(400)
      const pressed = await salud.getAttribute('aria-pressed')
      const status = await page.locator('[role="status"]').first().innerText().catch(() => '')
      log(3, vp, pressed === 'true', `chip Salud aria-pressed=${pressed}; estado: "${status}"`)
    } else log(3, vp, false, 'no hay chip "Salud"')
    const consult = page.locator('#demo-consultorio-terapia')
    const visible = await consult.isVisible().catch(() => false)
    log(3, vp, visible, `tarjeta Consultorio visible tras filtrar: ${visible}`)
    if (visible) {
      // ¿Hay forma de ABRIR la demo? Probar imagen, nombre y chip de paquete.
      const before = page.url()
      const targets = [
        ['imagen', consult.locator('img').first()],
        ['nombre', consult.locator('h3').first()],
      ]
      for (const [name, loc] of targets) {
        await loc.scrollIntoViewIfNeeded().catch(() => {})
        const click = vp === 'mob' ? loc.tap : loc.click
        try { await click.call(loc, { timeout: 2500 }) } catch (e) { log(3, vp, null, `${name}: no clicable — ${err(e)}`) ; continue }
        await page.waitForTimeout(500)
        const changed = page.url() !== before
        const dialog = await page.locator('[role="dialog"]').count()
        log(3, vp, changed || dialog > 0 ? true : false, `tocar ${name} de la demo → ${changed ? 'navegó a ' + page.url() : dialog ? 'abrió diálogo' : 'NADA pasa (no hay vista completa de la demo)'}`)
        if (changed) break
      }
      const links = await consult.locator('a').evaluateAll((as) => as.map((a) => ({ t: a.textContent.trim().slice(0, 50), h: a.getAttribute('href') })))
      const ctaTxt = await consult.locator('a[href*="wa.me"]').first().getAttribute('href').catch(() => null)
      log(3, vp, null, `enlaces dentro de la tarjeta: ${JSON.stringify(links)}; CTA WhatsApp: ${ctaTxt ? decodeURIComponent(ctaTxt).slice(0, 150) : 'ninguno'}`)
    }
  } catch (e) { log(3, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T4: comparativa vs Wix → criterios plegados ----------
for (const vp of ['desk', 'mob']) {
  const { ctx, page } = await newPage(browser, vp)
  try {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const navLinks = await page.locator('a[href*="comparativa"], a[href*="comparar"]').count()
    log(4, vp, null, `enlaces directos a la comparativa en la navegación: ${navLinks}`)
    const btn = page.getByRole('button', { name: /Ver los otros \d+ criterios/ })
    const bc = await btn.count()
    if (!bc) { log(4, vp, false, 'no hay botón "Ver los otros N criterios"'); await ctx.close(); continue }
    await btn.scrollIntoViewIfNeeded()
    const table = page.locator('section', { has: btn }).locator('table').first()
    const rowsBefore = await table.locator('tbody tr').evaluateAll((trs) => trs.filter((t) => t.offsetHeight > 0).length)
    const wixHeader = await table.locator('thead th, thead td').allInnerTexts()
    log(4, vp, wixHeader.some((t) => /wix/i.test(t)), `cabeceras: ${wixHeader.map((t) => t.trim()).join(' | ')}`)
    const ok = await clickChecked(page, btn, vp, 4, 'botón criterios')
    await page.waitForTimeout(400)
    if (ok) {
      const exp = await btn.getAttribute('aria-expanded')
      const rowsAfter = await table.locator('tbody tr').evaluateAll((trs) => trs.filter((t) => t.offsetHeight > 0).length)
      const label = await btn.innerText()
      log(4, vp, exp === 'true' && rowsAfter > rowsBefore, `tras tocar: aria-expanded=${exp}, filas visibles ${rowsBefore}→${rowsAfter}, texto del botón "${label.trim()}"`)
    }
    // ¿La tabla es legible en móvil? (scroll horizontal y si tiene flechas/indicador)
    const wrapOv = await table.evaluate((t) => {
      const w = t.parentElement
      return { wrapScroll: w.scrollWidth, wrapClient: w.clientWidth, tableW: t.scrollWidth, overflowX: getComputedStyle(w).overflowX }
    })
    log(4, vp, null, 'ancho tabla vs contenedor', wrapOv)
  } catch (e) { log(4, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T5: auditoría gratis — validaciones y envío (Formspree interceptado) ----------
const ERR_TXT = { name: /al menos 2 caracteres/i, business: /Describe tu tipo/i, whatsapp: /10 d[ií]gitos/i }
for (const vp of ['desk', 'mob']) {
  const seen = { wa: [], formspree: [] }
  const { ctx, page } = await newPage(browser, vp)
  await guardExternal(page, seen)
  try {
    await page.goto(BASE + '/auditoria-gratis', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const form = page.locator('form').first()
    const submit = form.locator('button[type="submit"]')
    await submit.scrollIntoViewIfNeeded()
    // a) vacío
    const u0 = page.url()
    await clickChecked(page, submit, vp, 5, 'enviar vacío')
    await page.waitForTimeout(400)
    const emptyMsgs = await form.locator('body').evaluate(() => 0).catch(() => 0)
    void emptyMsgs
    const shownEmpty = {}
    for (const [k, re] of Object.entries(ERR_TXT)) shownEmpty[k] = await page.getByText(re).count()
    const navEmpty = page.url() !== u0
    log(5, vp, !navEmpty && Object.values(shownEmpty).every((c) => c > 0), `vacío: navegó=${navEmpty}, errores visibles=${JSON.stringify(shownEmpty)}`)
    // b) datos malos
    await form.locator('input[name="name"]').fill('A')
    await form.locator('input[name="business"]').fill('x')
    await form.locator('input[name="whatsapp"]').fill('123')
    await clickChecked(page, submit, vp, 5, 'enviar datos malos')
    await page.waitForTimeout(300)
    const shownBad = {}
    for (const [k, re] of Object.entries(ERR_TXT)) shownBad[k] = await page.getByText(re).count()
    log(5, vp, Object.values(shownBad).every((c) => c > 0) && page.url() === u0, `datos malos: errores=${JSON.stringify(shownBad)}, URL igual=${page.url() === u0}`)
    // c) 9 dígitos de WhatsApp: ¿mensaje claro? (solo se revisa el texto)
    // d) datos válidos — corregir y enviar
    await form.locator('input[name="name"]').fill('Ana Prueba QA')
    await form.locator('input[name="business"]').fill('Consultorio de pruebas')
    await form.locator('input[name="whatsapp"]').fill('55 1234 5678')
    await submit.scrollIntoViewIfNeeded()
    const pending = clickChecked(page, submit, vp, 5, 'enviar válido')
    await page.waitForTimeout(250)
    const busyLabel = await submit.innerText().catch(() => '?')
    const busyDisabled = await submit.isDisabled().catch(() => null)
    await pending
    log(5, vp, /enviando/i.test(busyLabel) || busyDisabled === true, `estado mientras envía: texto="${busyLabel.trim()}", disabled=${busyDisabled}`)
    await page.waitForURL(/\/gracias/, { timeout: 6000 }).catch(() => {})
    log(5, vp, page.url().includes('/gracias'), `tras envío válido: URL=${page.url()}`, { formspree: seen.formspree.length, body: seen.formspree[0]?.body?.slice(0, 200) })
    if (page.url().includes('/gracias')) {
      const txt = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ')
      const hasNext = /whatsapp|volver|inicio|paquetes|servicios/i.test(txt)
      const links = await page.locator('main a').evaluateAll((as) => as.map((a) => `${a.textContent.trim().slice(0, 30)}→${a.getAttribute('href')}`))
      log(5, vp, hasNext, `gracias: siguiente paso ${hasNext ? 'presente' : 'AUSENTE'}; enlaces: ${links.join(' | ')}`)
    }
  } catch (e) { log(5, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T6 (móvil): menú → Servicios → SEO → volver → Contacto ----------
{
  const vp = 'mob'
  const { ctx, page } = await newPage(browser, vp)
  try {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(500)
    const burger = page.getByRole('button', { name: /Abrir menú/ })
    await clickChecked(page, burger, vp, 6, 'abrir menú')
    await page.waitForTimeout(400)
    const menu = page.locator('nav[aria-label="Navegación móvil"]')
    log(6, vp, await menu.isVisible(), 'menú móvil visible tras tocar hamburguesa')
    const menuItems = await menu.locator('a').evaluateAll((as) => as.map((a) => a.textContent.trim()))
    log(6, vp, null, `ítems del menú móvil: ${menuItems.join(' | ')}`)
    const hasContacto = menuItems.some((t) => /contacto/i.test(t))
    log(6, vp, hasContacto, hasContacto ? 'el menú tiene "Contacto"' : 'el menú NO tiene "Contacto" (solo Inicio/Servicios/...)')
    await clickChecked(page, menu.locator('a[href="/servicios"]'), vp, 6, 'menú → Servicios')
    await page.waitForURL(/\/servicios$/, { timeout: 5000 }).catch(() => {})
    log(6, vp, page.url().endsWith('/servicios'), `tras Servicios: ${page.url()}`)
    await page.waitForTimeout(300)
    const seo = page.locator('a[href="/servicios/seo"]').filter({ visible: true }).first()
    await clickChecked(page, seo, vp, 6, 'Servicios → SEO')
    await page.waitForURL(/\/servicios\/seo/, { timeout: 5000 }).catch(() => {})
    log(6, vp, page.url().includes('/servicios/seo'), `tras SEO: ${page.url()}`)
    await page.goBack()
    await page.waitForTimeout(400)
    log(6, vp, page.url().endsWith('/servicios'), `volver (atrás del navegador): ${page.url()}`)
    // ¿Hay un botón de volver visible dentro de la página? (no solo el atrás del sistema)
    // Ir a contacto: intentar #contacto en el inicio
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const contactoLinks = await page.locator('a[href="/#contacto"], a[href="#contacto"]').evaluateAll((as) => as.map((a) => `${a.textContent.trim().slice(0, 30)}(${a.offsetParent ? 'vis' : 'oculto'})`))
    log(6, vp, null, `enlaces a #contacto: ${contactoLinks.join(' | ') || 'ninguno'}`)
    const contactoTarget = page.locator('#contacto')
    const ct = await contactoTarget.count()
    log(6, vp, ct > 0, `sección #contacto existe en Home: ${ct > 0}`)
    if (ct > 0) {
      await contactoTarget.scrollIntoViewIfNeeded()
      await page.waitForTimeout(400)
      const inputs = await page.locator('#contacto input').count()
      log(6, vp, inputs > 0, `campos en #contacto: ${inputs}`)
    }
    // Toques en el menú de la cabecera: ¿alguno tapado?
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(200)
    const burger2 = page.getByRole('button', { name: /Abrir menú/ })
    await page.evaluate(() => window.scrollTo(0, 1200))
    await page.waitForTimeout(400)
    const stickyBox = await page.locator('.btn-sticky').first().boundingBox().catch(() => null)
    log(6, vp, null, `botón fijo "Ver paquetes" (.btn-sticky) en viewport 390 tras scroll: ${stickyBox ? JSON.stringify({ y: Math.round(stickyBox.y), h: Math.round(stickyBox.height), w: Math.round(stickyBox.width) }) : 'no visible'}`)
    void burger2
  } catch (e) { log(6, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T7 (móvil): artículo del blog y volver al inicio ----------
{
  const vp = 'mob'
  const { ctx, page } = await newPage(browser, vp)
  try {
    await page.goto(BASE + '/blog/como-conseguir-clientes-internet', { waitUntil: 'load' })
    await page.waitForTimeout(400)
    const bodyFs = await page.evaluate(() => {
      const ps = [...document.querySelectorAll('article p, main p')].filter((p) => p.innerText.trim().length > 60)
      const sizes = ps.map((p) => parseFloat(getComputedStyle(p).fontSize))
      const lh = ps.map((p) => parseFloat(getComputedStyle(p).lineHeight))
      return { n: ps.length, minFs: Math.min(...sizes), minLh: Math.min(...lh), width: Math.round(document.querySelector('article, main').getBoundingClientRect().width), overflow: document.documentElement.scrollWidth - innerWidth }
    })
    log(7, vp, bodyFs.minFs >= 16 && bodyFs.overflow <= 0, `lectura: párrafos=${bodyFs.n}, font mín=${bodyFs.minFs}px, interlineado mín=${bodyFs.minLh}px, overflow horizontal=${bodyFs.overflow}px`)
    // Llegar al final del artículo
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(500)
    const backLinks = await page.locator('a').filter({ visible: true }).evaluateAll((as) => as.map((a) => ({ t: a.textContent.trim().slice(0, 30), h: a.getAttribute('href') })).filter((x) => x.h === '/' || /inicio|volver|blog/i.test(x.t)))
    log(7, vp, null, `enlaces de inicio/volver visibles al final: ${JSON.stringify(backLinks.slice(0, 6))}`)
    const home = page.locator('header a[href="/"], a[href="/"]').filter({ visible: true }).first()
    const ok = await clickChecked(page, home, vp, 7, 'volver al inicio (logo/enlace)')
    await page.waitForTimeout(600)
    if (ok) log(7, vp, page.url() === BASE + '/' || page.url() === BASE, `tras tocar: ${page.url()}`)
  } catch (e) { log(7, vp, false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T8 (desktop): teclado ----------
{
  const { ctx, page } = await newPage(browser, 'desk')
  try {
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(500)
    const seq = []
    await page.keyboard.press('Tab')
    const first = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return { t: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 40), href: a.getAttribute('href'), y: Math.round(r.top), vis: r.width > 0 && r.top > -50 } })
    log(8, 'desk', first.t.toLowerCase().includes('contenido') || first.href === '#main', `primer Tab: "${first.t}" href=${first.href} (¿saltar al contenido?)`)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(200)
    const afterSkip = await page.evaluate(() => ({ hash: location.hash, active: document.activeElement?.tagName, id: document.activeElement?.id }))
    log(8, 'desk', afterSkip.hash === '#main' || afterSkip.id === 'main' || afterSkip.active !== 'BODY', `tras Enter en "saltar": hash=${afterSkip.hash} foco=${afterSkip.active}#${afterSkip.id}`)
    // Recorrido de 70 Tab con foco visible
    await page.evaluate(() => document.getElementById('main')?.focus())
    let noIndicator = []
    for (let i = 0; i < 70; i++) {
      await page.keyboard.press('Tab')
      const s = await page.evaluate(() => {
        const a = document.activeElement
        const cs = getComputedStyle(a)
        const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0
        const shadow = cs.boxShadow !== 'none'
        const r = a.getBoundingClientRect()
        return { tag: a.tagName.toLowerCase(), label: (a.textContent || a.getAttribute('aria-label') || a.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 40), indicator: outline || shadow, outline: cs.outline.slice(0, 40), y: Math.round(r.top + scrollY) }
      })
      seq.push(s)
      if (!s.indicator) noIndicator.push(`${i}:${s.tag}"${s.label}"`)
    }
    log(8, 'desk', noIndicator.length === 0, `Tab x70: sin indicador de foco en ${noIndicator.length} elementos ${noIndicator.slice(0, 8).join(' | ')}`)
    const uniq = []
    for (const s of seq) if (!uniq.length || uniq[uniq.length - 1].label !== s.label) uniq.push(s)
    log(8, 'desk', null, `orden de foco (primeros 25): ${uniq.slice(0, 25).map((s) => `${s.tag}:${s.label}@${s.y}`).join(' > ')}`)
    // Plegables por teclado: FAQ / details / aria-expanded
    const det = await page.evaluate(() => [...document.querySelectorAll('details summary')].slice(0, 3).map((s) => s.textContent.trim().slice(0, 40)))
    log(8, 'desk', null, `details en Home: ${det.join(' | ') || 'ninguno'}`)
    const expBtns = await page.locator('button[aria-expanded]').count()
    log(8, 'desk', null, `botones aria-expanded en Home: ${expBtns}`)
    // Probar un details con teclado
    const sum = page.locator('details summary').first()
    if (await sum.count()) {
      await sum.focus()
      const o1 = await sum.evaluate((s) => s.parentElement.open)
      await page.keyboard.press('Enter')
      await page.waitForTimeout(150)
      const o2 = await sum.evaluate((s) => s.parentElement.open)
      log(8, 'desk', o1 !== o2, `details por teclado (Enter): ${o1} → ${o2}`)
    }
    const exp = page.locator('button[aria-expanded]').first()
    if (await exp.count()) {
      await exp.focus()
      const e1 = await exp.getAttribute('aria-expanded')
      await page.keyboard.press('Enter')
      await page.waitForTimeout(200)
      const e2 = await exp.getAttribute('aria-expanded')
      log(8, 'desk', e1 !== e2, `aria-expanded por teclado: ${e1} → ${e2} (${(await exp.innerText()).trim().slice(0, 40)})`)
    }
  } catch (e) { log(8, 'desk', false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T9 (desktop): prefers-reduced-motion ----------
{
  const { ctx, page } = await newPage(browser, 'desk', { reducedMotion: 'reduce' })
  try {
    for (const route of ['/', '/paquetes', '/portafolio']) {
      await page.goto(BASE + route, { waitUntil: 'load' })
      // recorrer la página para disparar IntersectionObserver
      const H = await page.evaluate(() => document.body.scrollHeight)
      for (let y = 0; y < H; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60) }
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(500)
      const hidden = await page.evaluate(() => {
        const out = []
        for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main a, main button, main article')) {
          const cs = getComputedStyle(el)
          const t = el.textContent.trim()
          if (t.length < 3) continue
          if (parseFloat(cs.opacity) < 0.5 || cs.visibility === 'hidden') out.push(`${el.tagName.toLowerCase()}:${t.slice(0, 30)}(op=${cs.opacity})`)
        }
        return out
      })
      log(9, 'desk', hidden.length === 0, `reduced-motion ${route}: elementos ocultos/transparentes=${hidden.length} ${hidden.slice(0, 4).join(' | ')}`)
    }
    await page.goto(BASE + '/', { waitUntil: 'load' })
    await page.waitForTimeout(300)
    const clickable = await page.locator('main a').first().evaluate((a) => ({ ok: a.getBoundingClientRect().height > 0 }))
    log(9, 'desk', clickable.ok, 'primer enlace de main con altura > 0 (reduced-motion)')
  } catch (e) { log(9, 'desk', false, 'excepción: ' + err(e)) }
  await ctx.close()
}

// ---------- T10 (desktop): sin JavaScript ----------
{
  const { ctx, page } = await newPage(browser, 'desk', { javaScriptEnabled: false })
  try {
    for (const route of ['/', '/paquetes', '/servicios/seo']) {
      await page.goto(BASE + route, { waitUntil: 'load' })
      await page.waitForTimeout(300)
      const r = await page.evaluate(() => {
        const txt = document.body.innerText.replace(/\s+/g, ' ')
        const hidden = [...document.querySelectorAll('main h1, main h2, main p, main article')].filter((el) => getComputedStyle(el).opacity === '0' || getComputedStyle(el).visibility === 'hidden' || getComputedStyle(el).display === 'none').map((el) => el.textContent.trim().slice(0, 25))
        return {
          h1: document.querySelector('h1')?.textContent.trim().slice(0, 60),
          prices: (txt.match(/\$\s?[\d,]+/g) || []).length,
          details: document.querySelectorAll('details').length,
          detailsOpen: document.querySelectorAll('details[open]').length,
          hiddenCount: hidden.length,
          hiddenSample: hidden.slice(0, 4),
          chars: txt.length,
        }
      })
      log(10, 'desk', r.h1 && r.chars > 800 && r.hiddenCount === 0, `sin JS ${route}: h1="${r.h1}", precios=${r.prices}, texto=${r.chars} chars, details=${r.details} (abiertos ${r.detailsOpen}), ocultos=${r.hiddenCount} ${r.hiddenSample.join(' | ')}`)
    }
  } catch (e) { log(10, 'desk', false, 'excepción: ' + err(e)) }
  await ctx.close()
}

await browser.close()
console.log('\n=== JSON ===')
console.log(JSON.stringify(results, null, 1))
