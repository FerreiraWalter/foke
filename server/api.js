import { randomBytes, randomInt } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { BOCAS, CORES, ITENS, LUGARES, MAX_PESSOAS, OLHOS, PONTOS, temItem } from '../shared/loja.js'
import { temaDe } from '../shared/fotos.js'
import { placarDe } from '../shared/placar.js'
import { depois, desligar, ligar, mandarTeste, pontual, quer, retrato, TIPOS } from './avisos.js'
import { abrirSessao, conferirSenha, criarConta, Erro, fecharSessao, ipDe, lerConta, quemE, salvarContas, todasAsContas } from './contas.js'
import { hojeEm, lerDias, queimadas, todosFizeram, voltar } from './dias.js'
import { chavePublica } from './push.js'

const MAX_SALAS = 20 // por conta
const PICKS = 3
const FOTO_MAX = 1_000_000 // bytes, depois que o aparelho já reduziu
// sem 0/O e 1/I/L, que confundem na hora de ditar
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ'
const NUMEROS = '23456789'

// ---------- armazenamento: um JSON em disco ----------
const DIR = process.env.FOKE_DATA || join(process.cwd(), 'data')
const ARQ = join(DIR, 'salas.json')
const salas = new Map(existsSync(ARQ) ? Object.entries(JSON.parse(readFileSync(ARQ, 'utf8'))) : [])

function salvar() {
  mkdirSync(DIR, { recursive: true })
  writeFileSync(ARQ + '.tmp', JSON.stringify(Object.fromEntries(salas)))
  renameSync(ARQ + '.tmp', ARQ)
}

// ---------- provas: foto ou texto de uma atividade feita, só até o fim do dia ----------
const FOTOS = join(DIR, 'provas')
function lerFoto(dado) {
  const [, b64] = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(dado) ?? []
  const bytes = Buffer.from(b64 ?? '', 'base64')
  if (bytes.length < 4 || bytes.readUIntBE(0, 3) !== 0xffd8ff) throw new Erro(400, 'Não deu para ler essa foto. Tente outra.')
  if (bytes.length > FOTO_MAX) throw new Erro(413, 'Essa foto é grande demais.')
  return bytes
}
function gravarFoto(bytes) {
  const nome = randomBytes(12).toString('hex') + '.jpg'
  mkdirSync(FOTOS, { recursive: true })
  writeFileSync(join(FOTOS, nome), bytes)
  return nome
}
function largarProva(pick) {
  if (pick.prova?.foto) rmSync(join(FOTOS, pick.prova.foto), { force: true })
  delete pick.prova
}
const picksDe = (dia) => Object.values(dia.fogo).flatMap((e) => e.picks)

// ---------- foto do dia: a mesma para a sala toda; só vê as outras quem mandou a sua ----------
// dia.foto = { tema, fotos: { pessoa: { id, foto, fogos } } }
function largarFotoDoDia(dia, id) {
  const f = dia.foto?.fotos[id]
  if (!f) return
  rmSync(join(FOTOS, f.foto), { force: true })
  delete dia.foto.fotos[id]
}
function pagarFotos(sala, dia, data) {
  if (!dia.foto) return
  const { fotos } = dia.foto
  const todos = sala.pessoas.length > 1 && sala.pessoas.every((p) => fotos[p.id])
  for (const p of sala.pessoas) {
    if (fotos[p.id]) pagarUma(p, data, 'foto', PONTOS.fotoDoDia)
    if (todos) pagarUma(p, data, 'fotos', PONTOS.fotoDeTodos)
  }
}

/** Apaga o que é de dias passados e qualquer arquivo que ficou sem dono. */
export function faxina() {
  let mudou = false
  const emUso = new Set()
  for (const sala of salas.values()) {
    const hoje = hojeEm(sala.tz)
    for (const [data, dia] of Object.entries(sala.dias)) {
      for (const pick of picksDe(dia)) {
        if (!pick.prova) continue
        if (data < hoje) { largarProva(pick); mudou = true } else if (pick.prova.foto) emUso.add(pick.prova.foto)
      }
      if (data < hoje && dia.avisados) { delete dia.avisados; mudou = true }
      if (!dia.foto) continue
      if (data < hoje) { delete dia.foto; mudou = true } else for (const f of Object.values(dia.foto.fotos)) emUso.add(f.foto)
    }
  }
  if (existsSync(FOTOS)) for (const f of readdirSync(FOTOS)) if (!emUso.has(f)) rmSync(join(FOTOS, f), { force: true })
  if (mudou) salvar()
}

