import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

process.env.FOKE_DATA = mkdtempSync(join(tmpdir(), 'foke-teste-'))
const { api } = await import('./api.js')
const servidor = createServer((q, r) => api(q, r, () => r.end())).listen(0)
await new Promise((r) => servidor.once('listening', r))
async function pedir(cookie, caminho, corpo) {
  const r = await fetch(`http://127.0.0.1:${servidor.address().port}/api${caminho}`, { method: corpo ? 'POST' : 'GET', headers: { cookie: cookie ?? '' }, body: corpo && JSON.stringify(corpo) })
  return { status: r.status, dados: await r.json(), cookie: r.headers.getSetCookie().at(-1)?.split(';')[0] }
}

test('veste e compra pela conta, sem sala, e vale na sala', async () => {
  const { cookie } = await pedir(null, '/conta/criar', { usuario: 'ana', senha: 'segredo1' })
  const visual = { olhos: 'xis', boca: 'reta', cabeca: 'touca' }
  let r = await pedir(cookie, '/conta/visual', { visual })
  assert.deepEqual([r.dados.conta.visual.olhos, r.dados.conta.visual.cabeca], ['xis', null]) // não tem o gorro
  r = await pedir(cookie, '/conta/comprar', { item: 'touca' })
  assert.deepEqual([r.dados.conta.pontos, r.dados.conta.tem, r.dados.conta.visual.cabeca], [0, ['touca'], 'touca'])
  assert.equal((await pedir(cookie, '/conta/comprar', { item: 'touca' })).status, 409)
  assert.equal((await pedir(cookie, '/conta/comprar', { item: 'coroa' })).status, 409)
  const { dados } = await pedir(cookie, '/salas', { cor: 'cobalto' })
  assert.equal(dados.sala.pessoas[0].visual.cabeca, 'touca')
  r = await pedir(cookie, `/salas/${dados.sala.codigo}/visual`, { id: dados.id, chave: dados.chave, visual: { ...visual, cabeca: null } })
  assert.equal(r.dados.pessoas[0].visual.cabeca, null)
})

test('sem entrar na conta não mexe em nada', async () => {
  assert.equal((await pedir(null, '/conta/visual', { visual: {} })).status, 401)
  assert.equal((await pedir(null, '/conta/comprar', { item: 'touca' })).status, 401)
})

test.after(() => { servidor.close(); servidor.closeAllConnections() })
