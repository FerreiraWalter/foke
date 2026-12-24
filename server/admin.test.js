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
const raiz = `http://127.0.0.1:${servidor.address().port}/api`
let n = 0 // muda o endereço a cada conta: o servidor só deixa criar 20 por hora no mesmo
async function pedir(cookie, caminho, corpo) {
  const r = await fetch(raiz + caminho, { method: corpo ? 'POST' : 'GET', headers: { cookie: cookie ?? '', 'x-forwarded-for': `10.0.0.${n % 250}` }, body: corpo && JSON.stringify(corpo) })
  return { status: r.status, dados: await r.json(), cookie: r.headers.getSetCookie().at(-1)?.split(';')[0] }
}
/** Uma sala com o dono e mais `quantos`. Cada pessoa tem `faz(acao, dados)`. */
async function montar(quantos) {
  const cores = ['cobalto', 'ferrugem', 'ambar', 'osso', 'aco', 'magenta', 'violeta', 'turquesa', 'limao', 'musgo']
  const gente = []
  let codigo
  for (let i = 0; i <= quantos; i++) {
    const nome = `p${++n}`
    const { cookie } = await pedir(null, '/conta/criar', { usuario: nome, senha: 'segredo1' })
    const { dados } = await pedir(cookie, codigo ? `/salas/${codigo}/entrar` : '/salas', { cor: cores[i] })
    codigo ??= dados.sala.codigo
    gente.push({ nome, cookie, id: dados.id, faz: (acao, d) => pedir(cookie, `/salas/${codigo}/${acao}`, { ...d, id: dados.id, chave: dados.chave }), ve: () => pedir(cookie, `/salas/${codigo}`) })
  }
  return { codigo, gente }
}
const nomes = (r) => r.dados.pessoas.map((p) => p.nome)

test('só o admin mexe, e ele passa adiante quando sai', async () => {
  const { gente: [dono, bia, caio] } = await montar(2)
  for (const [acao, d] of [['remover', { para: caio.id }], ['privada', { sim: true }], ['liberar', { nome: caio.nome }]]) assert.equal((await bia.faz(acao, d)).status, 403)
  assert.equal((await dono.faz('remover', { para: dono.id })).status, 400)
  assert.equal((await bia.ve()).dados.admin, dono.id)
  await dono.faz('sair')
  assert.equal((await bia.ve()).dados.admin, bia.id)
  assert.deepEqual(nomes(await bia.faz('remover', { para: caio.id })), [bia.nome])
})

test('quem foi removido não vê nem volta, até o admin deixar', async () => {
  const { codigo, gente: [dono, bia, caio] } = await montar(2)
  const r = await dono.faz('remover', { para: bia.id })
  assert.deepEqual([nomes(r), r.dados.removidos], [[dono.nome, caio.nome], [bia.nome]])
  assert.deepEqual((await bia.ve()).dados, { codigo, nome: '', fechada: 'removido', pessoas: [] })
  assert.equal((await bia.faz('recado', { texto: 'oi' })).status, 403)
  assert.equal((await pedir(bia.cookie, `/salas/${codigo}/entrar`, { cor: 'musgo' })).status, 403)
  assert.equal((await pedir(bia.cookie, '/conta')).dados.conta.salas.length, 0)
  assert.equal('removidos' in (await caio.ve()).dados, false) // só o admin vê a lista
  assert.deepEqual((await dono.faz('liberar', { nome: bia.nome })).dados.removidos, [])
  assert.equal((await pedir(bia.cookie, `/salas/${codigo}/entrar`, { cor: 'musgo' })).status, 201)
})

test('privada: ninguém novo entra nem vê; quem é da sala continua', async () => {
  const { codigo, gente: [dono, bia] } = await montar(1)
  const { gente: [fora] } = await montar(0)
  assert.equal((await dono.faz('privada', { sim: true })).dados.privada, true)
  const fechada = { codigo, nome: '', fechada: 'privada', pessoas: [] }
  for (const cookie of [null, fora.cookie]) assert.deepEqual((await pedir(cookie, `/salas/${codigo}`)).dados, fechada)
  assert.equal((await pedir(fora.cookie, `/salas/${codigo}/entrar`, { cor: 'musgo' })).status, 403)
  assert.equal(nomes(await bia.ve()).length, 2)
  assert.equal((await pedir(bia.cookie, `/salas/${codigo}/entrar`, { cor: 'musgo' })).status, 200) // já está nela
  await dono.faz('privada', { sim: false })
  assert.equal((await pedir(fora.cookie, `/salas/${codigo}/entrar`, { cor: 'musgo' })).status, 201)
})

test('ao vivo: quem está de fora para de receber na hora', async () => {
  const { codigo, gente: [dono, bia, caio] } = await montar(2)
  const ouvir = async (cookie) => {
    const leitor = (await fetch(`${raiz}/salas/${codigo}/ao-vivo`, { headers: { cookie } })).body.getReader()
    return async () => JSON.parse(new TextDecoder().decode((await leitor.read()).value).slice(6))
  }
  const [deBia, deCaio, semConta] = [await ouvir(bia.cookie), await ouvir(caio.cookie), await ouvir('')]
  for (const l of [deBia, deCaio, semConta]) assert.equal((await l()).pessoas.length, 3)
  await dono.faz('remover', { para: bia.id })
  assert.deepEqual([(await deBia()).fechada, (await deCaio()).pessoas.length, (await semConta()).pessoas.length], ['removido', 2, 2])
  await dono.faz('privada', { sim: true })
  assert.deepEqual([(await deBia()).fechada, (await deCaio()).pessoas.length, (await semConta()).fechada], ['removido', 2, 'privada'])
})

test('remover quem faltava completa a sala, como quando a pessoa sai', async () => {
  const { gente } = await montar(5)
  const [dono, ...outros] = gente
  for (const p of gente.slice(0, 5)) {
    await p.faz('escolher', { picks: ['Ler', 'Correr', 'Dormir'].map((texto) => ({ icone: 'ler', texto })) })
    assert.equal((await p.faz('queimar', { i: 0, done: true })).dados.todos, false)
  }
  assert.equal((await dono.faz('remover', { para: outros.at(-1).id })).dados.todos, true)
})

test('cabem 10 pessoas, e a décima primeira não entra', async () => {
  const { codigo, gente } = await montar(9)
  assert.equal(nomes(await gente[9].ve()).length, 10)
  const { gente: [fora] } = await montar(0)
  assert.equal((await pedir(fora.cookie, `/salas/${codigo}/entrar`, { cor: 'cobalto' })).status, 409)
  const picks = ['Ler', 'Correr', 'Dormir'].map((texto) => ({ icone: 'ler', texto }))
  let r
  for (const p of gente) {
    if (r) assert.equal(r.dados.todos, false)
    await p.faz('escolher', { picks })
    r = await p.faz('queimar', { i: 0, done: true })
  }
  assert.equal(r.dados.todos, true)
  const [sala] = (await pedir(gente[0].cookie, '/conta')).dados.conta.salas
  assert.deepEqual([sala.fizeram, sala.pessoas.length], [10, 9])
})

test.after(() => { servidor.close(); servidor.closeAllConnections() })