// ---------- regras ----------
const diaDe = (sala, data) => (sala.dias[data] ??= { fogo: {}, chamados: {}, visitas: [], aceso: false })

/** As atividades são as mesmas de um dia para o outro: quem já escolheu uma vez começa o dia com elas por fazer. */
const picksDeHoje = (dia, p) => dia?.fogo[p.id]?.picks ?? p.ultimas?.map((x) => ({ ...x, done: false })) ?? null
function repetir(dia, p) {
  if (!dia.fogo[p.id] && p.ultimas) dia.fogo[p.id] = { cor: p.cor, picks: picksDeHoje(dia, p) }
}

// dia.aceso: cada pessoa da roda queimou pelo menos uma. Só vale para o prêmio da sala; a sequência é de cada um.
// Quem senta depois do fogo aceso não apaga o que já estava valendo.
function conferir(sala, dia) {
  const contam = sala.pessoas.filter((p) => !dia.visitas.includes(p.id))
  dia.aceso = contam.length > 0 && contam.every((p) => queimadas(dia.fogo[p.id]) > 0)
}

// ---------- moedas: são da conta, as mesmas em todas as salas ----------
/** Onde ficam as moedas, os itens e o boneco. Quem ainda não tem conta guarda na própria sala. */
const dono = (p) => (p.conta && lerConta(p.conta)) || p

/** O que já foi pago em cada dia. É um só por conta: estar em mais salas não rende mais moedas. */
function ganhosDe(d, data) {
  d.ganhos ??= {}
  const g = (d.ganhos[data] ??= { atividades: 0, fogo: false, foto: false, fotos: false })
  for (const velho of Object.keys(d.ganhos).sort().slice(0, -4)) delete d.ganhos[velho]
  return g
}
function pagarUma(p, data, qual, moedas) {
  const d = dono(p)
  const g = ganhosDe(d, data)
  if (g[qual]) return
  g[qual] = true
  d.pontos += moedas
}

// Paga até 3 atividades por dia, contando a sala em que a pessoa fez mais. Desmarcar e marcar não paga de novo.
// O prêmio de todos precisa de 5 pessoas que fizeram. Também é um por dia por conta, mesmo com várias salas.
function pagar(sala, dia, data) {
  for (const p of sala.pessoas) {
    const n = queimadas(dia.fogo[p.id])
    if (!n) continue
    const d = dono(p)
    const g = ganhosDe(d, data)
    if (n > g.atividades) {
      d.pontos += (n - g.atividades) * PONTOS.porAtividade
      g.atividades = n
    }
    if (todosFizeram(dia)) pagarUma(p, data, 'fogo', PONTOS.todosFizeram)
  }
}

// ---------- dias feitos: conta.feitos = { data: quantas atividades }, da sala em que a pessoa fez mais ----------
/** Fica na conta para o histórico não sumir quando ela sai de uma sala. */
function anotarFeitos(eu, data, done) {
  const c = eu.conta && lerConta(eu.conta)
  if (!c) return
  c.feitos ??= {}
  let n = done ? c.feitos[data] ?? 0 : 0 // desmarcou: conta de novo
  for (const s of salas.values()) {
    const p = s.pessoas.find(naConta(eu.conta))
    if (p) n = Math.max(n, queimadas(s.dias[data]?.fogo[p.id]))
  }
  if (n) c.feitos[data] = n
  else delete c.feitos[data]
}
/** Os dias feitos de alguém da sala: os da conta ou, para quem ainda não tem uma, os desta sala. */
function feitosDe(sala, p) {
  const c = p.conta && lerConta(p.conta)
  if (c) return c.feitos ?? {}
  const daSala = {}
  lembrarFeitos(daSala, sala, p)
  return daSala.feitos
}
function lembrarFeitos(c, sala, p) {
  let mudou = !c.feitos
  c.feitos ??= {}
  for (const [data, dia] of Object.entries(sala.dias)) {
    const n = queimadas(dia.fogo[p.id])
    if (n > (c.feitos[data] ?? 0)) { c.feitos[data] = n; mudou = true }
  }
  return mudou
}

