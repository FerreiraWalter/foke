import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mock, test } from 'node:test'

process.env.FOKE_DATA = mkdtempSync(join(tmpdir(), 'foke-teste-'))
const { api } = await import('./api.js')
const { lerDias } = await import('./dias.js')
const servidor = createServer((q, r) => api(q, r, () => r.end())).listen(0)
await new Promise((r) => servidor.once('listening', r))
let n = 0
async function pedir(cookie, caminho, corpo) {
  const r = await fetch(`http://127.0.0.1:${servidor.address().port}/api${caminho}`, { method: corpo ? 'POST' : 'GET', headers: { cookie: cookie ?? '', 'x-forwarded-for': `10.0.0.${n % 250}` }, body: corpo && JSON.stringify(corpo) })
  return { status: r.status, dados: await r.json(), cookie: r.headers.getSetCookie().at(-1)?.split(';')[0] }
}
const dia = (d) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: Date.parse(`2027-03-${String(d).padStart(2, '0')}T15:00:00-03:00`) }) }
const TRES = ['Treinar', 'Ler', 'Andar'].map((texto) => ({ icone: 'ler', texto }))
const CORES = ['cobalto', 'ferrugem', 'ambar', 'osso', 'aco', 'magenta']
async function pessoa(sala, cor) {
  const { cookie } = await pedir(null, '/conta/criar', { usuario: `d${++n}`, senha: 'segredo1' })
  const { dados } = await pedir(cookie, sala ? `/salas/${sala}/entrar` : '/salas', { cor, tz: 'America/Sao_Paulo' })
  const codigo = dados.sala.codigo
  return {
    codigo, cookie, id: dados.id,
    faz: async (acao, d) => (await pedir(cookie, `/salas/${codigo}/${acao}`, { ...d, id: dados.id, chave: dados.chave })).dados,
    ve: async () => (await pedir(cookie, `/salas/${codigo}`)).dados,
    conta: async () => (await pedir(cookie, '/conta')).dados.conta,
  }
}
async function sala(quantos) {
  const gente = [await pessoa(null, CORES[0])]
  while (gente.length < quantos) gente.push(await pessoa(gente[0].codigo, CORES[gente.length]))
  for (const p of gente) await p.faz('escolher', { picks: TRES })
  return gente
}
const deles = (s, p) => s.pessoas.find((x) => x.id === p.id)

test('as 3 voltam sozinhas, por fazer; trocar uma vale dali em diante', async () => {
  dia(10)
  const [a, b] = await sala(2)
  await a.faz('queimar', { i: 0, done: true })
  dia(11)
  for (const s of [await a.ve(), await b.ve()]) assert.deepEqual(deles(s, a).picks.map((p) => [p.texto, p.done]), [['Treinar', false], ['Ler', false], ['Andar', false]])
  const s = await a.faz('queimar', { i: 1, done: true }) // sem escolher de novo
  assert.deepEqual(deles(s, a).picks.map((p) => p.done), [false, true, false])
  await a.faz('escolher', { picks: [{ icone: 'agua', texto: 'Água' }, { ...TRES[1], de: 1 }, { ...TRES[2], de: 2 }] })
  dia(12)
  assert.deepEqual(deles(await b.ve(), a).picks.map((p) => [p.texto, p.done]), [['Água', false], ['Ler', false], ['Andar', false]])
})

test('cada um tem a sua sequência: quem falha não derruba os outros', async () => {
  dia(10)
  const [a, b] = await sala(2)
  for (const p of [a, b]) await p.faz('queimar', { i: 0, done: true })
  dia(11)
  await a.faz('queimar', { i: 0, done: true })
  dia(12)
  const s = await a.faz('queimar', { i: 0, done: true })
  assert.deepEqual([deles(s, a).seguidos, deles(s, a).fezHoje], [3, true])
  assert.deepEqual([deles(s, b).seguidos, deles(s, b).fezHoje], [0, false])
  assert.deepEqual([s.meus.seguidos, s.meus.aceso, s.meus.semana.map((d) => +d.fez)], [3, true, [0, 0, 0, 0, 1, 1, 1]])
  const c = await a.conta()
  assert.deepEqual([c.seguidos, c.fezHoje, c.salas[0].fizeram], [3, true, 1])
  assert.equal('meus' in (await pedir(null, `/salas/${a.codigo}`)).dados, false)
})

test('lenha: 7 dias seguidos guardam uma, e ela cobre um dia perdido', () => {
  const de = (...dias) => Object.fromEntries(dias.map((d) => [`2027-03-${String(d).padStart(2, '0')}`, 1]))
  const sete = [1, 2, 3, 4, 5, 6, 7]
  assert.deepEqual([lerDias(de(...sete), '2027-03-07').lenha, lerDias(de(...sete), '2027-03-07').seguidos], [1, 7])
  const salvo = lerDias(de(...sete, 9), '2027-03-09')
  assert.deepEqual([salvo.lenha, salvo.seguidos, [...salvo.salvos]], [0, 8, ['2027-03-08']])
  assert.equal(lerDias(de(...sete), '2027-03-10').seguidos, 0) // dois dias perdidos e uma lenha só
  assert.equal(lerDias({}, '2027-03-10').seguidos, 0)
  // falhou sem lenha: a contagem recomeça
  const quebrou = lerDias(de(1, 2, 3, 4, 6, 7, 8), '2027-03-08')
  assert.deepEqual([quebrou.lenha, quebrou.seguidos, quebrou.parte], [0, 3, 3])
  // coberto por uma lenha: a contagem segue, e a próxima vem no 14º dia feito
  const seguiu = lerDias(de(...sete, 9, 10, 11, 12, 13, 14, 15), '2027-03-15')
  assert.deepEqual([seguiu.lenha, seguiu.seguidos, seguiu.parte], [1, 14, 0])
})

test('prêmio: 5 pessoas que fizeram ganham mais 15, uma vez só; com 4, não', async () => {
  dia(10)
  const quatro = await sala(4)
  for (const p of quatro) await p.faz('queimar', { i: 0, done: true })
  assert.deepEqual([(await quatro[0].ve()).todos, (await quatro[0].conta()).pontos], [false, 40])

  const cinco = await sala(5)
  for (const p of cinco.slice(0, 4)) assert.equal((await p.faz('queimar', { i: 0, done: true })).todos, false)
  let s = await cinco[4].faz('queimar', { i: 0, done: true })
  assert.deepEqual([s.todos, s.meus.premioPago], [true, true])
  for (const p of cinco) assert.equal((await p.conta()).pontos, 55)
  await cinco[4].faz('queimar', { i: 0, done: false })
  s = await cinco[4].faz('queimar', { i: 0, done: true })
  assert.deepEqual([s.todos, (await cinco[4].conta()).pontos], [true, 55])

  // quem senta depois não tira o prêmio, e só entra nele quando fizer a sua
  const nova = await pessoa(cinco[0].codigo, CORES[5])
  assert.deepEqual([(await nova.ve()).todos, (await nova.conta()).pontos], [true, 30])
})

test('quatro que fizeram e um recém-chegado parado não valem prêmio', async () => {
  dia(10)
  const quatro = await sala(4)
  for (const p of quatro) await p.faz('queimar', { i: 0, done: true })
  await pessoa(quatro[0].codigo, CORES[4])
  const s = await quatro[0].faz('queimar', { i: 1, done: true })
  assert.deepEqual([s.todos, (await quatro[0].conta()).pontos], [false, 50])
})

test.after(() => { mock.timers.reset(); servidor.close(); servidor.closeAllConnections() })
