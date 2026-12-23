import { ITENS } from '../shared/loja.js'
import { Fundo } from './Fundo.jsx'
import * as roupas from './roupas.jsx'
import { CABELOS, MASCARAS, OLHARES, ROUPAS } from './anime.jsx'
import { BOCAS_F, CABELOS_F, OLHOS_F, PESCOCO_F, ROSTO_F } from './femininas.jsx'
import { BANDANAS, BOCA_TARTARUGA, ELMOS, EQUIPAMENTO, OLHAR_TARTARUGA } from './tartarugas.jsx'

const CHAPEUS = { ...roupas.CHAPEUS, ...CABELOS, ...ELMOS, ...CABELOS_F }
const ROSTO = { ...roupas.ROSTO, ...MASCARAS, ...BANDANAS, ...ROSTO_F }
const PESCOCO = { ...roupas.PESCOCO, ...ROUPAS, ...EQUIPAMENTO, ...PESCOCO_F }

const P = '#0b0b0b'
const B = '#fff'
const l = { fill: 'none', stroke: P, strokeWidth: 4.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const espiral = (cx) => `M${cx} 47c0-2.500 4-2.500 4 .5 0 4-7.500 4-7.500-1 0-7 11.500-7 11.500 1 0 9-15.500 9-15.500-1.500 0-4 2-7 5-8.500`

const OLHOS = {
  furo: <><circle cx="47" cy="47" r="5" /><circle cx="73" cy="47" r="5" /></>,
  grande: <><circle cx="46" cy="46" r="10" /><circle cx="74" cy="46" r="10" /><circle cx="49" cy="43" r="3.5" fill={B} /><circle cx="77" cy="43" r="3.5" fill={B} /></>,
  risco: <path {...l} d="M41 47h12M67 47h12" />,
  pesado: <path d="M37 44h18a9 9 0 0 1-18 0zM65 44h18a9 9 0 0 1-18 0z" />,
  bravo: <><path {...l} d="M38 38l15 6M82 38l-15 6" /><circle cx="48" cy="50" r="4.5" /><circle cx="72" cy="50" r="4.5" /></>,
  lado: <><g fill={B} stroke={P} strokeWidth="3.5"><circle cx="46" cy="46" r="9.5" /><circle cx="74" cy="46" r="9.5" /></g><circle cx="51" cy="46" r="4.5" /><circle cx="79" cy="46" r="4.5" /></>,
  piscada: <><circle cx="47" cy="47" r="5.5" /><path {...l} d="M66 48q7-6 14 0" /></>,
  fechado: <path {...l} d="M39 45q7 7 14 0M67 45q7 7 14 0" />,
  xis: <path {...l} d="M41 41l11 11M52 41L41 52M68 41l11 11M79 41L68 52" />,
  ciclope: <><circle cx="60" cy="45" r="13" /><circle cx="60" cy="45" r="8" fill={B} /><circle cx="60" cy="45" r="4" /></>,
  tres: <><circle cx="43" cy="50" r="4.5" /><circle cx="60" cy="38" r="4.5" /><circle cx="77" cy="50" r="4.5" /></>,
  estatica: <path d="M38 40h7v5h-7zM47 47h7v5h-7zM38 50h5v4h-5zM66 40h5v5h-5zM74 44h8v5h-8zM67 50h7v4h-7z" />,
  espiral: <path {...l} strokeWidth="2.8" d={espiral(45) + espiral(73)} />,
  choro: <><path {...l} d="M40 41l12-4M80 41l-12-4" /><circle cx="47" cy="48" r="4.5" /><circle cx="73" cy="48" r="4.5" /><path d="M81 51c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="#35a8f5" /></>,
  cansado: <><circle cx="47" cy="44" r="5" /><circle cx="73" cy="44" r="5" /><path {...l} strokeWidth="2.5" d="M39 52q8 6 16 0M42 57q5 3 10 0M65 52q8 6 16 0M68 57q5 3 10 0" /></>,
  ...OLHARES,
  ...OLHAR_TARTARUGA,
  ...OLHOS_F,
}
const BOCAS = {
  reta: <path {...l} d="M52 65h16" />,
  sorriso: <path {...l} d="M49 63q11 8 22 0" />,
  torta: <path {...l} d="M51 67c7 0 12-1 18-6" />,
  triste: <path {...l} d="M50 68q10-8 20 0" />,
  aberta: <path d="M48 60h24c0 16-24 16-24 0z" />,
  dentes: <><rect x="46" y="59" width="28" height="12" rx="6" fill={B} stroke={P} strokeWidth="3.5" /><path stroke={P} strokeWidth="2.5" d="M53 59v12M60 59v12M67 59v12" /></>,
  lingua: <><path {...l} d="M49 62h22" /><path d="M59 63h11v6c0 7-11 7-11 0z" fill="#ff5d6c" stroke={P} strokeWidth="3" /></>,
  assobio: <circle cx="60" cy="65" r="5" />,
  onda: <path {...l} d="M46 65q4.500-6 9 0t9 0 9 0" />,
  costura: <path {...l} strokeWidth="3" d="M46 65h28M51 61v8M60 61v8M69 61v8" />,
  fosforo: <>
    <path {...l} d="M49 65c5 1 10 1 14-1" />
    <g transform="rotate(12 64 64)">
      <path d="M64.500 60.500H74v7h-9.500c-2 0-2-7 0-7z" fill="#d98b3f" /><path d="M67 62h.1M70 65h.1M72 62h.1" stroke="#9c5a1e" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M74 60.500h21v7H74z" fill="#fdfcf8" /><path d="M74 65h21v2.500H74z" fill="#cdc9be" />
      <path d="M95 60.500h3v7h-3z" fill="#77716a" /><path d="M98 60.500c3 0 4 2 4 3.500s-1 3.500-4 3.500z" fill="#ff5a26" />
    </g>
    <path d="M102 65c7-6-3-11 2-18 4-6 1-9-1-13" fill="none" stroke="#a9a6a0" strokeWidth="3" strokeLinecap="round" opacity=".7" />
  </>,
  vampiro: <><path d="M46 60c9 4 19 4 28 0-1 13-27 13-28 0z" /><path d="M50 62l3 9 4-8zM70 62l-3 9-4-8z" fill={B} /></>,
  ouro: <><path d="M44 59c10 4 22 4 32 0 0 17-32 17-32 0z" /><path d="M47 61c9 3 17 3 26 0l-1 5c-8 3-16 3-24 0z" fill={B} /><path d="M62 63l7-1-.5 5-6.500 1z" fill="#ffbf1f" /></>,
  chiclete: <><path {...l} d="M49 65h8" /><circle cx="68" cy="67" r="12" fill="#ff6fae" /><path d="M61 64c1-3 3-5 6-5" stroke={B} strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M59 75c6 6 17 4 21-5 0 14-16 17-21 5z" fill="#000" opacity=".14" /></>,
  sorrisao: <><path d="M37 57c14 5 32 5 46 0 0 22-46 22-46 0z" fill={B} stroke={P} strokeWidth="3.500" strokeLinejoin="round" /><path d="M39 64c13 4 29 4 42 0M49 60v11M60 61v12M71 60v11" fill="none" stroke={P} strokeWidth="1.800" /></>,
  carne: <><path d="M42 65h40" stroke={P} strokeWidth="9" strokeLinecap="round" /><path d="M42 65h42" stroke="#fff6e0" strokeWidth="5" strokeLinecap="round" /><g fill="#fff6e0" stroke={P} strokeWidth="2"><path d="M40 62c-5-6-11 0-7 3-4 3 2 9 7 3zM87 62c5-6 11 0 7 3 4 3-2 9-7 3z" /></g><path d="M47 65c0-9 7-12 16-12s17 4 17 12-8 13-17 13-16-4-16-13z" fill="#a8481c" stroke={P} strokeWidth="2.500" /><path d="M52 62c2-4 6-5 10-5" fill="none" stroke="#f0a060" strokeWidth="3" strokeLinecap="round" /><path d="M70 57c5 3 6 11 1 17M62 73c3 1 5 1 7 0" fill="none" stroke="#6e2708" strokeWidth="2" strokeLinecap="round" /></>,
  ...BOCA_TARTARUGA,
  ...BOCAS_F,
  nenhuma: null,
}

export function Boneco({ visual = {}, apagado = false, ...props }) {
  const corpo = ITENS[visual.corpo]?.cor ?? '#f6f4ef'
  const rosto = ROSTO[visual.rosto]
  const roupa = PESCOCO[visual.pescoco]
  const cabeca = CHAPEUS[visual.cabeca]
  return (
    <svg viewBox="4 -34 112 172" className={'boneco' + (apagado ? ' apagado' : '')} aria-hidden="true" {...props}>
      {rosto?.tras}
      {cabeca?.tras}
      {roupa?.tras}
      <path d="M60 83c-26 0-42 20-43 55h86c-1-35-17-55-43-55z" fill={corpo} />
      <path d="M86 94c10 10 16 26 17 44H88c2-16 2-31-2-44z" fill="#000" opacity=".1" />
      <path d="M38 88c6 6 13 8 22 8s16-2 22-8c-6-3-13-5-22-5s-16 2-22 5z" fill="#000" opacity=".22" />
      {roupa?.frente ?? roupa}
      <path d="M60 17c23 0 36 13 36 32 0 18-14 30-36 30S24 67 24 49c0-19 13-32 36-32z" fill={corpo} />
      {rosto?.pele}
      <path d="M96 49c0 18-14 30-36 30-14 0-25-5-31-13 7 4 15 6 25 6 24 0 36-11 38-34 3 3 4 7 4 11z" fill="#000" opacity=".12" />
      <g fill={P}>{!rosto?.semOlhos && (OLHOS[visual.olhos] ?? OLHOS.furo)}{visual.boca in BOCAS ? BOCAS[visual.boca] : BOCAS.reta}</g>
      {rosto?.frente}
      {cabeca?.frente ?? (cabeca?.tras ? null : cabeca)}
    </svg>
  )
}

export const Retrato = ({ tam = 76, visual, apagado }) => (
  <span className="retrato" style={{ '--tam': tam + 'px' }}>
    <Fundo nome={visual?.fundo} />
    <Boneco visual={visual} apagado={apagado} />
  </span>
)