// ---------- antes, moedas e itens eram de cada sala ----------
function lembrarGanhos(d, sala, p) {
  for (const data of Object.keys(sala.dias).sort().slice(-2)) {
    const dia = sala.dias[data]
    const g = ganhosDe(d, data)
    g.atividades = Math.max(g.atividades, dia.pagos?.[p.id] ?? 0)
    g.fogo ||= !!dia.bonus?.includes(p.id)
    g.foto ||= !!dia.foto?.pagos?.includes(p.id)
    g.fotos ||= !!dia.foto?.bonus?.includes(p.id)
  }
}
/** Leva o que a pessoa tinha na sala para a conta: todos os itens e o maior saldo. O antigo fica no arquivo, sem uso. */
function levarParaConta(sala, p) {
  const c = lerConta(p.conta)
  if (!c) return false
  const lembrou = lembrarFeitos(c, sala, p)
  if (p.naConta) return lembrou
  p.naConta = true
  if (p.tem) {
    c.tem = [...new Set([...(c.tem ?? []), ...p.tem])]
    c.pontos = Math.max(c.pontos ?? 0, p.pontos)
  }
  lembrarGanhos(c, sala, p)
  return true
}
/** As roupas já foram da aba Pescoço: quem estava vestido continua, no lugar novo. */
function separarRoupa(visual) {
  if (ITENS[visual?.pescoco]?.lugar !== 'roupa') return false
  Object.assign(visual, { roupa: visual.pescoco, pescoco: null })
  return true
}
/** Boca que saiu da loja vira a reta. */
function trocarBoca(visual) {
  if (!visual?.boca || BOCAS.includes(visual.boca)) return false
  visual.boca = 'reta'
  return true
}
function migrar() {
  let mudou = false
  for (const { visual } of [...todasAsContas(), ...[...salas.values()].flatMap((s) => s.pessoas)]) mudou = [separarRoupa(visual), trocarBoca(visual)].some(Boolean) || mudou
  for (const sala of salas.values()) for (const p of sala.pessoas) {
    if (p.conta) mudou = levarParaConta(sala, p) || mudou
    else if (!p.ganhos) { lembrarGanhos(p, sala, p); mudou = true }
  }
  for (const c of todasAsContas()) if (!c.tem) { c.tem = []; c.pontos ??= PONTOS.inicio; mudou = true } else c.pontos ??= PONTOS.inicio
  if (mudou) { salvar(); salvarContas() }
}

// ---------- admin: quem está na sala há mais tempo. Começa com quem criou e passa adiante quando ele sai ----------
const adminDe = (sala) => sala.pessoas[0]
function exigirAdmin(sala, eu) {
  if (adminDe(sala) !== eu) throw new Erro(403, 'Só o admin da sala pode fazer isso.')
}
const foiRemovido = (sala, chave) => !!chave && !!sala.removidos?.some((r) => r.conta === chave)

/** A sala como essa conta pode ver. Sala privada, ou de onde a pessoa foi removida, não mostra nada a quem é de fora. */
function verComo(sala, chave, eu = chave && sala.pessoas.find(naConta(chave)), base = () => verSala(sala)) {
  if (!eu) {
    const fechada = foiRemovido(sala, chave) ? 'removido' : sala.privada ? 'privada' : null
    if (fechada) return { codigo: sala.codigo, nome: '', fechada, pessoas: [] }
  }
  if (!eu) return base()
  return { ...base(), meus: meusDias(sala, eu), ...(eu === adminDe(sala) && { removidos: (sala.removidos ?? []).map((r) => r.nome) }) }
}

/** A sequência, a lenha e a semana de quem está olhando. */
function meusDias(sala, eu) {
  const hoje = hojeEm(sala.tz)
  const feitos = feitosDe(sala, eu)
  const { seguidos, lenha, parte, salvos } = lerDias(feitos, hoje)
  return {
    seguidos,
    aceso: !!feitos[hoje],
    lenha: { tem: lenha, parte },
    salvouOntem: salvos.has(voltar(hoje, 1)),
    semana: [6, 5, 4, 3, 2, 1, 0].map((n) => voltar(hoje, n)).map((data) => ({ data, fez: !!feitos[data], salvo: salvos.has(data) })),
    premioPago: !!dono(eu).ganhos?.[hoje]?.fogo,
  }
}

const diasDe = (feitos, hoje) => ({ seguidos: lerDias(feitos, hoje).seguidos, fezHoje: !!feitos[hoje] })

