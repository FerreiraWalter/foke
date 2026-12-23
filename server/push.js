// Web Push só com o que o Node já tem: assinatura VAPID (RFC 8292) e conteúdo cifrado aes128gcm (RFC 8291).
import { createCipheriv, createECDH, createPrivateKey, generateKeyPairSync, hkdfSync, randomBytes, sign } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIR = process.env.FOKE_DATA || join(process.cwd(), 'data')
const ARQ = join(DIR, 'avisos.json')
const SITE = 'https://foke.rumoapp.site' // para os serviços de push saberem de quem é
// o endereço vem do aparelho: só vale o dos serviços de verdade, senão o servidor bateria em qualquer lugar
const SERVICOS = /^(fcm\.googleapis\.com|([\w-]+\.)*push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)$/

const b64 = (v) => Buffer.from(v).toString('base64url')

// Trocar esta chave desliga os avisos de todo mundo: ela nasce uma vez e fica nos dados.
function lerChave() {
  if (existsSync(ARQ)) return JSON.parse(readFileSync(ARQ, 'utf8'))
  const jwk = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ format: 'jwk' })
  mkdirSync(DIR, { recursive: true })
  writeFileSync(ARQ + '.tmp', JSON.stringify(jwk), { mode: 0o600 })
  renameSync(ARQ + '.tmp', ARQ)
  return jwk
}
const jwk = lerChave()
const privada = createPrivateKey({ key: jwk, format: 'jwk' })
export const chavePublica = b64(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]))

/** Confere o que o navegador mandou e guarda só o necessário. null se não serve. */
export function lerAparelho(v) {
  try {
    const url = new URL(v.endpoint)
    const p256dh = Buffer.from(v.keys.p256dh, 'base64url'), auth = Buffer.from(v.keys.auth, 'base64url')
    if (url.protocol !== 'https:' || url.port || !SERVICOS.test(url.hostname) || url.href.length > 1000) return null
    if (p256dh.length !== 65 || p256dh[0] !== 4 || auth.length !== 16) return null
    cifrar('', { p256dh: b64(p256dh), auth: b64(auth) }) // ponto fora da curva cai no catch
    return { endpoint: url.href, p256dh: b64(p256dh), auth: b64(auth) }
  } catch { return null }
}

export function cifrar(texto, { p256dh, auth }, sal = randomBytes(16), nossa) {
  const dele = Buffer.from(p256dh, 'base64url')
  const par = createECDH('prime256v1')
  if (nossa) par.setPrivateKey(nossa)
  else par.generateKeys()
  const meu = par.getPublicKey()
  const hkdf = (chave, salt, info, n) => Buffer.from(hkdfSync('sha256', chave, salt, info, n))
  const base = hkdf(par.computeSecret(dele), Buffer.from(auth, 'base64url'), Buffer.concat([Buffer.from('WebPush: info\0'), dele, meu]), 32)
  const c = createCipheriv('aes-128-gcm', hkdf(base, sal, 'Content-Encoding: aes128gcm\0', 16), hkdf(base, sal, 'Content-Encoding: nonce\0', 12))
  const tamanho = Buffer.alloc(5)
  tamanho.writeUInt32BE(4096)
  tamanho[4] = meu.length
  return Buffer.concat([sal, tamanho, meu, c.update(texto, 'utf8'), c.update(Buffer.from([2])), c.final(), c.getAuthTag()])
}

function assinar(origem) {
  const corpo = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64(JSON.stringify({ aud: origem, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE }))
  return corpo + '.' + b64(sign('sha256', Buffer.from(corpo), { key: privada, dsaEncoding: 'ieee-p1363' }))
}

/** Devolve false quando o aparelho não existe mais e deve ser esquecido. */
export async function enviar(aparelho, dados, { horas = 12, urgente = false } = {}) {
  try {
    const r = await fetch(aparelho.endpoint, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `vapid t=${assinar(new URL(aparelho.endpoint).origin)}, k=${chavePublica}`,
        'Content-Type': 'application/octet-stream', 'Content-Encoding': 'aes128gcm',
        TTL: String(horas * 3600), Urgency: urgente ? 'high' : 'normal',
      },
      body: cifrar(JSON.stringify(dados), aparelho),
    })
    if (r.status === 404 || r.status === 410) return false
    if (!r.ok) console.error('aviso recusado:', r.status, (await r.text()).slice(0, 200))
  } catch (e) { console.error('aviso não saiu:', e.message) }
  return true
}
