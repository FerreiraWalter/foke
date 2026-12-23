// O que vai para o celular, para quem e a que horas.
import { temaDe } from '../shared/fotos.js'
import { placarDe } from '../shared/placar.js'
import { contasComChave, lerConta, salvarContas } from './contas.js'
import { hojeEm, lerDias, minutosEm, queimadas } from './dias.js'
import { enviar, lerAparelho } from './push.js'

export const TIPOS = ['chamar', 'foto', 'sala', 'placar']
const MAX_APARELHOS = 8
const HORA = 60
const NOITE = 21 * HORA // o fogo ainda não acendeu
const FOTO_DE = 10 * HORA, FOTO_ATE = 20 * HORA

const listar = (nomes) => new Intl.ListFormat('pt-BR').format(nomes)
const verbo = (nomes, um, varios) => `${listar(nomes)} ${nomes.length > 1 ? varios : um}`
const dias = (n) => (n === 1 ? '1 dia' : `${n} dias seguidos`)

// ---------- aparelhos: ficam na conta, em conta.aparelhos ----------
export function ligar(chave, bruto) {
  const a = lerAparelho(bruto)
  if (!a) return false
  desligar(a.endpoint) // um aparelho é de quem entrou nele por último
  const c = lerConta(chave)
  c.aparelhos = [...(c.aparelhos ?? []), a].slice(-MAX_APARELHOS)
  return a
}
export function desligar(endpoint) {
  for (const [, c] of contasComChave()) if (c.aparelhos) c.aparelhos = c.aparelhos.filter((a) => a.endpoint !== endpoint)
}
export const quer = (c, tipo) => c.avisar?.[tipo] !== false

/** Manda para todos os aparelhos da conta. Não segura quem pediu: roda por fora. */
async function mandar(chave, tipo, { horas, urgente, ...aviso }) {
  const c = lerConta(chave)
  if (!c?.aparelhos?.length || !quer(c, tipo)) return
  const mortos = []
  await Promise.all(c.aparelhos.map(async (a) => { if (!await enviar(a, aviso, { horas, urgente })) mortos.push(a) }))
  if (!mortos.length) return
  c.aparelhos = c.aparelhos.filter((a) => !mortos.includes(a))
  salvarContas()
}
export const mandarTeste = (aparelho) => enviar(aparelho, { titulo: 'Avisos ligados', texto: 'Os próximos chegam assim.', tag: 'teste', url: '/' }, { horas: 1, urgente: true })

// ---------- avisos que nascem do que alguém fez ----------
/** Como a sala estava antes da ação, para saber o que ela mudou. */
export const retrato = (sala, dia) => ({
  aceso: dia.aceso,
  semana: Object.fromEntries(Object.entries(placarDe(sala, hojeEm(sala.tz)).pontos).map(([id, p]) => [id, p.semana])),
  chamados: Object.fromEntries(Object.entries(dia.chamados).map(([id, l]) => [id, l.length])),
})

/**
 * dia.avisados guarda o que já saiu hoje: marcar e desmarcar não avisa de novo.
 * `olhando(pessoa)`: está com a sala aberta na frente, então já está vendo.
 */