function verSala(sala) {
  const hoje = hojeEm(sala.tz)
  const dia = sala.dias[hoje]
  const historico = []
  for (let i = 1; i <= 14; i++) {
    const data = voltar(hoje, i)
    if (data < sala.criada) break
    const d = sala.dias[data]
    historico.push({
      data,
      chamas: d ? Object.values(d.fogo).map((e) => ({ cor: e.cor, n: queimadas(e) })) : [],
    })
  }
  return {
    codigo: sala.codigo,
    nome: sala.nome ?? '',
    privada: !!sala.privada,
    admin: adminDe(sala)?.id ?? null,
    hoje,
    todos: todosFizeram(dia),
    historico,
    tema: dia?.foto?.tema ?? temaDe(sala.codigo, hoje),
    placar: placarDe(sala, hoje),
    pessoas: sala.pessoas.map((p) => ({
      ...diasDe(feitosDe(sala, p), hoje),
      id: p.id,
      nome: p.nome,
      cor: p.cor,
      // daqui sai só que existe uma prova; o conteúdo é pedido à parte, por quem é da sala
      picks: picksDeHoje(dia, p)?.map(({ prova, ...x }) => ({ ...x, prova: prova ? { id: prova.id, foto: !!prova.foto } : null })) ?? null,
      fotoDoDia: dia?.foto?.fotos[p.id] ? { id: dia.foto.fotos[p.id].id, fogos: dia.foto.fotos[p.id].fogos } : null,
      chamados: dia?.chamados[p.id] ?? [],
      pedidos: dia?.foto?.pedidos?.[p.id] ?? [],
      visual: dono(p).visual,
      recado: p.recado,
      pontos: dono(p).pontos,
      tem: dono(p).tem,
      fotoPaga: !!dono(p).ganhos?.[hoje]?.foto,
    })),
  }
}

// ---------- tempo real ----------
const ouvintes = new Map()
function avisar(sala) {
  let v
  const base = () => (v ??= verSala(sala)) // é igual para todos: monta uma vez só
  for (const res of ouvintes.get(sala.codigo) ?? []) res.write(`data: ${JSON.stringify(verComo(sala, res.foke, undefined, base))}\n\n`)
}
/** Moedas, itens e boneco valem em todas as salas: avisa também as outras em que essas pessoas estão. */
function avisarTodas(sala) {
  const contas = new Set(sala.pessoas.map((p) => p.conta).filter(Boolean))
  for (const codigo of ouvintes.keys()) {
    const s = salas.get(codigo)
    if (s && (s === sala || s.pessoas.some((p) => contas.has(p.conta)))) avisar(s)
  }
}
/** O app solta o ao vivo quando sai da frente: quem está ouvindo está com a sala na tela. */
const olhando = (sala) => (p) => [...(ouvintes.get(sala.codigo) ?? [])].some((res) => res.foke === p.conta)
function ouvir(req, res, sala) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' })
  res.foke = quemE(req)?.chave
  res.write(`data: ${JSON.stringify(verComo(sala, res.foke))}\n\n`)
  const grupo = ouvintes.get(sala.codigo) ?? new Set()
  ouvintes.set(sala.codigo, grupo.add(res))
  const pulso = setInterval(() => res.write(': oi\n\n'), 25000)
  req.on('close', () => {
    clearInterval(pulso)
    grupo.delete(res)
    if (!grupo.size) ouvintes.delete(sala.codigo)
  })
}

// ---------- http ----------
const responder = (res, status, corpo) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(corpo))
}
async function lerCorpo(req, max = 8192) {
  const partes = []
  let total = 0
  for await (const p of req) {
    total += p.length
    if (total > max) throw new Erro(413, 'Mensagem grande demais.')
    partes.push(p)
  }
  try {
    const v = JSON.parse(Buffer.concat(partes).toString('utf8') || '{}')
    if (v && typeof v === 'object') return v
  } catch { /* cai no erro abaixo */ }
  throw new Erro(400, 'Não deu para ler o pedido.')
}

const texto = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')

function limparVisual(v, tem) {
  const limpo = {
    olhos: OLHOS.includes(v?.olhos) ? v.olhos : OLHOS[0],
    boca: BOCAS.includes(v?.boca) ? v.boca : BOCAS[0],
  }
  for (const l of LUGARES) limpo[l] = temItem(tem, v?.[l]) && ITENS[v[l]].lugar === l ? v[l] : null
  return limpo
}

/** Vestir e comprar. `d` é onde o boneco mora: a conta, ou a pessoa da sala que ainda não tem uma. */
const boneco = {
  visual(d, { visual }) {
    d.visual = limparVisual(visual, d.tem)
  },
  comprar(d, { item }) {
    if (typeof item !== 'string' || !Object.hasOwn(ITENS, item)) throw new Erro(400, 'Esse item não está na loja.')
    if (temItem(d.tem, item)) throw new Erro(409, 'Você já tem esse item.')
    const { preco, lugar } = ITENS[item]
    if (d.pontos < preco) throw new Erro(409, `Faltam ${preco - d.pontos} moedas para levar esse.`)
    d.pontos -= preco
    d.tem.push(item)
    d.visual = { ...d.visual, [lugar]: item }
  },
}

