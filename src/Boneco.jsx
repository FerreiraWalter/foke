import { isValidElement } from 'react'
import { ITENS } from '../shared/loja.js'
import { Fundo } from './Fundo.jsx'
import { CABELOS, MASCARAS, OLHARES, ROUPAS as ROUPAS_ANIME } from './anime.jsx'
import { CABELOS_CURTOS } from './cabelos.jsx'
import { CHAPEUS } from './chapeus.jsx'
import { BOCAS_F, CABELOS_F, OLHOS_F, PESCOCO_F, ROSTO_F } from './femininas.jsx'
import { B, CABECA, Dentro, P, TRONCO } from './moldes.jsx'
import { ROSTO } from './rosto.jsx'
import { PESCOCO } from './pescoco.jsx'
import { PELES } from './peles.jsx'
import { ROUPAS } from './roupas.jsx'
import { BANDANAS, ELMOS, EQUIPAMENTO, OLHAR_TARTARUGA } from './tartarugas.jsx'

// os nomes não se repetem na loja, então basta uma lista para todas as abas
const PECAS = {
  ...CHAPEUS, ...CABELOS, ...CABELOS_CURTOS, ...CABELOS_F, ...ELMOS,
  ...ROSTO, ...MASCARAS, ...BANDANAS, ...ROSTO_F,
  ...PESCOCO, ...PESCOCO_F, ...EQUIPAMENTO,
  ...ROUPAS, ...ROUPAS_ANIME,
}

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
  ouro: <><path d="M44 59c10 4 22 4 32 0 0 17-32 17-32 0z" /><path d="M47 61c9 3 17 3 26 0l-1 5c-8 3-16 3-24 0z" fill={B} /><path d="M62 63l7-1-.5 5-6.500 1z" fill="#ffbf1f" /></>,
  chiclete: <><path {...l} d="M49 65h8" /><circle cx="68" cy="67" r="12" fill="#ff6fae" /><path d="M61 64c1-3 3-5 6-5" stroke={B} strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M59 75c6 6 17 4 21-5 0 14-16 17-21 5z" fill="#000" opacity=".14" /></>,
  sorrisao: <><path d="M37 57c14 5 32 5 46 0 0 22-46 22-46 0z" fill={B} stroke={P} strokeWidth="3.500" strokeLinejoin="round" /><path d="M39 64c13 4 29 4 42 0M49 60v11M60 61v12M71 60v11" fill="none" stroke={P} strokeWidth="1.800" /></>,
  ...BOCAS_F,
  nenhuma: null,
}

/** Peça de uma camada só é o próprio desenho; as outras dizem o que vai atrás e o que vai na frente. */
const frente = (peca) => (isValidElement(peca) ? peca : peca?.frente)

export function Boneco({ visual = {}, apagado = false, ...props }) {
  const { cor: corpo = '#f6f4ef', escuro } = ITENS[visual.corpo] ?? {}
  const pele = PELES[visual.corpo]
  const [rosto, roupa, pescoco, cabeca] = [visual.rosto, visual.roupa, visual.pescoco, visual.cabeca].map((id) => PECAS[id])
  return (
    <svg viewBox="4 -34 112 172" className={'boneco' + (apagado ? ' apagado' : '') + (escuro ? ' escuro' : '')} aria-hidden="true" {...props}>
      {rosto?.tras}
      {cabeca?.tras}
      {roupa?.tras}
      <path d={TRONCO} fill={corpo} />
      {pele && <Dentro>{pele}</Dentro>}
      <path d="M86 94c10 10 16 26 17 44H88c2-16 2-31-2-44z" fill="#000" opacity=".1" />
      <path d="M38 88c6 6 13 8 22 8s16-2 22-8c-6-3-13-5-22-5s-16 2-22 5z" fill="#000" opacity=".22" />
      {frente(roupa)}
      {pescoco?.tras}
      {frente(pescoco)}
      <path d={CABECA} fill={corpo} />
      {pele && <Dentro d={CABECA}>{pele}</Dentro>}
      {rosto?.pele}
      <path d="M96 49c0 18-14 30-36 30-14 0-25-5-31-13 7 4 15 6 25 6 24 0 36-11 38-34 3 3 4 7 4 11z" fill="#000" opacity=".12" />
      <g fill={P}>{!rosto?.semOlhos && (OLHOS[visual.olhos] ?? OLHOS.furo)}{visual.boca in BOCAS ? BOCAS[visual.boca] : BOCAS.reta}</g>
      {rosto?.frente}
      {frente(cabeca)}
    </svg>
  )
}

export const Retrato = ({ tam = 76, visual, apagado }) => (
  <span className="retrato" style={{ '--tam': tam + 'px' }}>
    <Fundo nome={visual?.fundo} />
    <Boneco visual={visual} apagado={apagado} />
  </span>
)
