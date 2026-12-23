// Datas e a história da sala, sempre no fuso de quem a abriu.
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

/**
 * Lê a história da sala do começo até hoje. A cada 7 dias acesos entra uma lenha;
 * um dia que terminou sem acender queima uma e a sequência continua de onde estava.
 * Nada disso fica gravado: sai sempre dos dias, então desfazer uma tarefa desfaz tudo certo.
 */
export function lerDias(sala, hoje) {
  let seguidos = 0, acesos = 0, lenha = 0
  const salvos = new Set()
  for (let d = sala.criada; d <= hoje; d = voltar(d, -1)) {
    if (sala.dias[d]?.aceso) {
      seguidos++
      if (++acesos % DIAS_POR_LENHA === 0) lenha++
    } else if (d < hoje) {
      if (seguidos && lenha) { lenha--; salvos.add(d) } else seguidos = 0
    }
  }
  return { seguidos, lenha, parte: acesos % DIAS_POR_LENHA, salvos }
}
