// npm test
import assert from 'node:assert/strict'
import { createDecipheriv, createECDH, hkdfSync, randomBytes } from 'node:crypto'
import { mkdtempSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mock, test } from 'node:test'

process.env.FOKE_DATA = mkdtempSync(join(tmpdir(), 'foke-teste-'))
const { api } = await import('./api.js')
const { horaDaFoto, pontual } = await import('./avisos.js')
const { cifrar } = await import('./push.js')

// ---------- celulares de mentira ----------
const celulares = new Map()
function decifrar(corpo, { par, auth }) {
  const meu = par.getPublicKey(), dele = corpo.subarray(21, 86)
  const hkdf = (k, s, i, n) => Buffer.from(hkdfSync('sha256', k, s, i, n))
  const base = hkdf(par.computeSecret(dele), auth, Buffer.concat([Buffer.from('WebPush: info\0'), meu, dele]), 32)
  const sal = corpo.subarray(0, 16)
  const d = createDecipheriv('aes-128-gcm', hkdf(base, sal, 'Content-Encoding: aes128gcm\0', 16), hkdf(base, sal, 'Content-Encoding: nonce\0', 12))
  d.setAuthTag(corpo.subarray(-16))
  const claro = Buffer.concat([d.update(corpo.subarray(86, -16)), d.final()])
  assert.equal(claro.at(-1), 2)
  return claro.subarray(0, -1).toString()
}
const fetchDeVerdade = globalThis.fetch
globalThis.fetch = async (url, o) => {
  if (!String(url).startsWith('https://fcm')) return fetchDeVerdade(url, o)
  const c = celulares.get(String(url))
  assert.match(o.headers.Authorization, /^vapid t=[\w-]+\.[\w-]+\.[\w-]{86}, k=[\w-]{87}$/)
  if (c.sumiu) return new Response('', { status: 410 })
  c.recebeu.push(JSON.parse(decifrar(o.body, c)))
  return new Response('', { status: 201 })
}

const servidor = createServer((q, r) => api(q, r, () => r.end())).listen(0)
await new Promise((r) => servidor.once('listening', r))
const BASE = `http://127.0.0.1:${servidor.address().port}/api`
let pedidos = 0 // cada pedido de um endereço: o limite de contas novas não entra no teste
async function pedir(cookie, caminho, corpo) {
  const r = await fetch(BASE + caminho, { method: corpo ? 'POST' : 'GET', headers: { cookie: cookie ?? '', 'x-forwarded-for': `10.0.0.${++pedidos % 250}` }, body: corpo && JSON.stringify(corpo) })
  return { status: r.status, dados: await r.json(), cookie: r.headers.getSetCookie().at(-1)?.split(';')[0] }
}
async function gente(usuario) {
  const { cookie } = await pedir(null, '/conta/criar', { usuario, senha: 'segredo1' })
  const par = createECDH('prime256v1'); par.generateKeys()
  const c = { par, auth: randomBytes(16), recebeu: [] }
  const endpoint = 'https://fcm.googleapis.com/fcm/send/' + usuario
  celulares.set(endpoint, c)
  const aparelho = { endpoint, keys: { p256dh: par.getPublicKey('base64url'), auth: c.auth.toString('base64url') } }
  assert.equal((await pedir(cookie, '/avisos/ligar', { aparelho })).status, 200)
  const p = { usuario, cookie, c, aparelho }
  p.agir = async (acao, dados) => {
    const r = await pedir(cookie, `/salas/${p.sala}/${acao}`, { ...dados, id: p.id, chave: p.chave })
    assert.equal(r.status, 200, r.dados.erro)
    return r.dados
  }
  /** O que chegou desde a última vez. */
  p.chegou = async () => { await new Promise((r) => setTimeout(r, 30)); return c.recebeu.splice(0) }
  return p
}
const titulos = async (p) => (await p.chegou()).map((a) => a.titulo)
const FOTO = 'data:image/jpeg;base64,' + Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]).toString('base64')
const TRES = [{ texto: 'Treinar' }, { texto: 'Ler' }, { texto: 'Andar' }]
const as = (hora) => mock.timers.setTime(Date.parse(hora + '-03:00'))

let vez = 0
const sala3 = (quando) => montar(quando, ['ana', 'bia', 'caio'])
async function montar(quando, nomes) {
  mock.timers.reset()
  mock.timers.enable({ apis: ['Date'], now: Date.parse(quando + '-03:00') })
  const n = ++vez, cores = ['cobalto', 'ambar', 'magenta', 'osso', 'aco'], todos = []
  let sala
  for (const [i, nome] of nomes.entries()) {
    const p = await gente(nome + n)
    const r = await pedir(p.cookie, sala ? `/salas/${sala}/entrar` : '/salas', { cor: cores[i], tz: 'America/Sao_Paulo' })
    sala ??= r.dados.sala.codigo
    Object.assign(p, { id: r.dados.id, chave: r.dados.chave, sala })
    todos.push(p)
  }
  for (const p of todos) await p.agir('escolher', { picks: TRES })
  return todos
}
const limpar = async (...ps) => { for (const p of ps) await p.chegou() }
const salasDoDisco = () => Object.values(JSON.parse(readFileSync(join(process.env.FOKE_DATA, 'salas.json'), 'utf8')))

