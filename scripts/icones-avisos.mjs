// Desenha a chama de pontos dos avisos, uma por cor, e a silhueta branca da barra do Android. Só precisa rodar se uma cor mudar.
//   node scripts/icones-avisos.mjs
import { writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'
import { CORES } from '../shared/loja.js'

// a mesma chama de public/icone-192.png: x, y, raio; o último ponto é a brasa
const PONTOS = [[96, 48, 9], [96, 76, 12.5], [65, 103, 11], [96, 107, 14.5], [127, 103, 11], [62, 138, 14.5], [130, 138, 14.5], [96, 141, 16.5]]

function png(lado, cor) {
  const linhas = Buffer.alloc(lado * (lado * 4 + 1))
  for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) {
    const c = cor(x + 0.5, y + 0.5)
    linhas.set(c, y * (lado * 4 + 1) + 1 + x * 4)
  }
  const parte = (tipo, dados) => {
    const corpo = Buffer.concat([Buffer.from(tipo), dados]), b = Buffer.alloc(8)
    b.writeUInt32BE(dados.length)
    b.writeUInt32BE(crc32(corpo), 4)
    return Buffer.concat([b.subarray(0, 4), corpo, b.subarray(4)])
  }
  const cab = Buffer.alloc(13)
  cab.writeUInt32BE(lado); cab.writeUInt32BE(lado, 4); cab.set([8, 6], 8)
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), parte('IHDR', cab), parte('IDAT', deflateSync(linhas, { level: 9 })), parte('IEND', Buffer.alloc(0))])
}
/** Quanto cada ponto cobre o pixel, com a borda suave. */
const cobre = (x, y, [px, py, r], e = 1) => Math.min(1, Math.max(0, (r - Math.hypot(x - px, y - py)) * e + 0.5))

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
for (const [nome, { base, ponta = base }] of Object.entries(CORES)) {
  const cor = rgb(base), alto = rgb(ponta)
  writeFileSync(new URL(`../public/avisos/${nome}.png`, import.meta.url), png(192, (x, y) => {
    const n = PONTOS.findIndex((p) => cobre(x, y, p) > 0)
    const k = n < 0 ? 0 : cobre(x, y, PONTOS[n])
    return [...(n === PONTOS.length - 1 ? [255, 255, 255] : n < 3 ? alto : cor).map((v) => Math.round(v * k)), 255]
  }))
}
// ocupa a área toda: na barra do Android ela aparece bem pequena
writeFileSync(new URL('../public/avisos/barra.png', import.meta.url), png(96, (x, y) => {
  const e = 124 / 96
  return [255, 255, 255, Math.round(255 * Math.max(...PONTOS.map((p) => cobre(x * e + 34, y * e + 36, [p[0], p[1], p[2] + 1.5], 1 / e))))]
}))
