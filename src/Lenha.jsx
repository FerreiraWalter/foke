import { useState } from 'react'

// A lenha usa a mesma malha do fogo: 80 pontos de largura, 16 por trecho.
const COLUNAS = 80
const LARG = 14 // dois pontos por dia aceso
const ALT = 4
const CASCA = ['#b5774b', '#96603b', '#754829', '#54331d']
const CORTE = '#e3b688'
const MIOLO = '#a86d44'
const FALTA = '#262220'

const PONTOS = Array.from({ length: LARG * ALT }, (_, i) => ({ x: i % LARG, y: Math.floor(i / LARG) }))
  .filter(({ x, y }) => (x > 0 && x < LARG - 1) || (y > 0 && y < ALT - 1))
  .map(({ x, y }) => {
    const borda = y === 0 || y === ALT - 1
    const corte = x < 3 && !(x === 2 && borda)
    const veio = (x * 5 + y * 7) % 11 === 0 // um ponto mais escuro aqui e ali, como fibra
    return { x, y, cor: corte ? (x === 1 && !borda ? MIOLO : CORTE) : CASCA[Math.min(ALT - 1, y + (veio ? 1 : 0))], r: veio ? 0.32 : 0.42 }
  })

const Tora = ({ x, y, dias = 7 }) => PONTOS.map((p) => {
  const acesa = p.x < dias * 2
  return <circle key={`${p.x}-${p.y}`} cx={x + p.x + 0.5} cy={y + p.y + 0.5} r={acesa ? p.r : 0.3} fill={acesa ? p.cor : FALTA} />
})

/** O fogo queima em cima dela: as guardadas inteiras e, por último, a que está se formando. */
export function Lenha({ lenha }) {
  const [aberto, setAberto] = useState(false)
  const { tem, parte } = lenha
  const toras = [...Array(Math.min(tem, 8)).fill(7), parte]
  const chao = toras.slice(0, 5)
  const cima = toras.slice(5) // passou de cinco, a pilha sobe
  const alto = cima.length ? ALT * 2 : ALT
  const fila = (lista, y, inicio) => lista.map((dias, i) => <Tora key={`${y}-${i}`} dias={dias} y={y} x={inicio + i * 16 + 1} />)
  return (
    <div className="lenha">
      <button aria-expanded={aberto} onClick={() => setAberto(!aberto)}
        aria-label={`Lenha: ${tem} guardada${tem === 1 ? '' : 's'}, ${parte} de 7 dias para a próxima`}>
        <svg viewBox={`0 0 ${COLUNAS} ${alto}`} aria-hidden="true">{fila(cima, 0, 8)}{fila(chao, alto - ALT, (COLUNAS - chao.length * 16) / 2)}</svg>
      </button>
      {aberto && <p>A cada 7 dias acesos, a sala guarda uma lenha. Se alguém falhar num dia, uma queima sozinha e a sequência continua.</p>}
    </div>
  )
}