function novaPessoa(sala, conta, { cor }) {
  if ([...salas.values()].filter((s) => s.pessoas.some(naConta(conta.chave))).length >= MAX_SALAS) throw new Erro(409, `Você já está em ${MAX_SALAS} salas. Saia de uma antes.`)
  if (typeof cor !== 'string' || !Object.hasOwn(CORES, cor)) throw new Erro(400, 'Escolha uma cor para o seu fogo.')
  if (sala.pessoas.length >= MAX_PESSOAS) throw new Erro(409, `Essa roda já tem ${MAX_PESSOAS} pessoas.`)
  if (sala.pessoas.some((p) => p.cor === cor)) throw new Erro(409, 'Alguém acabou de pegar essa cor. Escolha outra.')
  const pessoa = {
    id: randomBytes(6).toString('hex'),
    chave: randomBytes(18).toString('base64url'),
    conta: conta.chave, nome: conta.usuario, cor, recado: '', naConta: true,
  }
  sala.pessoas.push(pessoa)
  return pessoa
}

// ---------- contas ----------
const naConta = (chave) => (p) => p.conta === chave

function verConta(chave) {
  const { usuario, visual, pontos, tem, feitos = {} } = lerConta(chave)
  const minhas = []
  let fuso = 'America/Sao_Paulo'
  for (const sala of salas.values()) {
    const eu = sala.pessoas.find(naConta(chave))
    if (!eu) continue
    fuso = sala.tz
    const hoje = hojeEm(sala.tz)
    const dia = sala.dias[hoje]
    minhas.push({
      codigo: sala.codigo,
      nome: sala.nome ?? '',
      id: eu.id,
      chave: eu.chave,
      fizeram: sala.pessoas.filter((p) => queimadas(dia?.fogo[p.id])).length,
      chamas: sala.pessoas.map((p) => ({ cor: p.cor, n: queimadas(dia?.fogo[p.id]) })),
      pessoas: sala.pessoas.filter((p) => p !== eu).map((p) => p.nome),
    })
  }
  return { usuario, visual, pontos, tem, feitos, ...diasDe(feitos, hojeEm(fuso)), salas: minhas }
}

/** Salas de antes do login: o aparelho mostra a chave que tinha e a pessoa passa a ser da conta. */
function juntarSalas(chave, antigas) {
  let mudou = false, itens = -1
  for (const a of Array.isArray(antigas) ? antigas.slice(0, 50) : []) {
    const sala = salas.get(a?.codigo)
    const p = sala?.pessoas.find((x) => x.id === a.id && x.chave === a.chave)
    if (!p || p.conta || sala.pessoas.some(naConta(chave))) continue
    p.conta = chave
    // o perfil fica com o boneco mais equipado
    if (p.tem.length > itens) { itens = p.tem.length; lerConta(chave).visual = p.visual }
    levarParaConta(sala, p)
    mudou = true
  }
  if (mudou) salvar()
}

async function rotaConta(req, res, acao) {
  const conta = quemE(req)
  if (req.method === 'GET' && !acao) return responder(res, 200, { conta: conta && verConta(conta.chave) })
  if (req.method !== 'POST') throw new Erro(405, 'Não existe.')
  const corpo = await lerCorpo(req)
  if (acao === 'sair') {
    if (conta && typeof corpo.aparelho === 'string') desligar(corpo.aparelho)
    fecharSessao(req, res)
    salvarContas()
    return responder(res, 200, { conta: null })
  }
  if (Object.hasOwn(boneco, acao ?? '')) { // do perfil, sem sala
    const { chave } = exigirConta(req)
    boneco[acao](lerConta(chave), corpo)
    salvarContas()
    for (const codigo of ouvintes.keys()) if (salas.get(codigo)?.pessoas.some(naConta(chave))) avisar(salas.get(codigo))
    return responder(res, 200, { conta: verConta(chave) })
  }
  if (acao !== 'criar' && acao !== 'entrar') throw new Erro(404, 'Não existe.')
  const chave = acao === 'criar' ? await criarConta(corpo, { visual: limparVisual(corpo.visual, []), pontos: PONTOS.inicio, tem: [] }, ipDe(req)) : await conferirSenha(corpo, ipDe(req))
  juntarSalas(chave, corpo.salas)
  abrirSessao(req, res, chave)
  salvarContas()
  responder(res, acao === 'criar' ? 201 : 200, { conta: verConta(chave) })
}
function exigirConta(req) {
  const conta = quemE(req)
  if (!conta) throw new Erro(401, 'Entre na sua conta primeiro.')
  return conta
}

