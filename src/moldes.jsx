// O que as peças do guarda-roupa têm em comum. A luz vem sempre da esquerda: sombra à direita, brilho à esquerda.
import { useId } from 'react'
import { mecha } from './traco.js'

/** Cor do traço dos olhos e da boca, e o claro deles. Trocam de lugar nos corpos escuros. */
export const P = 'var(--traco, #0b0b0b)'
export const B = 'var(--luz, #fff)'

export const TRONCO = 'M60 83c-26 0-42 20-43 55h86c-1-35-17-55-43-55z'
export const LADO = 'M84 91c12 9 18 25 19 47H86c3-18 1-34-2-47z'
export const CABECA = 'M60 17c23 0 36 13 36 32 0 18-14 30-36 30S24 67 24 49c0-19 13-32 36-32z'
export const espelho = 'translate(120 0) scale(-1 1)'

export const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
export const Sombra = ({ d, o = 0.18 }) => <path d={d} fill="#000" opacity={o} />
export const Brilho = ({ d, w = 3, o = 0.55 }) => <path d={d} {...fio('#fff', w)} opacity={o} />
/** A mesma peça dos dois lados. */
export const Par = ({ children }) => <>{children}<g transform={espelho}>{children}</g></>

const CHAMA = 'M0 9c-6 0-9-5-6-10 2-3 5-4 4-9 6 3 11 8 9 14-1 3-3 5-7 5z'
export const Chama = ({ x, y, e = 1, cor }) => <path transform={`translate(${x} ${y}) scale(${e})`} d={CHAMA} fill={cor} />

/** Só aparece o que cai dentro do contorno `d`. */
export function Dentro({ d = TRONCO, children }) {
  const id = useId()
  return <><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>
}
/** Pano que cobre o tronco: a estampa vai dentro do contorno, com a sombra do lado por cima. */
export const Pano = ({ d = TRONCO, cor, linha, sombra = '#000', o = 0.22, children }) => <>
  <path d={d} fill={cor} />
  <Dentro d={d}>{children}<path d={LADO} fill={sombra} opacity={o} /></Dentro>
  <path d={d} {...fio(linha, 1.4)} />
</>


export const TINTA = {
  preto: { base: '#2c2536', sombra: '#17121f', linha: '#0b0810', luz: '#8272a3' },
  cobre: { base: '#c4502a', sombra: '#87290f', linha: '#4d1406', luz: '#ff9d66' },
  castanho: { base: '#54301f', sombra: '#321a10', linha: '#1c0d07', luz: '#a86c45' },
  avela: { base: '#8a5530', sombra: '#5c3318', linha: '#331907', luz: '#d29a63' },
  cereja: { base: '#d42a78', sombra: '#8e1050', linha: '#4f0529', luz: '#ff8dbd' },
  mel: { base: '#eab54a', sombra: '#b97a1c', linha: '#6e430a', luz: '#fff0b0' },
  azul: { base: '#2f6fe0', sombra: '#1a3f9c', linha: '#0a1c52', luz: '#93c4ff' },
  verde: { base: '#4fd05a', sombra: '#1f8a3f', linha: '#0a4220', luz: '#c4ffb0' },
  neve: { base: '#f3f1ea', sombra: '#c3c6d3', linha: '#7f8499', luz: '#ffffff' },
}

/** Cada mecha: raiz esquerda, raiz direita, ponta, curva, corpo. De trás para a frente. */
export const Mechas = ({ cor, lista, solta }) => lista.map(([a, b, t, curva, corpo], i) => {
  const m = mecha(a, b, t, curva, corpo)
  return <g key={i}><path d={m.toda + 'z'} fill={cor.base} /><path d={solta ? m.sombraSolta : m.sombra} fill={cor.sombra} /><path d={solta ? m.solta : m.toda} {...fio(cor.linha, 1.1)} />{!solta && <path d={m.luz} {...fio(cor.luz, 2)} />}</g>
})