test('cifra igual ao exemplo da RFC 8291', () => {
  const sai = cifrar('When I grow up, I want to be a watermelon', {
    p256dh: 'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4', auth: 'BTBZMqHH6r4Tts7J_aSIgg',
  }, Buffer.from('DGv6ra1nlYgDCS1FRnbzlw', 'base64url'), Buffer.from('yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw', 'base64url'))
  assert.equal(sai.toString('base64url'), 'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN')
})

test('chamar atenção chega uma vez, a qualquer hora, e junta quem chamou', async () => {
  const [a, b, c] = await sala3('2027-03-10T02:00:00')
  await limpar(a, b, c)
  await a.agir('chamar', { para: c.id })
  await a.agir('chamar', { para: c.id })
  const [um, ...resto] = await c.chegou()
  assert.equal(um.titulo, `${a.usuario} chamou sua atenção`)
  assert.equal(um.url, `/s/${a.sala}?chamou`)
  assert.equal(resto.length, 0)
  await b.agir('chamar', { para: c.id })
  assert.deepEqual(await titulos(c), [`${a.usuario} e ${b.usuario} chamaram sua atenção`])
})

test('sala de 5: avisa quem falta, avisa que todos fizeram, e desmarcar não repete', async () => {
  const todos = await montar('2027-03-10T15:00:00', ['ana', 'bia', 'caio', 'duda', 'enzo'])
  const [a, b, c, d, e] = todos
  assert.deepEqual(await titulos(d), [`${e.usuario} entrou na sala`])
  await limpar(...todos)
  for (const p of [a, b, c]) await p.agir('queimar', { i: 0, done: true })
  assert.deepEqual([await titulos(d), await titulos(e)], [[], []])
  await d.agir('queimar', { i: 0, done: true })
  const [falta] = await e.chegou()
  assert.deepEqual([falta.titulo, falta.texto], [`${a.usuario}, ${b.usuario}, ${c.usuario} e ${d.usuario} já fizeram hoje`, 'Com a sua, cada um ganha 15 moedas.'])
  await e.agir('queimar', { i: 0, done: true })
  const [fim] = await a.chegou()
  assert.deepEqual([fim.titulo, fim.texto], ['Todos fizeram hoje', '+15 moedas'])
  await limpar(...todos)
  await e.agir('queimar', { i: 0, done: false })
  await e.agir('queimar', { i: 0, done: true })
  for (const p of todos) assert.deepEqual(await titulos(p), [])
})

test('sala pequena: cada um cuida do seu, ninguém é cobrado pelos outros', async () => {
  const [a, b, c] = await sala3('2027-03-10T15:00:00')
  await limpar(a, b, c)
  for (const p of [a, b, c]) await p.agir('queimar', { i: 0, done: true })
  assert.deepEqual([await titulos(a), await titulos(b), await titulos(c)], [[], [], []])
})

test('placar: avisa quem foi ultrapassado, uma vez por dia; de madrugada fica quieto', async () => {
  const [a, b, c] = await sala3('2027-03-10T15:00:00')
  await a.agir('queimar', { i: 0, done: true })
  await limpar(a, b, c)
  await b.agir('queimar', { i: 0, done: true })
  assert.deepEqual(await titulos(a), []) // empatou
  await b.agir('queimar', { i: 1, done: true })
  const [p] = await a.chegou()
  assert.deepEqual([p.titulo, p.texto], [`${b.usuario} passou você no placar`, '20 a 10 na semana'])
  await a.agir('queimar', { i: 1, done: true }); await a.agir('queimar', { i: 2, done: true }) // 40
  assert.deepEqual(await titulos(b), [`${a.usuario} passou você no placar`])
  as('2027-03-10T23:30:00')
  await b.agir('queimar', { i: 2, done: true })
  await c.agir('queimar', { i: 0, done: true })
  assert.deepEqual([await titulos(a), await titulos(b)], [[], []])
})

