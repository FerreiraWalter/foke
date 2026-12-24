import { useId } from 'react'
import { agua } from './agua.jsx'
import { bandos } from './bandos.jsx'
import { bichos } from './bichos.jsx'
import { cenasAnime } from './cenasAnime.jsx'
import { dragao } from './dragao.jsx'
import { estampas } from './estampas.jsx'
import { cenasFemininas } from './femininas.jsx'
import { esgoto } from './esgoto.jsx'
import { lamen } from './lamen.jsx'
import { lava } from './lava.jsx'
import { lugares } from './lugares.jsx'
import { mexe, sorte, vezes } from './traco.js'

// Fundos no espírito das fotos de exibição do messenger. Servem de foto e de capa,
// então o assunto fica nas laterais e o meio sobra para o boneco.
const g = (id, ...cores) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    {cores.map((c, i) => <stop key={i} offset={i / (cores.length - 1)} stopColor={c.slice(0, 7)} stopOpacity={c.length > 7 ? 0 : 1} />)}
  </linearGradient>
)
const cheio = (id) => <rect width="160" height="100" fill={`url(#${id})`} />

const CENAS = {
  colina: (i) => <><defs>{g(i, '#1c6fe0', '#74b8ff', '#d6efff')}{g(i + 'b', '#8fd03c', '#2f8420')}</defs>{cheio(i)}
    <g fill="#fff"><path {...mexe('vai', 16, { '--x': '12px' })} d="M14 27c0-5 7-6 9-3 2-7 13-7 15 0 5-2 9 1 9 4 0 2-33 2-33-1z" /><path {...mexe('vai', 22, { '--x': '-14px' })} d="M110 40c0-6 8-7 10-3 3-8 15-7 17 1 5-2 10 1 10 4 0 2-37 1-37-2z" opacity=".9" /><path d="M94 14c0-3 5-4 6-1 3-3 9-2 9 2 0 1-15 1-15-1z" opacity=".7" /></g>
    <path d="M0 80C50 60 100 62 160 72v28H0z" fill="#5da82c" /><path d="M0 74C40 52 90 58 160 84v16H0z" fill={`url(#${i}b)`} /></>,

  listra: () => <>{['#f4f4f4', '#f2d21b', '#17c7d4', '#1fb83c', '#c92fc4', '#e0232d', '#2036d6', '#101010'].map((c, k) => <rect key={c} x={k * 20} width="20.5" height="70" fill={c} />)}
    {['#2036d6', '#101010', '#c92fc4', '#101010', '#17c7d4', '#101010', '#f4f4f4', '#101010'].map((c, k) => <rect key={k} x={k * 20} y="70" width="20.5" height="9" fill={c} />)}
    {vezes(20, (k) => <rect key={k} x={k * 8} y="79" width="8.5" height="21" fill={`hsl(0 0% ${k * 5}%)`} />)}{vezes(25, (k) => <rect key={'l' + k} y={k * 4} width="160" height="1" fill="#000" opacity=".18" />)}<path d="M0-22h160v14H0z" fill="#fff" opacity=".16" {...mexe('passa', 5, { '--y': '130px' })} /></>,

  calcadao: () => <><rect width="160" height="100" fill="#f3efe4" />{vezes(4, (k) => <path key={k} transform={`translate(0 ${k * 27 - 12})`} d="M-20 10c14-14 26-14 40 0s26 14 40 0 26-14 40 0 26 14 40 0 26-14 40 0v13c-14-14-26-14-40 0s-26 14-40 0-26-14-40 0-26 14-40 0-26-14-40 0z" fill="#17161a" />)}
    <g stroke="#8d897e" strokeWidth=".5" opacity=".45">{vezes(25, (k) => <path key={k} d={`M0 ${k * 4}h160`} />)}{vezes(40, (k) => <path key={'v' + k} d={`M${k * 4} 0v100`} />)}</g></>,

  ...cenasAnime(g, sorte),
  ...cenasFemininas,
  ...bichos,
  ...agua,
  ...bandos,
  ...lugares,
  ...estampas,
  esgoto,
  dragao,
  lamen,
  lava,
}

export function Fundo({ nome, vivo }) {
  const id = useId()
  const cena = CENAS[nome]
  return cena ? <svg className={vivo ? 'fundo vivo' : 'fundo'} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{cena(id)}</svg> : null
}
