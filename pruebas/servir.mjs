// servir.mjs — servidor estático mínimo para el export (out/) con URLs limpias, como Firebase Hosting.
// `npx serve` se cae con EMFILE cuando las matrices piden muchas páginas seguidas; este lee con un
// tope de lecturas simultáneas. Uso: node pruebas/servir.mjs [puerto=3007]
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'desarrollo', 'rallusigence-web', 'out')
const PORT = Number(process.argv[2] || 3007)
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' }

let activas = 0; const cola = []
const turno = () => new Promise(r => { if (activas < 48) { activas++; r() } else cola.push(r) })
const soltar = () => { const s = cola.shift(); if (s) s(); else activas-- }

async function resolver(urlPath) {
  const limpio = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/'
  const base = path.join(ROOT, limpio)
  if (!base.startsWith(ROOT)) return null
  for (const cand of [base, base + '.html', path.join(base, 'index.html')]) {
    try { const st = await fs.stat(cand); if (st.isFile()) return cand } catch {}
  }
  return null
}

http.createServer(async (req, res) => {
  await turno()
  try {
    const archivo = await resolver(req.url)
    if (!archivo) {
      const nf = await fs.readFile(path.join(ROOT, '404.html')).catch(() => Buffer.from('404'))
      res.writeHead(404, { 'content-type': TIPOS['.html'] }); res.end(nf); return
    }
    const datos = await fs.readFile(archivo)
    const ext = path.extname(archivo)
    const cab = { 'content-type': TIPOS[ext] || 'application/octet-stream', 'cache-control': 'public, max-age=3600' }
    // compresión como en producción (Firebase comprime texto): sin ella Lighthouse no es comparable
    const comprimible = ['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml'].includes(ext)
    if (comprimible && /gzip/.test(req.headers['accept-encoding'] || '')) {
      res.writeHead(200, { ...cab, 'content-encoding': 'gzip', vary: 'accept-encoding' })
      res.end(zlib.gzipSync(datos))
    } else {
      res.writeHead(200, cab)
      res.end(datos)
    }
  } catch (e) {
    res.writeHead(500); res.end(String(e))
  } finally { soltar() }
}).listen(PORT, () => console.log(`out/ servido en http://localhost:${PORT}`))
