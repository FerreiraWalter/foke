// Abre o app com salas com gente de mentira, de 3, 6, 7, 8, 9 e 10 pessoas, só para ver como fica.
//   node scripts/simular-salas.mjs     http://localhost:5174/entrar já abre com a conta abaixo
//   node scripts/simular-salas.mjs 5175 127.0.0.1     outra ao lado: com outro endereço, uma não tira a conta da outra
// Tem servidor e pasta próprios, refeitos a cada vez: não toca na pasta data.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [PORTA = 5174, ONDE = 'localhost'] = process.argv.slice(2)
const EU = { usuario: 'walter', senha: 'simulacao' }
const DIR = join(tmpdir(), `foke-simulacao-${PORTA}`)
rmSync(DIR, { recursive: true, force: true })
mkdirSync(DIR, { recursive: true })
process.env.FOKE_DATA = DIR
const { criarConta, lerConta, salvarContas } = await import('../server/contas.js')
const { hojeEm, voltar } = await import('../server/dias.js')

const TZ = 'America/Sao_Paulo', hoje = hojeEm(TZ)
const faz = (icone, texto) => ({ icone, texto })
// seguidos: dias seguidos até ontem · hoje: quantas já fez em cada sala
const GENTE = [
  { ...EU, cor: 'cobalto', seguidos: 16, recado: '', visual: { olhos: 'grande', boca: 'sorriso', cabeca: 'touca', fundo: 'cidade' }, picks: [faz('treino', 'Treinar'), faz('ler', 'Ler 5 páginas'), faz('dormir', 'Dormir antes das 23h')] },
  { usuario: 'rafa', cor: 'ferrugem', seguidos: 31, recado: 'pizza depois do treino', visual: { olhos: 'grande', boca: 'nenhuma', corpo: 'verde', rosto: 'bandanaazul', roupa: 'casco', fundo: 'esgoto' }, picks: [faz('treino', 'Treinar'), faz('agua', 'Beber 2 L de água'), faz('cachorro', 'Passear com o cachorro')] },
  { usuario: 'bia', cor: 'ambar', seguidos: 9, recado: 'faltam 2 esferas', visual: { olhos: 'fenda', boca: 'reta', roupa: 'kimono', cabeca: 'dourado', fundo: 'dragao' }, picks: [faz('ler', 'Ler 10 páginas'), faz('musica', 'Tocar violão'), faz('dormir', 'Dormir antes das 23h')] },
  { usuario: 'caio', cor: 'magenta', seguidos: 2, recado: 'só mais um macarrão', visual: { olhos: 'furo', boca: 'sorriso', roupa: 'nuvem', cabeca: 'ninja', fundo: 'lamen' }, picks: [faz('cozinhar', 'Cozinhar em casa'), faz('idioma', 'Estudar japonês'), faz('arrumar', 'Arrumar o quarto')] },
  { usuario: 'larissa_souza', cor: 'turquesa', seguidos: 58, recado: 'volto às 20h', visual: { olhos: 'cilios', boca: 'batom', fundo: 'calcadao' }, picks: [faz('bici', 'Pedalar'), faz('fruta', 'Comer fruta'), faz('semtela', 'Uma hora sem tela')] },
  { usuario: 'duda', cor: 'violeta', seguidos: 0, recado: '', visual: { olhos: 'cansado', boca: 'torta', fundo: 'lava' }, picks: [faz('codigo', 'Programar 1 hora'), faz('andar', 'Andar'), faz('banho', 'Banho gelado')], parada: true },
  { usuario: 'enzo', cor: 'limao', seguidos: 4, recado: 'hoje eu passo todo mundo', visual: { olhos: 'bravo', boca: 'dentes', cabeca: 'coroa' }, picks: [faz('treino', 'Futebol'), faz('estudar', 'Estudar 1 hora'), faz('dente', 'Fio dental')] },
  { usuario: 'fernanda', cor: 'osso', seguidos: 12, recado: 'lendo, já volto', visual: { olhos: 'delineado', boca: 'gloss', fundo: 'listra' }, picks: [faz('desenhar', 'Desenhar'), faz('planta', 'Regar as plantas'), faz('respirar', 'Alongar')] },
  { usuario: 'gui', cor: 'aco', seguidos: 1, recado: '', visual: { olhos: 'risco', boca: 'torta' }, picks: [faz('dinheiro', 'Anotar gastos'), faz('ligar', 'Ligar pra mãe'), faz('andar', 'Andar')] },
  { usuario: 'helena', cor: 'musgo', seguidos: 23, recado: 'cadê vocês', visual: { olhos: 'piscada', boca: 'lingua', cabeca: 'touca' }, picks: [faz('rezar', 'Rezar'), faz('ler', 'Ler 5 páginas'), faz('agua', 'Beber 2 L de água')] },
]
const SALAS = [
  { codigo: 'TRES3', nome: 'Três', quem: 3, hoje: [0, 2, 1] },
  { codigo: 'SEIS6', nome: 'Seis', quem: 6, hoje: [0, 2, 3, 1, 1, 0] },
  { codigo: 'SETE7', nome: 'Sete', quem: 7, hoje: [1, 3, 2, 1, 3, 2, 2] },
  { codigo: 'QITQ8', nome: 'Oito, só falta você', quem: 8, hoje: [0, 3, 1, 2, 3, 1, 2, 1] },
  { codigo: 'NQVE9', nome: 'Nove', quem: 9, hoje: [2, 1, 3, 2, 3, 2, 1, 3, 2] },
  { codigo: 'DEZZ2', nome: 'Dez', quem: 10, hoje: [0, 1, 3, 2, 3, 0, 1, 2, 0, 3] },
]