// ---------- avisos no celular ----------
async function rotaAvisos(req, res, acao) {
  const { chave } = exigirConta(req)
  const c = lerConta(chave)
  const ver = () => ({ chave: chavePublica, avisar: Object.fromEntries(TIPOS.map((t) => [t, quer(c, t)])) })
  if (req.method === 'GET' && !acao) return responder(res, 200, ver())
  if (req.method !== 'POST') throw new Erro(405, 'Não existe.')
  const corpo = await lerCorpo(req)
  if (acao === 'ligar') {
    const aparelho = ligar(chave, corpo.aparelho)
    if (!aparelho) throw new Erro(400, 'Este navegador não recebe avisos.')
    if (corpo.novo) mandarTeste(aparelho)
  } else if (acao === 'desligar') {
    if (typeof corpo.aparelho === 'string') desligar(corpo.aparelho)
  } else if (acao === 'escolher') {
    if (!TIPOS.includes(corpo.tipo)) throw new Erro(400, 'Esse aviso não existe.')
    c.avisar = { ...c.avisar, [corpo.tipo]: !!corpo.sim }
  } else throw new Erro(404, 'Não existe.')
  salvarContas()
  responder(res, 200, ver())
}

function novoCodigo() {
  const tudo = LETRAS + NUMEROS
  for (;;) {
    const c = Array.from({ length: 5 }, () => tudo[randomInt(tudo.length)]).join('')
    // sempre misturado: pelo menos uma letra e um número
    if (/\d/.test(c) && /[A-Z]/.test(c) && !salas.has(c)) return c
  }
}

/** Sair e ser removido fazem o mesmo com o dia. */
function tirar(sala, dia, eu) {
  sala.pessoas = sala.pessoas.filter((p) => p !== eu)
  dia.fogo[eu.id]?.picks.forEach(largarProva)
  delete dia.fogo[eu.id]
  if (!dia.aceso) conferir(sala, dia)
  pagar(sala, dia, hojeEm(sala.tz))
  largarFotoDoDia(dia, eu.id)
  for (const f of Object.values(dia.foto?.fotos ?? {})) f.fogos = f.fogos.filter((id) => id !== eu.id)
  pagarFotos(sala, dia, hojeEm(sala.tz))
}

