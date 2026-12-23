import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { api } from './api.js'

const DIST = resolve(fileURLToPath(new URL('../dist', import.meta.url)))
const ASSETS = join(DIST, 'assets') + sep
const PORTA = process.env.PORT || 3000
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.woff': 'font/woff',
}
const PROTECAO = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
}

const servidor = createServer((req, res) => {
  for (const [k, v] of Object.entries(PROTECAO)) res.setHeader(k, v)
  api(req, res, () => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end() }
    let arq = DIST
    try { arq = resolve(DIST, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname)) } catch { /* index */ }
    if (!arq.startsWith(DIST + sep) || !existsSync(arq) || !statSync(arq).isFile()) {
      // arquivo de uma versão antiga: 404 de verdade, senão o navegador guarda a página no lugar dele
      if (arq.startsWith(ASSETS)) { res.writeHead(404); return res.end() }
      arq = join(DIST, 'index.html')
    }
    if (!existsSync(arq)) { res.writeHead(500); return res.end('Rode "npm run build" antes.') }
    res.writeHead(200, {
      'Content-Type': TIPOS[extname(arq)] ?? 'application/octet-stream',
      // os nomes em assets/ mudam a cada versão; o resto confere sempre
      'Cache-Control': arq.startsWith(ASSETS) ? 'public, max-age=31536000, immutable' : 'no-cache',
    })
    if (req.method === 'HEAD') return res.end()
    createReadStream(arq).pipe(res)
  })
})
servidor.listen(PORTA, process.env.HOST, () => console.log(`foke em http://localhost:${PORTA}`))