const vezes = (n, f) => Array.from({ length: n }, (_, i) => f(i))
/** Quantas a pessoa fez há `n` dias: a sequência dela e, antes disso, uns dias soltos. */
const fezHa = (g, i, n) => (n <= g.seguidos ? 1 + ((n * 5 + i * 3) % 3) : n === g.seguidos + 1 || n > 70 ? 0 : (n * 7 + i * 11) % 4)

for (const [i, g] of GENTE.entries()) {
  const tem = Object.entries(g.visual).filter(([k]) => k !== 'olhos' && k !== 'boca').map(([, v]) => v)
  const visual = { corpo: null, cabeca: null, rosto: null, pescoco: null, roupa: null, fundo: null, ...g.visual }
  g.conta = await criarConta({ usuario: g.usuario, senha: g.senha ?? 'simulacao' }, { visual, pontos: 80, tem, feitos: {} }, 'simulacao')
  const { feitos } = lerConta(g.conta)
  for (let n = 1; n <= 90; n++) if (fezHa(g, i, n)) feitos[voltar(hoje, n)] = fezHa(g, i, n)
  const agora = Math.max(...SALAS.map((s) => s.hoje[i] ?? 0))
  if (agora) feitos[hoje] = agora
}
salvarContas()

const picksCom = (g, n) => g.picks.map((p, k) => ({ ...p, done: k < n }))
const salas = {}
for (const s of SALAS) {
  const pessoas = GENTE.slice(0, s.quem).map((g, i) => ({ id: `${s.codigo}${i}`.toLowerCase(), chave: `chave-${s.codigo}-${i}`, conta: g.conta, nome: g.usuario, cor: g.cor, recado: g.recado, naConta: true, ultimas: g.picks }))
  const dias = {}
  for (let n = 20; n >= 0; n--) {
    const feitas = (i) => (n ? fezHa(GENTE[i], i, n) : s.hoje[i])
    dias[voltar(hoje, n)] = { fogo: Object.fromEntries(pessoas.map((p, i) => [p.id, { cor: p.cor, picks: picksCom(GENTE[i], feitas(i)) }])), chamados: {}, visitas: [], aceso: pessoas.every((_, i) => feitas(i)) }
  }
  salas[s.codigo] = { codigo: s.codigo, nome: s.nome, tz: TZ, criada: voltar(hoje, 20), pessoas, dias }
}
writeFileSync(join(DIR, 'salas.json'), JSON.stringify(salas))

const { createServer } = await import('vite')
const BASE = `http://${ONDE}:${PORTA}`
// entra sem digitar a senha: só existe aqui, na simulação
const entrar = async (req, res) => {
  const r = await fetch(`${BASE}/api/conta/entrar`, { method: 'POST', body: JSON.stringify(EU) })
  res.writeHead(302, { Location: '/', 'Set-Cookie': r.headers.getSetCookie() }).end()
}
await (await createServer({
  plugins: [{ name: 'simulacao-entrar', configureServer: (s) => void s.middlewares.use('/entrar', entrar) }],
  // sem recarregar quando um arquivo muda: não atrapalha quem está testando
  server: { host: ONDE, port: +PORTA, strictPort: true, hmr: false, watch: null },
})).listen()
const pedir = (codigo, acao, p, dados) => fetch(`${BASE}/api/salas/${codigo}/${acao}`, { method: 'POST', body: JSON.stringify({ ...dados, id: p.id, chave: p.chave }) }).then((r) => r.json())

// a foto do dia de alguns
const fotos = ['poltrona', 'janela', 'panela', 'livro', 'violao'].map((f) => 'data:image/jpeg;base64,' + readFileSync(new URL(`./fotos/${f}.jpg`, import.meta.url), 'base64'))
for (const { codigo, pessoas } of Object.values(salas)) {
  const mandam = pessoas.slice(1).filter((_, i) => i % 4 !== 3)
  for (const [i, p] of mandam.entries()) await pedir(codigo, 'foto', p, { foto: fotos[i % fotos.length] })
  for (const p of mandam) for (const outra of mandam.slice(0, 3)) if (p !== outra) await pedir(codigo, 'curtir', p, { para: outra.id, sim: true })
}
console.log(`Simulação em ${BASE}/entrar\n` + SALAS.map((s) => `  ${s.quem} pessoas: ${BASE}/s/${s.codigo}`).join('\n'))

// de tempos em tempos alguém conclui mais uma, nas salas de 6 e de 10
setInterval(async () => {
  try {
    const { codigo, pessoas } = salas[Math.random() < 0.5 ? 'SEIS6' : 'DEZZ2']
    const agora = await fetch(`${BASE}/api/salas/${codigo}`).then((r) => r.json())
    const podem = pessoas.filter((p, i) => i && !GENTE[i].parada && agora.pessoas.find((x) => x.id === p.id)?.picks.some((x) => !x.done))
    const p = podem[Math.floor(Math.random() * podem.length)]
    if (p) await pedir(codigo, 'queimar', p, { i: agora.pessoas.find((x) => x.id === p.id).picks.findIndex((x) => !x.done), done: true })
  } catch { /* o servidor está recarregando */ }
}, 15_000)