const acoes = {
  // vale o dia todo. `de` diz qual das atuais foi editada: ela continua feita e com a prova.
  // As que saem levam a prova e os pontos embora; as moedas já pagas não voltam nem se repetem.
  escolher(sala, dia, eu, { picks }) {
    if (!Array.isArray(picks) || picks.length !== PICKS) throw new Erro(400, 'Escolha 3 atividades.')
    const limpos = picks.map((p) => ({
      icone: typeof p?.icone === 'string' && /^[a-z]{1,12}$/.test(p.icone) ? p.icone : 'fosforo',
      texto: texto(p?.texto, 28),
    }))
    if (limpos.some((p) => !p.texto)) throw new Erro(400, 'Uma das atividades está sem nome.')
    const antes = dia.fogo[eu.id]?.picks ?? []
    const ficam = new Set()
    const novos = limpos.map((p, i) => {
      const k = Number.isInteger(picks[i].de) ? picks[i].de : antes.findIndex((x) => x.texto === p.texto)
      if (!antes[k] || ficam.has(k)) return { ...p, done: false }
      ficam.add(k)
      return { ...antes[k], ...p }
    })
    antes.forEach((p, k) => { if (!ficam.has(k)) largarProva(p) })
    eu.ultimas = limpos
    dia.fogo[eu.id] = { cor: eu.cor, picks: novos }
    if (queimadas({ picks: novos }) < queimadas({ picks: antes })) { conferir(sala, dia); anotarFeitos(eu, hojeEm(sala.tz), false) }
  },
  queimar(sala, dia, eu, { i, done }) {
    const pick = dia.fogo[eu.id]?.picks[Number(i)]
    if (!pick) throw new Erro(409, 'Escolha suas 3 atividades de hoje primeiro.')
    pick.done = !!done
    if (!pick.done) largarProva(pick)
    if (!(dia.aceso && done)) conferir(sala, dia)
    pagar(sala, dia, hojeEm(sala.tz))
    anotarFeitos(eu, hojeEm(sala.tz), pick.done)
  },
  // foto: dados novos, null para tirar, ausente para manter a que está
  prova(sala, dia, eu, corpo) {
    const pick = dia.fogo[eu.id]?.picks[Number(corpo.i)]
    if (!pick?.done) throw new Erro(409, 'Conclua a atividade antes de mostrar.')
    let foto = pick.prova?.foto ?? null
    const bytes = corpo.foto ? lerFoto(corpo.foto) : null
    const recado = texto(corpo.texto, 140)
    if (bytes || corpo.foto === null) {
      largarProva(pick)
      foto = null
    }
    if (bytes) foto = gravarFoto(bytes)
    if (foto || recado) pick.prova = { id: randomBytes(8).toString('hex'), foto, texto: recado }
    else delete pick.prova
  },
  // foto: dados novos, null para apagar, ausente para manter a que está
  foto(sala, dia, eu, corpo) {
    const bytes = corpo.foto ? lerFoto(corpo.foto) : null
    if (bytes || corpo.foto === null) largarFotoDoDia(dia, eu.id)
    if (!bytes) return
    dia.foto ??= { tema: temaDe(sala.codigo, hojeEm(sala.tz)), fotos: {} }
    dia.foto.fotos[eu.id] = { id: randomBytes(8).toString('hex'), foto: gravarFoto(bytes), fogos: [] }
    pagarFotos(sala, dia, hojeEm(sala.tz))
  },
  curtir(sala, dia, eu, { para, sim }) {
    const fotos = dia.foto?.fotos ?? {}
    if (!fotos[eu.id]) throw new Erro(403, 'Mande a sua foto primeiro.')
    if (typeof para !== 'string' || !Object.hasOwn(fotos, para) || para === eu.id) throw new Erro(404, 'Essa foto já foi apagada.')
    const f = fotos[para]
    f.fogos = f.fogos.filter((id) => id !== eu.id)
    if (sim) f.fogos.push(eu.id)
  },
  // pede a foto de quem ainda não mandou; só quem já mandou a sua
  pedir(sala, dia, eu, { para }) {
    if (!dia.foto?.fotos[eu.id]) throw new Erro(403, 'Mande a sua foto primeiro.')
    const alvo = sala.pessoas.find((p) => p.id === para)
    if (!alvo || alvo === eu) throw new Erro(400, 'Essa pessoa não está na roda.')
    if (dia.foto.fotos[alvo.id]) throw new Erro(409, `${alvo.nome} já mandou.`)
    const lista = ((dia.foto.pedidos ??= {})[alvo.id] ??= [])
    if (!lista.includes(eu.id)) lista.push(eu.id)
  },
  chamar(sala, dia, eu, { para }) {
    const alvo = sala.pessoas.find((p) => p.id === para)
    if (!alvo || alvo === eu) throw new Erro(400, 'Essa pessoa não está na roda.')
    const lista = (dia.chamados[alvo.id] ??= [])
    if (!lista.includes(eu.id)) lista.push(eu.id)
  },
  sair: tirar,
  remover(sala, dia, eu, { para }) {
    exigirAdmin(sala, eu)
    const alvo = sala.pessoas.find((p) => p.id === para)
    if (!alvo || alvo === eu) throw new Erro(400, 'Essa pessoa não está na roda.')
    tirar(sala, dia, alvo)
    if (alvo.conta) (sala.removidos ??= []).push({ conta: alvo.conta, nome: alvo.nome })
  },
  liberar(sala, dia, eu, { nome }) {
    exigirAdmin(sala, eu)
    sala.removidos = (sala.removidos ?? []).filter((r) => r.nome !== nome)
  },
  privada(sala, dia, eu, { sim }) {
    exigirAdmin(sala, eu)
    sala.privada = !!sim
  },
  nomear(sala, dia, eu, corpo) {
    sala.nome = texto(corpo.texto, 24)
  },
  cor(sala, dia, eu, { cor }) {
    if (typeof cor !== 'string' || !Object.hasOwn(CORES, cor)) throw new Erro(400, 'Essa cor não existe.')
    if (sala.pessoas.some((p) => p !== eu && p.cor === cor)) throw new Erro(409, 'Alguém da sala já usa essa cor.')
    eu.cor = cor
    if (dia.fogo[eu.id]) dia.fogo[eu.id].cor = cor
  },
  recado(sala, dia, eu, corpo) {
    eu.recado = texto(corpo.texto, 40)
  },
  visual: (sala, dia, eu, corpo) => boneco.visual(dono(eu), corpo),
  comprar: (sala, dia, eu, corpo) => boneco.comprar(dono(eu), corpo),
}

