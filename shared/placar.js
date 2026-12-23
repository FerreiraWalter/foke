// Placar individual. É separado das moedas: gastar na loja não derruba ninguém.
export const PLACAR = { atividade: 10, asTres: 10 }

const voltar = (data, n) => {
  const d = new Date(data + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() - n)
  return d.toISOString().slice(0, 10)
}

/** Quanto a pessoa fez num dia, a partir do que está marcado nele. */
export function pontosDoDia(dia, id) {
  const feitas = (dia.fogo[id]?.picks ?? []).filter((p) => p.done).length
  return feitas * PLACAR.atividade + (feitas === 3 ? PLACAR.asTres : 0)
}

/** Semana começa na segunda. `campeoes`: quem venceu a semana passada (pode empatar). */
export function placarDe(sala, hoje) {
  const segunda = voltar(hoje, (new Date(hoje + 'T12:00:00Z').getUTCDay() + 6) % 7)
  const anterior = voltar(segunda, 7)
  const pontos = {}, passada = {}
  for (const { id } of sala.pessoas) {
    const s = (pontos[id] = { semana: 0, mes: 0, geral: 0 })
    passada[id] = 0
    for (const [data, dia] of Object.entries(sala.dias)) {
      const n = pontosDoDia(dia, id)
      s.geral += n
      if (data.slice(0, 7) === hoje.slice(0, 7)) s.mes += n
      if (data >= segunda) s.semana += n
      else if (data >= anterior) passada[id] += n
    }
  }
  const melhor = Math.max(0, ...Object.values(passada))
  return { pontos, campeoes: melhor ? Object.keys(passada).filter((id) => passada[id] === melhor) : [] }
}
