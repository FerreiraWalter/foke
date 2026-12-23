// Enche uma sala com três pessoas de mentira, só para ver como fica. Só para o computador de quem desenvolve.
//   node scripts/simular.mjs CODIGO          coloca as três (se ainda não estão) e deixa elas mexendo na sala
//   node scripts/simular.mjs CODIGO --tirar  tira as três
import { randomBytes } from 'node:crypto'
import { copyFileSync, existsSync, readFileSync, renameSync, utimesSync, writeFileSync } from 'node:fs'
import { CORES } from '../shared/loja.js'

const [codigo, opcao] = process.argv.slice(2)
if (!codigo) { console.log('Diga o código da sala: node scripts/simular.mjs K7F2M'); process.exit(1) }
const BASE = process.env.FOKE_URL || 'http://localhost:5173'
const SALAS = 'data/salas.json', QUEM = 'data/simulados.json'
const espera = (s) => new Promise((r) => setTimeout(r, s * 1000))
const entre = (a, b) => a + Math.random() * (b - a)
const um = (lista) => lista[Math.floor(Math.random() * lista.length)]
const foto = (n) => 'data:image/jpeg;base64,' + readFileSync(new URL(`./fotos/${n}.jpg`, import.meta.url), 'base64')

const GENTE = [
  {
    nome: 'Rafa', cor: 'cobalto', recado: 'pizza depois do treino', casa: 'poltrona',
    visual: { olhos: 'grande', boca: 'nenhuma', corpo: 'verde', rosto: 'bandanaazul', pescoco: 'casco', cabeca: null, fundo: 'esgoto' },
    picks: [{ icone: 'treino', texto: 'Treinar' }, { icone: 'agua', texto: 'Beber 2 L de água' }, { icone: 'cachorro', texto: 'Passear com o cachorro' }],
    provas: [{ texto: '40 min de perna, amanhã não ando' }, null, { texto: 'ele que me passeou' }],
    recados: ['pizza depois do treino', 'alguém viu meu skate?', 'hoje eu passo todo mundo'],
  },
  {
    nome: 'Bia', cor: 'ambar', recado: 'faltam 2 esferas', casa: 'janela',
    visual: { olhos: 'fenda', boca: 'reta', corpo: null, rosto: null, pescoco: 'kimono', cabeca: 'dourado', fundo: 'dragao' },
    picks: [{ icone: 'ler', texto: 'Ler 10 páginas' }, { icone: 'musica', texto: 'Tocar violão' }, { icone: 'dormir', texto: 'Dormir antes das 23h' }],
    provas: [{ foto: 'livro' }, { foto: 'violao' }, null],
    recados: ['faltam 2 esferas', 'lendo, já volto', 'esse primeiro lugar é meu'],
  },
  {
    nome: 'Caio', cor: 'magenta', recado: 'só mais um macarrão', casa: 'panela', trocaFundo: ['lamen', 'lava'],
    visual: { olhos: 'furo', boca: 'sorriso', corpo: null, rosto: null, pescoco: 'nuvem', cabeca: 'ninja', fundo: 'lamen' },
    picks: [{ icone: 'cozinhar', texto: 'Cozinhar em casa' }, { icone: 'idioma', texto: 'Estudar japonês' }, { icone: 'arrumar', texto: 'Arrumar o quarto' }],
    provas: [{ foto: 'panela' }, { texto: 'aprendi 5 kanji e esqueci 4' }, null],
    recados: ['só mais um macarrão', 'quarto: em obras', 'cadê vocês'],
  },
]