export async function api(req, res, next) {
  const url = new URL(req.url, 'http://x')
  if (!url.pathname.startsWith('/api/')) return next()
  try {
    const [, , raiz, codigo, acao] = url.pathname.split('/')
    if (raiz === 'conta') return await rotaConta(req, res, codigo)
    if (raiz === 'avisos') return await rotaAvisos(req, res, codigo)
    if (raiz !== 'salas') throw new Erro(404, 'Não existe.')

    if (!codigo && req.method === 'POST') {
      const conta = exigirConta(req)
      const corpo = await lerCorpo(req)
      let tz = 'America/Sao_Paulo'
      try { hojeEm(corpo.tz); if (corpo.tz) tz = corpo.tz } catch { /* fuso inválido: fica o padrão */ }
      const sala = { codigo: novoCodigo(), tz, criada: hojeEm(tz), pessoas: [], dias: {} }
      const eu = novaPessoa(sala, conta, corpo)
      salas.set(sala.codigo, sala)
      salvar()
      return responder(res, 201, { id: eu.id, chave: eu.chave, sala: verComo(sala, conta.chave) })
    }

    const sala = salas.get(codigo)
    if (!sala) throw new Erro(404, 'Não achei essa sala. Confira o código com quem te chamou.')
    if (req.method === 'GET' && !acao) return responder(res, 200, verComo(sala, quemE(req)?.chave))
    if (req.method === 'GET' && acao === 'ao-vivo') return ouvir(req, res, sala)
    if (req.method !== 'POST') throw new Erro(405, 'Não existe.')

    const corpo = await lerCorpo(req, acao === 'prova' || acao === 'foto' ? FOTO_MAX * 1.4 : undefined)
    const dia = diaDe(sala, hojeEm(sala.tz))

    if (acao === 'entrar') {
      const conta = exigirConta(req)
      const jaEstou = sala.pessoas.find(naConta(conta.chave))
      if (jaEstou) return responder(res, 200, { id: jaEstou.id, chave: jaEstou.chave, sala: verComo(sala, conta.chave) })
      if (foiRemovido(sala, conta.chave)) throw new Erro(403, 'O admin removeu você desta sala.')
      if (sala.privada) throw new Erro(403, 'Essa sala é privada.')
      const eu = novaPessoa(sala, conta, corpo)
      if (dia.aceso) dia.visitas.push(eu.id)
      depois('entrar', sala, dia, eu, corpo, null, olhando(sala))
      salvar(); avisar(sala)
      return responder(res, 201, { id: eu.id, chave: eu.chave, sala: verComo(sala, conta.chave) })
    }

    if (acao !== 'ver' && acao !== 'perfil' && !Object.hasOwn(acoes, acao ?? '')) throw new Erro(404, 'Não existe.')
    const eu = sala.pessoas.find((p) => p.id === corpo.id && p.chave === corpo.chave)
    if (!eu) throw new Erro(403, 'Você não está mais nessa roda.')
    if (acao === 'ver') {
      const doDia = dia.foto?.fotos ?? {}
      const daSala = Object.values(doDia).find((f) => f.id === corpo.prova)
      if (daSala && !doDia[eu.id]) throw new Erro(403, 'Mande a sua foto primeiro.')
      const prova = daSala ? { foto: daSala.foto, texto: '' } : picksDe(dia).find((p) => p.prova && p.prova.id === corpo.prova)?.prova
      if (!prova) throw new Erro(404, 'Isso já foi apagado.')
      const foto = prova.foto && 'data:image/jpeg;base64,' + readFileSync(join(FOTOS, prova.foto), 'base64')
      return responder(res, 200, { texto: prova.texto, foto })
    }
    if (acao === 'perfil') { // só quem é da sala vê
      const alvo = sala.pessoas.find((p) => p.id === corpo.para)
      if (!alvo) throw new Erro(404, 'Essa pessoa não está na roda.')
      return responder(res, 200, { feitos: feitosDe(sala, alvo) })
    }
    repetir(dia, eu)
    const antes = retrato(sala, dia)
    acoes[acao](sala, dia, eu, corpo)
    depois(acao, sala, dia, eu, corpo, antes, olhando(sala))
    if (!sala.pessoas.length) salas.delete(sala.codigo)
    salvar(); salvarContas(); avisarTodas(sala)
    responder(res, 200, verComo(sala, eu.conta, eu))
  } catch (e) {
    if (!(e instanceof Erro)) console.error(e)
    responder(res, e.status ?? 500, { erro: e instanceof Erro ? e.message : 'O servidor tropeçou. Tente de novo.' })
  }
}

migrar()
faxina()
// o Vite recarrega este arquivo em desenvolvimento: só a versão mais nova pode varrer e gravar
clearInterval(globalThis.fokeFaxina)
globalThis.fokeFaxina = setInterval(() => { faxina(); pontual(salas.values()) }, 60_000)
globalThis.fokeFaxina.unref()