export function depois(acao, sala, dia, eu, corpo, antes, olhando) {
  const hoje = hojeEm(sala.tz)
  const minutos = minutosEm(sala.tz)
  const deNoite = minutos < 8 * HORA || minutos >= 23 * HORA
  const ja = (dia.avisados ??= [])
  const url = `/s/${sala.codigo}`
  const nomeDe = (ids) => sala.pessoas.filter((p) => ids.includes(p.id)).map((p) => p.nome)
  const outros = sala.pessoas.filter((p) => p !== eu)
  const avisadas = new Set() // uma ação, no máximo um aviso por pessoa

  /** `uma` é a chave do que só sai uma vez no dia. Pedido de gente chega a qualquer hora; o resto respeita a noite. */
  const para = (p, tipo, uma, aviso, { pessoal = false } = {}) => {
    if (!p.conta || avisadas.has(p) || ja.includes(uma) || (deNoite && !pessoal)) return
    ja.push(uma)
    avisadas.add(p)
    if (!olhando(p)) mandar(p.conta, tipo, { cor: eu.cor, url, ...aviso })
  }

  if (acao === 'entrar') for (const p of outros) para(p, 'sala', `entrou:${p.id}:${eu.id}`, { titulo: `${eu.nome} entrou na sala`, texto: sala.nome || '', tag: 'entrou-' + sala.codigo })

  if (acao === 'chamar') {
    const alvo = outros.find((p) => p.id === corpo.para)
    const quem = dia.chamados[alvo.id]
    if (quem.length > (antes.chamados[alvo.id] ?? 0)) {
      const fez = (dia.fogo[eu.id]?.picks ?? []).filter((x) => x.done).map((x) => x.texto)
      para(alvo, 'chamar', `chamou:${alvo.id}:${eu.id}`, {
        titulo: verbo(nomeDe(quem), 'chamou sua atenção', 'chamaram sua atenção'),
        texto: fez.length ? `${eu.nome} já fez: ${fez.join(', ')}` : sala.nome || '',
        tag: 'chamou-' + sala.codigo, denovo: true, treme: true, url: url + '?chamou', urgente: true,
      }, { pessoal: true })
    }
  }

  if (acao === 'pedir') {
    const alvo = outros.find((p) => p.id === corpo.para)
    para(alvo, 'foto', `pediu:${alvo.id}:${eu.id}`, {
      titulo: verbo(nomeDe(dia.foto.pedidos[alvo.id]), 'pediu sua foto', 'pediram sua foto'),
      texto: dia.foto.tema, tag: 'pediu-' + sala.codigo, denovo: true, treme: true, url: url + '?foto', urgente: true,
    }, { pessoal: true })
  }

  if (acao === 'foto' && dia.foto?.fotos[eu.id]) for (const p of outros) {
    const mandei = !!dia.foto.fotos[p.id]
    const mandaram = nomeDe(Object.keys(dia.foto.fotos).filter((id) => id !== p.id))
    para(p, 'foto', `foto:${p.id}:${eu.id}`, mandei
      ? { titulo: `${eu.nome} mandou a foto do dia`, texto: dia.foto.tema, tag: `foto-${sala.codigo}-${eu.id}`, url: `${url}?ver=${eu.id}` }
      : { titulo: verbo(mandaram, 'mandou a foto do dia', 'mandaram a foto do dia'), texto: `${dia.foto.tema}. Mande a sua para ver.`, tag: 'foto-' + sala.codigo, url: url + '?foto' })
  }

  if (acao === 'curtir' && corpo.sim) {
    const p = outros.find((x) => x.id === corpo.para)
    if (p) para(p, 'foto', `gostou:${p.id}:${eu.id}`, { titulo: verbo(nomeDe(dia.foto.fotos[p.id].fogos), 'gostou da sua foto', 'gostaram da sua foto'), texto: dia.foto.tema, tag: 'gostou-' + sala.codigo, url: `${url}?ver=${p.id}` })
  }

  if (acao === 'queimar' && corpo.done) {
    if (dia.aceso && !antes.aceso) {
      const { seguidos, parte, lenha } = lerDias(sala, hoje)
      for (const p of outros) para(p, 'sala', `acendeu:${p.id}`, {
        titulo: `O fogo acendeu: dia ${seguidos}`,
        texto: `${eu.nome} fez a que faltava.${parte === 0 && lenha ? ' A sala guardou uma lenha.' : ''}`,
        tag: 'fogo-' + sala.codigo,
      })
    } else if (!dia.aceso) {
      const contam = sala.pessoas.filter((p) => !dia.visitas.includes(p.id))
      const faltam = contam.filter((p) => !queimadas(dia.fogo[p.id]))
      if (faltam.length === 1 && contam.length > 1) para(faltam[0], 'sala', `falta:${faltam[0].id}`, {
        titulo: verbo(contam.filter((p) => p !== faltam[0]).map((p) => p.nome), 'já fez hoje', 'já fizeram hoje'),
        texto: 'O fogo acende quando você fizer uma.', tag: 'fogo-' + sala.codigo,
      })
    }
    const { pontos } = placarDe(sala, hoje)
    const meus = pontos[eu.id].semana
    for (const p of outros) {
      const dele = pontos[p.id].semana
      if (dele && antes.semana[eu.id] <= dele && meus > dele) para(p, 'placar', `passou:${p.id}`, { titulo: `${eu.nome} passou você no placar`, texto: `${meus} a ${dele} na semana`, tag: 'placar-' + sala.codigo })
    }
  }
}