async function pedir(caminho, corpo) {
  const r = await fetch(`${BASE}/api/salas/${codigo}${caminho}`, corpo && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
  const d = await r.json()
  if (!r.ok) throw new Error(d.erro)
  return d
}
const ler = (arq) => (existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : {})
const gravar = (arq, v) => { writeFileSync(arq + '.sim', JSON.stringify(v)); renameSync(arq + '.sim', arq) }

let contas = ler(QUEM)[codigo] ?? []
let sala = await pedir('')

if (opcao === '--tirar') {
  for (const c of contas) await pedir('/sair', { id: c.id, chave: c.chave }).then(() => console.log(`${c.nome} saiu`), (e) => console.log(`${c.nome}: ${e.message}`))
  const todos = ler(QUEM); delete todos[codigo]; gravar(QUEM, todos)
  process.exit()
}

// roupas e fundos são caros demais para quem acabou de entrar: elas já chegam vestidas
const faltam = GENTE.filter((g) => !sala.pessoas.some((p) => contas.some((c) => c.id === p.id && c.nome === g.nome)))
if (faltam.length) {
  if (sala.pessoas.length + faltam.length > 5) { console.log('Não cabe todo mundo nessa sala.'); process.exit(1) }
  contas = contas.filter((c) => !faltam.some((g) => g.nome === c.nome))
  copyFileSync(SALAS, SALAS + '.antes-da-simulacao')
  const tudo = ler(SALAS), s = tudo[codigo]
  for (const g of faltam) {
    const usadas = s.pessoas.map((p) => p.cor), cor = usadas.includes(g.cor) ? Object.keys(CORES).find((c) => !usadas.includes(c)) : g.cor
    const tem = [...new Set([...Object.entries(g.visual).filter(([k, v]) => v && k !== 'olhos' && k !== 'boca').map(([, v]) => v), ...(g.trocaFundo ?? [])])]
    const p = { id: randomBytes(6).toString('hex'), chave: randomBytes(18).toString('base64url'), nome: g.nome, cor, recado: g.recado, pontos: 120, tem, visual: g.visual }
    s.pessoas.push(p)
    if (s.dias[sala.hoje]?.aceso) s.dias[sala.hoje].visitas.push(p.id)
    contas.push({ nome: g.nome, id: p.id, chave: p.chave })
  }
  gravar(SALAS, tudo)
  gravar(QUEM, { ...ler(QUEM), [codigo]: contas })
  utimesSync('server/api.js', new Date(), new Date()) // o Vite recarrega o servidor e lê o arquivo de novo
  for (let k = 0; k < 20; k++) {
    await espera(0.5)
    sala = await pedir('').catch(() => sala)
    if (contas.every((c) => sala.pessoas.some((p) => p.id === c.id))) break
  }
  if (!contas.every((c) => sala.pessoas.some((p) => p.id === c.id))) { console.log('O servidor não recarregou. Rode npm run dev de novo e repita.'); process.exit(1) }
}
console.log(`Simulando em ${BASE}/s/${codigo}`)

const eu = (c) => sala.pessoas.find((p) => p.id === c.id)
const agir = async (c, acao, dados = {}) => { sala = await pedir('/' + acao, { ...dados, id: c.id, chave: c.chave }); console.log(`${c.nome}: ${acao}`) }

async function concluir(c, g) {
  const i = um(eu(c).picks.map((p, k) => (p.done ? -1 : k)).filter((k) => k >= 0))
  await agir(c, 'queimar', { i, done: true })
  const prova = g.provas[g.picks.findIndex((x) => x.texto === eu(c).picks[i].texto)]
  if (prova) { await espera(entre(2, 4)); await agir(c, 'prova', { i, texto: prova.texto ?? '', ...(prova.foto && { foto: foto(prova.foto) }) }) }
}

/** Uma coisa por vez, como gente: escolhe, faz, mostra, manda foto, gosta da dos outros. */
async function passo(c, g, vistos) {
  const p = eu(c)
  if (!p) return false
  if (!p.picks) return agir(c, 'escolher', { picks: g.picks })
  const feitas = p.picks.filter((x) => x.done).length
  if (p.chamados.length > (vistos.chamados ?? 0)) { // alguém chamou: vai lá e faz
    vistos.chamados = p.chamados.length
    if (feitas < 3) return concluir(c, g)
  }
  const nova = p.fotoDoDia && sala.pessoas.find((x) => x !== p && x.fotoDoDia && !x.fotoDoDia.fogos.includes(p.id) && !vistos['f' + x.fotoDoDia.id])
  if (nova) { vistos['f' + nova.fotoDoDia.id] = 1; return agir(c, 'curtir', { para: nova.id, sim: true }) }
  if (!p.fotoDoDia && feitas) return agir(c, 'foto', { foto: foto(g.casa) })
  const parado = sala.pessoas.find((x) => !contas.some((y) => y.id === x.id) && !x.picks?.some((y) => y.done) && !x.chamados.includes(p.id))
  if (parado && Math.random() < 0.3) return agir(c, 'chamar', { para: parado.id })
  const dado = Math.random()
  if (feitas < 3 && dado < 0.6) return concluir(c, g)
  if (dado < 0.75) return agir(c, 'recado', { texto: um(g.recados.filter((r) => r !== p.recado)) })
  if (g.trocaFundo && dado < 0.9) return agir(c, 'visual', { visual: { ...p.visual, fundo: g.trocaFundo.find((f) => f !== p.visual.fundo) } })
  // volta atrás numa, para o placar continuar se mexendo
  if (feitas === 3) return agir(c, 'queimar', { i: Math.floor(entre(0, 3)), done: false })
}

const memoria = new Map(contas.map((c) => [c.id, {}]))
for (let vez = 0; ; vez++) {
  const c = contas[vez % contas.length], g = GENTE.find((x) => x.nome === c.nome)
  try {
    sala = await pedir('')
    if (!contas.some(eu)) { console.log('Elas não estão mais na sala.'); break }
    await passo(c, g, memoria.get(c.id))
  } catch (e) { console.log(e.message) }
  await espera(vez < 12 ? entre(1.500, 3) : entre(4, 8))
}