test('foto: conta para a sala, pede a de quem falta, e curtida volta para o dono', async () => {
  const [a, b, c] = await sala3('2027-03-10T15:00:00')
  await limpar(a, b, c)
  assert.equal((await pedir(a.cookie, `/salas/${a.sala}/pedir`, { id: a.id, chave: a.chave, para: b.id })).status, 403)
  await a.agir('foto', { foto: FOTO })
  const [f] = await b.chegou()
  assert.equal(f.titulo, `${a.usuario} mandou a foto do dia`)
  assert.match(f.texto, /Mande a sua para ver\.$/)
  await limpar(c)
  await b.agir('foto', { foto: FOTO })
  assert.equal((await a.chegou())[0].url, `/s/${a.sala}?ver=${b.id}`)
  assert.deepEqual(await titulos(c), [`${a.usuario} e ${b.usuario} mandaram a foto do dia`])
  await b.agir('foto', { foto: FOTO }) // trocou a foto
  assert.deepEqual(await titulos(c), [])
  const s = await a.agir('pedir', { para: c.id })
  assert.deepEqual(s.pessoas.find((p) => p.id === c.id).pedidos, [a.id])
  assert.deepEqual(await titulos(c), [`${a.usuario} pediu sua foto`])
  for (const sim of [true, false, true]) await a.agir('curtir', { para: b.id, sim })
  assert.deepEqual(await titulos(b), [`${a.usuario} gostou da sua foto`])
})

test('quem está com a sala na tela não recebe; tipo desligado não chega; aparelho morto é esquecido', async () => {
  const [a, b, c] = await sala3('2027-03-10T15:00:00')
  await limpar(a, b, c)
  const corta = new AbortController()
  const vivo = await fetch(`${BASE}/salas/${a.sala}/ao-vivo`, { headers: { cookie: b.cookie }, signal: corta.signal })
  await vivo.body.getReader().read()
  await a.agir('chamar', { para: b.id })
  assert.deepEqual(await titulos(b), [])
  corta.abort()
  await new Promise((r) => setTimeout(r, 50))
  await c.agir('chamar', { para: b.id })
  assert.equal((await titulos(b)).length, 1)

  await pedir(c.cookie, '/avisos/escolher', { tipo: 'chamar', sim: false })
  await a.agir('chamar', { para: c.id })
  assert.deepEqual(await titulos(c), [])

  a.c.sumiu = true
  await b.agir('chamar', { para: a.id })
  await a.chegou()
  a.c.sumiu = false
  await c.agir('chamar', { para: a.id })
  assert.deepEqual(await titulos(a), [])
})

test('sair da conta e endereço estranho', async () => {
  const [a, b] = await sala3('2027-03-10T15:00:00')
  await limpar(b)
  await pedir(b.cookie, '/conta/sair', { aparelho: b.aparelho.endpoint })
  await a.agir('chamar', { para: b.id })
  assert.deepEqual(await titulos(b), [])
  for (const endpoint of ['http://fcm.googleapis.com/x', 'https://127.0.0.1/x', 'https://fcm.googleapis.com.mal.com/x', 'https://fcm.googleapis.com:22/x']) {
    assert.equal((await pedir(a.cookie, '/avisos/ligar', { aparelho: { ...a.aparelho, endpoint } })).status, 400, endpoint)
  }
  assert.equal((await pedir(null, '/avisos')).status, 401)
})

test('com hora: a foto no horário do dia e a sequência em risco às 21h, uma vez só', async () => {
  const [a, b, c] = await sala3('2027-03-10T09:00:00')
  for (const p of [a, b, c]) await p.agir('queimar', { i: 0, done: true })
  as('2027-03-11T09:59:00')
  await limpar(a, b, c)
  pontual(salasDoDisco())
  assert.deepEqual(await titulos(a), [])
  const m = horaDaFoto('2027-03-11')
  assert.ok(m >= 600 && m < 1200)
  const hora = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
  as(`2027-03-11T${hora}:00`)
  pontual(salasDoDisco()); pontual(salasDoDisco())
  const chegou = await a.chegou()
  assert.equal(chegou.length, 1)
  assert.deepEqual([chegou[0].texto, chegou[0].url], ['Foto do dia', `/s/${a.sala}?foto`])
  await limpar(b, c)

  as('2027-03-11T20:59:00')
  await a.agir('queimar', { i: 0, done: true })
  await limpar(a, b, c)
  pontual(salasDoDisco())
  assert.deepEqual(await titulos(b), [])
  as('2027-03-11T21:00:00')
  pontual(salasDoDisco()); pontual(salasDoDisco())
  assert.deepEqual(await titulos(a), []) // já fez a sua
  const [n, ...mais] = await b.chegou()
  assert.equal(mais.length, 0)
  assert.deepEqual([n.titulo, n.texto], ['Você ainda não fez nada hoje', 'Ontem você fez. Sem fazer uma até meia-noite, volta para o dia 1.'])
})

test('a hora da foto varia de um dia para o outro', () => {
  const horas = Array.from({ length: 28 }, (_, i) => Math.floor(horaDaFoto(`2027-02-${String(i + 1).padStart(2, '0')}`) / 60))
  assert.ok(new Set(horas).size >= 6, horas.join())
})

test.after(() => { mock.timers.reset(); servidor.close(); servidor.closeAllConnections() })