// ---------- avisos com hora ----------
/** A hora da foto muda todo dia, para ninguém deixar pronta. É a mesma para todas as salas. */
export function horaDaFoto(data) {
  let n = 2166136261
  for (const l of 'foto' + data) n = Math.imul(n ^ l.charCodeAt(0), 16777619) >>> 0
  return FOTO_DE + ((n ^ (n >>> 15)) >>> 0) % (FOTO_ATE - FOTO_DE)
}

/** Roda a cada minuto. Cada conta recebe no máximo um de cada por dia, mesmo com várias salas. */
export function pontual(salas) {
  const porConta = new Map()
  for (const [chave, c] of contasComChave()) if (c.aparelhos?.length) porConta.set(chave, [])
  if (!porConta.size) return
  for (const sala of salas) for (const p of sala.pessoas) porConta.get(p.conta)?.push({ sala, p, hoje: hojeEm(sala.tz), agora: minutosEm(sala.tz) })

  let mudou = false
  for (const [chave, minhas] of porConta) {
    const c = lerConta(chave)
    c.avisados ??= {}
    // a janela existe para um servidor que ficou fora do ar não avisar tarde demais
    const naHora = (qual, comeco, dura) => {
      const agora = minhas.filter((s) => s.agora >= comeco(s.hoje) && s.agora < comeco(s.hoje) + dura && c.avisados[qual] !== s.hoje)
      if (agora.length) { c.avisados[qual] = agora[0].hoje; mudou = true }
      return agora.sort((a, b) => b.sala.pessoas.length - a.sala.pessoas.length)
    }
    const nomes = (s) => s.sala.nome || s.sala.codigo

    const semFoto = naHora('foto', horaDaFoto, 60).filter(({ sala, p, hoje }) => !sala.dias[hoje]?.foto?.fotos[p.id])
      .map((s) => ({ ...s, tema: s.sala.dias[s.hoje]?.foto?.tema ?? temaDe(s.sala.codigo, s.hoje) }))
    if (semFoto.length) {
      const [{ sala, hoje, tema, p }] = semFoto
      const mandaram = sala.pessoas.filter((x) => sala.dias[hoje]?.foto?.fotos[x.id]).map((x) => x.nome)
      mandar(chave, 'foto', semFoto.length === 1
        ? { titulo: tema, texto: mandaram.length ? `Foto do dia. ${verbo(mandaram, 'já mandou', 'já mandaram')}.` : 'Foto do dia', tag: 'foto-' + sala.codigo, url: `/s/${sala.codigo}?foto`, cor: p.cor, horas: 4 }
        : { titulo: 'Foto do dia', texto: semFoto.slice(0, 4).map((s) => `${nomes(s)}: ${s.tema}`).join('\n'), tag: 'foto', url: '/', cor: p.cor, horas: 4 })
    }

    const emRisco = naHora('noite', () => NOITE, 60).map((s) => ({ ...s, ...lerDias(s.sala, s.hoje), dia: s.sala.dias[s.hoje] }))
      .filter(({ seguidos, dia, p }) => seguidos && !dia?.aceso && !dia?.visitas.includes(p.id) && !queimadas(dia?.fogo[p.id]))
    if (emRisco.length) {
      const [{ sala, seguidos, lenha, p }] = emRisco
      mandar(chave, 'sala', {
        titulo: 'O fogo de hoje não acendeu', cor: p.cor, horas: 3, tag: 'fogo-' + sala.codigo,
        ...(emRisco.length === 1
          ? { texto: `${seguidos === 1 ? 'Ontem acendeu' : `São ${dias(seguidos)}`}. ${lenha ? 'Sem acender até meia-noite, queima uma lenha.' : 'Sem acender até meia-noite, volta para o dia 1.'}`, url: `/s/${sala.codigo}` }
          : { texto: emRisco.slice(0, 4).map((s) => `${nomes(s)}: ${dias(s.seguidos)}`).join('\n'), url: '/' }),
      })
    }
  }
  if (mudou) salvarContas()
}
