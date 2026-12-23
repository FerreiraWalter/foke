import { useId } from 'react'
import { cenasAnime } from './cenasAnime.jsx'
import { dragao } from './dragao.jsx'
import { cenasFemininas } from './femininas.jsx'
import { esgoto } from './esgoto.jsx'
import { lamen } from './lamen.jsx'
import { lava } from './lava.jsx'

// Fundos no espírito das fotos de exibição do messenger. Servem de foto e de capa,
// então o assunto fica nas laterais e o meio sobra para o boneco.
const g = (id, ...cores) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    {cores.map((c, i) => <stop key={i} offset={i / (cores.length - 1)} stopColor={c.slice(0, 7)} stopOpacity={c.length > 7 ? 0 : 1} />)}
  </linearGradient>
)
const cheio = (id) => <rect width="160" height="100" fill={`url(#${id})`} />
const vezes = (n, f) => Array.from({ length: n }, (_, i) => f(i))
// posição "aleatória" fixa, para estrelas e bolhas não pularem a cada render
const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }
const estrelas = (n, alto) => vezes(n, (i) => <circle key={i} cx={sorte(i, 1) * 160} cy={sorte(i, 2) * alto} r={0.4 + sorte(i, 3) * 0.8} fill="#fff" />)

const Peixe = ({ x, y, e = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${e} ${Math.abs(e)})`} fill={cor}><path d="M-8 0c4-6 12-6 16 0-4 6-12 6-16 0zM-6 0l-7-5v10z" /><circle cx="4" cy="-1" r="1" fill="#04263f" /></g>
const Carpa = ({ x, y, r, cor, mancha }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-6-4l-8-8 4 11zM-6 4l-8 8 4-11zM-24 0l-13-8c2 6 2 10 0 16z" fill={cor} opacity=".75" />
    <path d="M18 0C16-8-6-9-26 0-6 9 16 8 18 0z" fill={cor} /><path d="M8-5C2-8-5-6-6-1-2 3 8 2 8-5zM-10-3c-6 0-9 2-10 3 3 3 9 2 10-3z" fill={mancha} /><path d="M13-3h.1M13 3h.1" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
  </g>
)

const CENAS = {
  colina: (i) => <><defs>{g(i, '#1c6fe0', '#74b8ff', '#d6efff')}{g(i + 'b', '#8fd03c', '#2f8420')}</defs>{cheio(i)}
    <g fill="#fff"><path d="M14 27c0-5 7-6 9-3 2-7 13-7 15 0 5-2 9 1 9 4 0 2-33 2-33-1z" /><path d="M110 40c0-6 8-7 10-3 3-8 15-7 17 1 5-2 10 1 10 4 0 2-37 1-37-2z" opacity=".9" /><path d="M94 14c0-3 5-4 6-1 3-3 9-2 9 2 0 1-15 1-15-1z" opacity=".7" /></g>
    <path d="M0 80C50 60 100 62 160 72v28H0z" fill="#5da82c" /><path d="M0 74C40 52 90 58 160 84v16H0z" fill={`url(#${i}b)`} /></>,

  telazul: () => <><rect width="160" height="100" fill="#0a37c4" /><g fill="#fff"><rect x="12" y="14" width="44" height="7" /><rect x="12" y="29" width="28" height="3" opacity=".9" /><rect x="12" y="36" width="34" height="3" opacity=".9" /><rect x="12" y="43" width="20" height="3" opacity=".9" /><rect x="12" y="58" width="26" height="3" opacity=".9" /><rect x="12" y="65" width="32" height="3" opacity=".9" /></g>
    <g transform="translate(114 22)"><rect width="38" height="28" fill="#c8c8c8" /><path d="M0 28V0h38" fill="none" stroke="#fff" strokeWidth="1.5" /><rect x="2" y="2" width="34" height="6" fill="#000c78" /><circle cx="9" cy="16" r="4.5" fill="#e3202b" /><path d="M7 14l4 4M11 14l-4 4" stroke="#fff" strokeWidth="1.4" /><path d="M17 14h15M17 18h10" stroke="#222" strokeWidth="1.6" /><rect x="12" y="22" width="14" height="4.5" fill="#dedede" stroke="#555" strokeWidth=".7" /></g>
    {vezes(5, (k) => <g key={k} transform={`translate(${118 + k * 6} ${54 + k * 7})`}><rect width="26" height="15" fill="#c8c8c8" stroke="#fff" strokeWidth=".8" /><rect x="1" y="1" width="24" height="4" fill="#000c78" /></g>)}</>,

  listra: () => <>{['#f4f4f4', '#f2d21b', '#17c7d4', '#1fb83c', '#c92fc4', '#e0232d', '#2036d6', '#101010'].map((c, k) => <rect key={c} x={k * 20} width="20.5" height="70" fill={c} />)}
    {['#2036d6', '#101010', '#c92fc4', '#101010', '#17c7d4', '#101010', '#f4f4f4', '#101010'].map((c, k) => <rect key={k} x={k * 20} y="70" width="20.5" height="9" fill={c} />)}
    {vezes(20, (k) => <rect key={k} x={k * 8} y="79" width="8.5" height="21" fill={`hsl(0 0% ${k * 5}%)`} />)}{vezes(25, (k) => <rect key={'l' + k} y={k * 4} width="160" height="1" fill="#000" opacity=".18" />)}</>,

  xadrez: (i) => <><defs>{g(i, '#2b0a5e', '#c02a92', '#ff9a5a')}</defs><rect width="160" height="56" fill={`url(#${i})`} />{estrelas(18, 30)}<circle cx="80" cy="42" r="26" fill="#ffd84f" /><path d="M50 38h60M50 45h60M50 51h60" stroke="#e8588a" strokeWidth="2.500" />
    <rect y="55" width="160" height="45" fill="#14041f" />{vezes(7, (r) => { const y = (k) => 55 + 45 * (k / 7) ** 2; return vezes(22, (c) => (c + r) % 2 ? null : <path key={`${r}-${c}`} fill="#ff5fb0" d={`M${80 + (c - 11) * (6 + (y(r) - 55) * 0.6)} ${y(r)}H${80 + (c - 10) * (6 + (y(r) - 55) * 0.6)}L${80 + (c - 10) * (6 + (y(r + 1) - 55) * 0.6)} ${y(r + 1)}H${80 + (c - 11) * (6 + (y(r + 1) - 55) * 0.6)}z`} />) })}</>,

  calcadao: () => <><rect width="160" height="100" fill="#f3efe4" />{vezes(4, (k) => <path key={k} transform={`translate(0 ${k * 27 - 12})`} d="M-20 10c14-14 26-14 40 0s26 14 40 0 26-14 40 0 26 14 40 0 26-14 40 0v13c-14-14-26-14-40 0s-26 14-40 0-26-14-40 0-26 14-40 0-26-14-40 0z" fill="#17161a" />)}
    <g stroke="#8d897e" strokeWidth=".5" opacity=".45">{vezes(25, (k) => <path key={k} d={`M0 ${k * 4}h160`} />)}{vezes(40, (k) => <path key={'v' + k} d={`M${k * 4} 0v100`} />)}</g></>,

  oceano: (i) => <><defs>{g(i, '#48d8e8', '#0f8fc4', '#07457f', '#03183d')}{g(i + 'r', '#ffffff', '#ffffff00')}</defs>{cheio(i)}
    <g fill={`url(#${i}r)`} opacity=".32"><path d="M22 0h14L18 80H-8zM56 0h9l-4 90H40zM92 0h12l28 86h-22zM126 0h9l44 70h-20z" /></g>
    <path d="M160 24c-22-12-48-8-58 6 9 13 34 17 58 10z" fill="#0b3766" /><path d="M160 34c-20 4-40 3-57-3 9 12 34 16 57 9z" fill="#7fb4cf" /><path d="M112 34l48 3M116 37l44 2" stroke="#4b86a8" strokeWidth=".8" /><circle cx="113" cy="28" r="1.300" fill="#fff" /><path d="M128 40c-2 8-8 12-13 13 1-6 3-10 6-13z" fill="#0b3766" />
    <Peixe x={24} y={36} cor="#ffb52e" /><Peixe x={40} y={48} e={0.7} cor="#ffb52e" /><Peixe x={14} y={52} e={0.6} cor="#ff7a4d" />
    <path d="M0 88c20-8 38-4 54 2s60 4 106-6v16H0z" fill="#021026" /><g fill="none" stroke="#1fae8c" strokeWidth="3.500" strokeLinecap="round"><path d="M12 94c-6-8 6-12 0-20s4-9 2-14M22 94c5-7-5-10 0-18M142 92c-6-7 5-11 0-19s4-8 1-12" /></g><path d="M128 90c-4-6-2-13 2-15M134 90c0-6 4-9 7-9M124 90c-4-3-7-7-6-10" fill="none" stroke="#ff5f7a" strokeWidth="3" strokeLinecap="round" />
    <g fill="none" stroke="#fff" strokeWidth=".9" opacity=".8"><circle cx="50" cy="28" r="2" /><circle cx="54" cy="20" r="1.300" /><circle cx="48" cy="14" r="2.600" /><circle cx="104" cy="66" r="2" /><circle cx="108" cy="58" r="1.200" /></g></>,

  poente: (i) => <><defs>{g(i, '#3c1a78', '#d43a86', '#ff8a3c', '#ffd36b')}</defs>{cheio(i)}<circle cx="80" cy="62" r="25" fill="#fff0a8" /><path d="M0 72h160v28H0z" fill="#5a1d6e" /><path d="M56 77h48M62 83h36M50 89h60M66 95h28" stroke="#ffb45c" strokeWidth="2.200" strokeLinecap="round" />
    <g fill="#210a30"><path d="M22 100c2-26 1-44-5-60l4-1c7 16 8 36 6 61z" /><path d="M19 40C10 30 2 32-4 40c8-3 15-3 23 0zM19 40C14 26 4 22-4 24c10 3 17 8 23 16zM19 40c0-14 8-20 18-20-9 4-14 10-18 20zM19 40c8-10 18-10 26-2-9-2-17-1-26 2zM19 40c8-2 15 4 18 14-6-7-11-11-18-14z" /><path d="M118 74h30l-5 7h-20zM132 73V50l13 20zM130 71V56l-9 14z" /></g></>,

  bolhas: (i) => <><defs>{g(i, '#e2ffd0', '#4fd6a4', '#0a86a8')}<radialGradient id={i + 'b'} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".45" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#fff" stopOpacity=".6" /></radialGradient></defs>{cheio(i)}
    {[[26, 66, 19], [128, 30, 22], [60, 20, 9], [108, 76, 13], [48, 90, 6], [146, 74, 8], [14, 24, 10], [90, 10, 5], [140, 92, 5]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill={`url(#${i}b)`} stroke="#fff" strokeOpacity=".7" strokeWidth=".8" /><ellipse cx={x - r * 0.4} cy={y - r * 0.5} rx={r * 0.24} ry={r * 0.13} fill="#fff" transform={`rotate(-38 ${x - r * 0.4} ${y - r * 0.5})`} /></g>)}</>,

  girassol: (i) => <><defs>{g(i, '#2a83e8', '#a6dcff')}</defs>{cheio(i)}
    {[[24, 62, 0.62], [138, 58, 0.7], [80, 30, 0.5]].map(([x, y, e]) => <g key={x} transform={`translate(${x} ${y}) scale(${e})`}><path d="M0 0c4 30 2 60 0 90" stroke="#2c7a2c" strokeWidth="7" fill="none" /><path d="M2 58c14-16 28-14 34-8-10 10-22 14-34 8z" fill="#3d9636" />{vezes(18, (k) => <path key={k} d="M0-20c-9-12-7-26 0-36 7 10 9 24 0 36z" fill={k % 2 ? '#ff9f0a' : '#ffd52e'} transform={`rotate(${k * 20})`} />)}<circle r="22" fill="#5a2a0c" />{vezes(34, (k) => <circle key={'s' + k} r="1.300" fill="#a8631f" cx={Math.cos(k * 2.4) * Math.sqrt(k) * 3.3} cy={Math.sin(k * 2.4) * Math.sqrt(k) * 3.3} />)}</g>)}</>,

  fitas: () => <><rect width="160" height="100" fill="#fff3d6" />{['#e8202f', '#ffb800', '#0a9b4a', '#1565e0', '#ff5fa8', '#7a2fd0', '#ff7a14', '#12b7c4', '#e8202f', '#ffb800', '#0a9b4a', '#1565e0', '#ff5fa8', '#7a2fd0'].map((c, k) => { const x = k * 12 - 2; const b = (k % 3) * 3 - 3; return <g key={k}><path d={`M${x} 0c${4 + b} 24-${5 + b} 44 ${b} 66s${3 - b} 22 ${2 - b} 34h9c2-12 0-20 ${b - 1}-34s${5 + b}-42 ${b}-66z`} fill={c} /><path d={`M${x + 5} 8v30M${x + 4 + b} 56v26`} stroke="#fff" strokeWidth="1.400" strokeDasharray="1.5 1.8 3 1.8" opacity=".85" /></g> })}<path d="M0 10c50 7 110 7 160 0" stroke="#5a3a1c" strokeWidth="3" fill="none" /></>,

  carpas: (i) => <><defs>{g(i, '#1b8f86', '#0a4f5c')}</defs>{cheio(i)}<g fill="none" stroke="#7fe0d0" opacity=".45"><circle cx="30" cy="34" r="12" /><circle cx="30" cy="34" r="20" /><circle cx="128" cy="70" r="10" /><circle cx="128" cy="70" r="18" /><circle cx="128" cy="70" r="27" /></g>
    <Carpa x={34} y={58} r={-52} cor="#fff6ea" mancha="#f0431f" /><Carpa x={122} y={34} r={128} cor="#ff8a1f" mancha="#fff1d8" /><Carpa x={92} y={86} r={12} cor="#fff6ea" mancha="#23252e" />
    <g fill="#3fae55"><path d="M8 14a15 15 0 1 0 14-10L10 9z" /><path d="M150 96a17 17 0 1 0-14-22l12 6z" /><path d="M150 12a9 9 0 1 0-9 5l3-6z" fill="#58c46a" /></g><g transform="translate(14 14)">{vezes(8, (k) => <path key={k} d="M0 0c-3-4-2-8 0-10 2 2 3 6 0 10z" fill="#ff9cc8" transform={`rotate(${k * 45})`} />)}<circle r="2" fill="#ffd84f" /></g></>,

  cidade: (i) => <><defs>{g(i, '#1a0f4a', '#7a2a8c', '#ff6a7a')}</defs>{cheio(i)}{estrelas(16, 34)}<circle cx="122" cy="28" r="15" fill="#ffe9b8" /><g fill="#f0cf92"><circle cx="117" cy="24" r="3" /><circle cx="127" cy="33" r="4" /><circle cx="127" cy="21" r="1.800" /></g>
    <path d="M0 100V56h12V42h16v18h12V34h14v30h14V50h18v16h12V40h16v22h12V48h16v14h18v38z" fill="#4b1c6b" />
    <path d="M0 100V68h20V52h6v-8h3v8h7v22h14v-14h20v18h20V58h22v20h14V60h20v12h14v28z" fill="#160728" />
    {vezes(46, (k) => { const x = 3 + (k % 23) * 7; const y = 80 + Math.floor(k / 23) * 9; return sorte(k, 5) > 0.35 ? <rect key={k} x={x} y={y} width="3" height="4" fill={sorte(k, 6) > 0.8 ? '#5ef0ff' : '#ffd24a'} /> : null })}<path d="M23 58h3M30 58h3M23 65h3M30 65h3M94 64h3M102 64h3M94 71h3M122 66h3M130 66h3" stroke="#ffd24a" strokeWidth="4" /></>,

  aurora: (i) => <><defs>{g(i, '#050a24', '#0b2148', '#12465a')}{g(i + 'v', '#7dffb000', '#34f59a', '#34f59a00')}{g(i + 'r', '#d05cff00', '#a04dff', '#a04dff00')}{g(i + 'l', '#0f4a5c', '#061528')}</defs>{cheio(i)}{estrelas(44, 60)}
    <g opacity=".85">{vezes(40, (k) => { const y = 8 + Math.sin(k * 0.24) * 9 + Math.sin(k * 0.61) * 4; return <rect key={k} x={k * 4} y={y - 9} width="4.300" height={36 + sorte(k, 4) * 13} fill={`url(#${i}r)`} opacity={0.35 + sorte(k, 7) * 0.5} /> })}{vezes(54, (k) => { const y = 21 + Math.sin(k * 0.17 + 2) * 11 + Math.sin(k * 0.5) * 3; return <rect key={'v' + k} x={k * 3} y={y - 11} width="3.200" height={34 + sorte(k, 8) * 15} fill={`url(#${i}v)`} opacity={0.4 + sorte(k, 9) * 0.6} /> })}</g>
    <path d="M0 78l20-24 12 11 18-25 22 28 14-10 20 14 22-30 14 16 18-12v36H0z" fill="#0a1a38" /><path d="M50 40l-9 12.500 5-2 4 5 4-6 6 3zM128 42l-8 11 5-1 3 4 4-5 5 1zM20 54l-6 7 6-1 6 1z" fill="#d9f4ff" />
    <path d="M0 80h160v20H0z" fill={`url(#${i}l)`} /><path d="M10 86h42M66 91h50M104 85h44M24 95h30" stroke="#4ff0a8" strokeWidth="1.300" opacity=".5" strokeLinecap="round" />
    <g fill="#030a18"><path d="M8 82l6-18 6 18zM18 83l5-14 5 14zM144 82l6-20 6 20zM136 83l5-13 5 13z" /><path d="M112 82v-8l8-6 8 6v8z" /></g><rect x="117" y="75" width="5" height="5" fill="#ffc53d" /></>,

  abducao: (i) => <><defs>{g(i, '#07122e', '#1b3a6b', '#3c6f8a')}{g(i + 'f', '#e6ff7a', '#e6ff7a00')}</defs>{cheio(i)}{estrelas(34, 60)}
    <path d="M0 80c30-12 60-8 90-2s50 2 70-6v28H0z" fill="#0d2a1e" /><path d="M24 26L2 92h62L42 26z" fill={`url(#${i}f)`} opacity=".85" />
    <path d="M20 17c0-17 26-17 26 0z" fill="#8ff0ff" /><path d="M25 14c1-5 4-7 7-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /><ellipse cx="33" cy="21" rx="29" ry="7.500" fill="#aeb7c6" /><path d="M4 21c0 10 58 10 58 0-10 6-48 6-58 0z" fill="#5f6a80" /><g fill="#ff4d6a"><circle cx="13" cy="23" r="2" /><circle cx="53" cy="23" r="2" /></g><g fill="#ffe14d"><circle cx="26" cy="25.500" r="2" /><circle cx="40" cy="25.500" r="2" /></g>
    <g transform="translate(33 58) rotate(-18)"><path d="M-11-5h18c4 0 5 3 5 6v5h-23z" fill="#fff" /><path d="M-6-5h7c0 5-6 6-7 0zM5 0c3-2 7 0 7 3v3H7c-3 0-4-4-2-6z" fill="#1c1c22" /><path d="M-9 5v7M-4 5v6M4 5v7M9 5v6" stroke="#fff" strokeWidth="2.500" /><path d="M12-6h8l1 5c-2 5-7 5-9 0z" fill="#fff" /><path d="M14 0h7c0 4-6 4-7 0z" fill="#ff9cb0" /><path d="M11-7l-3-1M20-7l3-1M-11-4c-4 0-4 4-5 7" stroke="#fff" strokeWidth="1.500" fill="none" /></g>
    <g fill="#061710"><path d="M118 80V60l14-9 14 9v20zM148 80V58c0-6 9-6 9 0v22z" /></g><rect x="127" y="64" width="9" height="8" fill="#ffc53d" /><path d="M131.500 64v8M127 68h9" stroke="#061710" /></>,

  disco: (i) => <><defs><radialGradient id={i} cx=".5" cy=".35" r=".8"><stop offset="0" stopColor="#5a1a9e" /><stop offset="1" stopColor="#12052a" /></radialGradient></defs>{cheio(i)}
    <g opacity=".5"><path d="M26 22L-10 100h34z" fill="#ff2e8a" /><path d="M26 22l14 78h32z" fill="#22d3ee" /><path d="M134 22l36 78h-34z" fill="#ffd21f" /><path d="M134 22l-14 78H88z" fill="#4ade80" /></g>
    {vezes(4, (y) => vezes(9, (x) => { const t = 66 + y * 9; const e = 14 + y * 4; const p = 14 + (y + 1) * 4; return <path key={`${x}${y}`} d={`M${80 + (x - 4.5) * e} ${t}h${e}L${80 + (x - 3.5) * p} ${t + 9}h${-p}z`} fill={['#ff2e8a', '#22d3ee', '#ffd21f', '#8b5cf6', '#4ade80'][(x * 2 + y * 3) % 5]} stroke="#12052a" strokeWidth="1.200" /> }))}
    {[26, 134].map((x) => <g key={x}><path d={`M${x} 0v8`} stroke="#ccc" /><clipPath id={i + x}><circle cx={x} cy="22" r="14" /></clipPath><g clipPath={`url(#${i}${x})`}>{vezes(49, (k) => <rect key={k} x={x - 14 + (k % 7) * 4} y={8 + Math.floor(k / 7) * 4} width="3.600" height="3.600" fill={`hsl(${220 + sorte(k, 2) * 90} ${40 + sorte(k, 5) * 40}% ${45 + sorte(k, 3) * 50}%)`} />)}</g></g>)}</>,

  ...cenasAnime(g, sorte),
  ...cenasFemininas,
  esgoto,
  dragao,
  lamen,
  lava,
}

export function Fundo({ nome }) {
  const id = useId()
  const cena = CENAS[nome]
  return cena ? <svg className="fundo" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{cena(id)}</svg> : null
}
