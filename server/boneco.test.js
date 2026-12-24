import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const DIR = process.env.FOKE_DATA = mkdtempSync(join(tmpdir(), 'foke-teste-'))
// quem já estava vestido quando a roupa morava na aba Pescoço
const TOKEN = 'token-de-teste-da-duda'
const antes = (pescoco) => ({ olhos: 'xis', boca: 'pizza', cabeca: null, rosto: null, pescoco, fundo: null, corpo: null })
writeFileSync(join(DIR, 'contas.json'), JSON.stringify({
  contas: { duda: { usuario: 'duda', sal: '00', hash: '00', pontos: 5, tem: ['kimono', 'gravata'], visual: antes('kimono') } },
  sessoes: { [createHash('sha256').update(TOKEN).digest('hex')]: { conta: 'duda', ate: Date.now() + 1e9 } },
}))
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

test('roupa e pescoço são lugares separados', async () => {
  const cookie = 'foke=' + TOKEN
  let { conta } = (await pedir(cookie, '/conta')).dados
  assert.deepEqual([conta.visual.roupa, conta.visual.pescoco, conta.visual.boca], ['kimono', null, 'reta']) // a boca de pizza saiu da loja
  conta = (await pedir(cookie, '/conta/visual', { visual: { ...conta.visual, pescoco: 'gravata' } })).dados.conta
  assert.deepEqual([conta.visual.roupa, conta.visual.pescoco], ['kimono', 'gravata'])
  conta = (await pedir(cookie, '/conta/visual', { visual: { ...conta.visual, roupa: 'gravata', pescoco: 'kimono' } })).dados.conta
  assert.deepEqual([conta.visual.roupa, conta.visual.pescoco], [null, null])
})

test('tom de pele é de todos, sem comprar', async () => {
  const { cookie } = await pedir(null, '/conta/criar', { usuario: 'enzo', senha: 'segredo1' })
  let r = await pedir(cookie, '/conta/visual', { visual: { corpo: 'canela' } })
  assert.equal(r.dados.conta.visual.corpo, 'canela')
  assert.equal((await pedir(cookie, '/conta/comprar', { item: 'canela' })).status, 409)
  for (const corpo of ['ouro', ['canela'], 'constructor', 7]) {
    r = await pedir(cookie, '/conta/visual', { visual: { corpo } })
    assert.deepEqual([r.status, r.dados.conta.visual.corpo], [200, null])
  }
})

test('sem entrar na conta não mexe em nada', async () => {
  assert.equal((await pedir(null, '/conta/visual', { visual: {} })).status, 401)
  assert.equal((await pedir(null, '/conta/comprar', { item: 'touca' })).status, 401)
})

test('perfil dos outros: dias feitos, só para quem é da sala', async () => {
  const bia = (await pedir(null, '/conta/criar', { usuario: 'bia', senha: 'segredo1' })).cookie
  const caio = (await pedir(null, '/conta/criar', { usuario: 'caio', senha: 'segredo1' })).cookie
  const b = (await pedir(bia, '/salas', { cor: 'cobalto' })).dados
  const s = `/salas/${b.sala.codigo}`
  const picks = ['Ler', 'Correr', 'Dormir'].map((texto) => ({ icone: 'ler', texto }))
  await pedir(bia, s + '/escolher', { id: b.id, chave: b.chave, picks })
  await pedir(bia, s + '/queimar', { id: b.id, chave: b.chave, i: 0, done: true })
  const c = (await pedir(caio, s + '/entrar', { cor: 'ferrugem' })).dados
  const r = await pedir(caio, s + '/perfil', { id: c.id, chave: c.chave, para: b.id })
  assert.deepEqual([r.status, r.dados], [200, { feitos: { [b.sala.hoje]: 1 } }])
  assert.equal((await pedir(caio, s + '/perfil', { id: c.id, chave: c.chave, para: 'ninguem' })).status, 404)
  assert.equal((await pedir(caio, s + '/perfil', { id: c.id, chave: 'errada', para: b.id })).status, 403)
  assert.equal('feitos' in c.sala.pessoas[0], false) // a sala aberta pelo código não mostra
})

test.after(() => { servidor.close(); servidor.closeAllConnections() })
