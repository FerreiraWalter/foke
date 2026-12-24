import { useState } from 'react'

// Uma tora de pontos, como o fogo.
const LARG = 14
const ALT = 4
const CASCA = ['#b5774b', '#96603b', '#754829', '#54331d']
const CORTE = '#e3b688'
const MIOLO = '#a86d44'
const FALTA = '#3a3531'

const PONTOS = Array.from({ length: LARG * ALT }, (_, i) => ({ x: i % LARG, y: Math.floor(i / LARG) }))
  .filter(({ x, y }) => (x > 0 && x < LARG - 1) || (y > 0 && y < ALT - 1))
  .map(({ x, y }) => {
    const borda = y === 0 || y === ALT - 1
    const corte = x < 3 && !(x === 2 && borda)
    return { x, y, cor: corte ? (x === 1 && !borda ? MIOLO : CORTE) : CASCA[y] }
  })

/** Quantas lenhas eu já guardei. Tocar explica e diz quanto falta para a próxima. */
export function Lenha({ lenha: { tem, parte } }) {
  const [aberto, setAberto] = useState(false)
  const faltam = 7 - parte
  return (
    <>
      <button className="lenha" aria-expanded={aberto} aria-controls="ajuda-lenha" onClick={() => setAberto(!aberto)}>
        <svg viewBox={`0 0 ${LARG} ${ALT}`} aria-hidden="true">
          {PONTOS.map((p) => <circle key={`${p.x}-${p.y}`} cx={p.x + 0.5} cy={p.y + 0.5} r=".42" fill={tem ? p.cor : FALTA} />)}
        </svg>
        <span><b>{tem}</b> {tem === 1 ? 'lenha' : 'lenhas'}</span>
      </button>
      <p id="ajuda-lenha" className="ajuda" hidden={!aberto}>
        A cada 7 dias seguidos, você guarda uma lenha. {faltam === 1 ? 'Falta 1 dia' : `Faltam ${faltam} dias`} para a próxima. Se falhar num dia, uma queima sozinha e a sua sequência continua.
      </p>
    </>
  )
}
