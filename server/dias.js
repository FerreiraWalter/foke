// Datas, sempre no fuso de quem abriu a sala, e a história de cada pessoa.
import { TODOS_MIN } from '../shared/loja.js'

const DIAS_POR_LENHA = 7

export const hojeEm = (tz) => new Date().toLocaleDateString('en-CA', { timeZone: tz })
/** Minutos desde a meia-noite. */
export const minutosEm = (tz) => {
  const [h, m] = new Date().toLocaleTimeString('en-GB', { timeZone: tz }).split(':')
  return h * 60 + +m
}
export const voltar = (data, n) => {
  const d = new Date(data + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() - n)
  return d.toISOString().slice(0, 10)
}

export const queimadas = (e) => (e ? e.picks.filter((p) => p.done).length : 0)

/** Todos da sala fizeram pelo menos uma, e são gente bastante para valer o prêmio. */
export const todosFizeram = (dia) => !!dia?.aceso && Object.values(dia.fogo).filter(queimadas).length >= TODOS_MIN

/**
 * Lê a história de uma pessoa, do primeiro dia feito até hoje. A cada 7 dias seguidos entra uma lenha;
 * um dia que terminou sem nada queima uma e a sequência continua de onde estava. Sem lenha, tudo volta a zero.
 * Nada disso fica gravado: sai sempre dos dias, então desfazer uma tarefa desfaz tudo certo.
 */
export function lerDias(feitos, hoje) {
  let seguidos = 0, lenha = 0
  const salvos = new Set()
  for (let d = Object.keys(feitos).sort()[0] ?? hoje; d <= hoje; d = voltar(d, -1)) {
    if (feitos[d]) {
      if (++seguidos % DIAS_POR_LENHA === 0) lenha++
    } else if (d < hoje) {
      if (seguidos && lenha) { lenha--; salvos.add(d) } else seguidos = 0
    }
  }
  return { seguidos, lenha, parte: seguidos % DIAS_POR_LENHA, salvos }
}
