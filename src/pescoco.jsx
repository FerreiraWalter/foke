// O que vai pendurado ou enrolado no pescoço, por cima de qualquer roupa.
// O boneco não tem pescoço desenhado: por isso tudo aqui sai de trás da cabeça (y < 76) e desce encostado no ombro.
import { Chama, Dentro, fio, Par, Sombra } from './moldes.jsx'
import { aoLongo, area, fita, lado, n1, vezes } from './traco.js'

/** A linha de todo colar: o fino, rente ao pescoço, e o cheio, para peças grandes. */
export const COLAR = [[43, 70], [44.500, 84], [50.500, 97], [60, 102], [69.500, 97], [75.500, 84], [77, 70]]
const CHEIO = [[38, 70], [37, 85], [44.500, 100], [60, 107], [75.500, 100], [83, 85], [82, 70]]
const linhaDo = (pts) => 'M' + fita(pts, () => 0, 40).map((q) => lado(q, 0)).join('L')

/** Corrente de elos, com contorno: um de frente, um de lado. */
const Elos = ({ pontos, cor, w = 2.6 }) => <>{pontos.map(({ x, y, g }, i) => <ellipse key={i} cx={x} cy={y} rx="4.700" ry={i % 2 ? 1.300 : 3.200} transform={`rotate(${g} ${x} ${y})`} {...fio(cor.linha, w + 2)} />)}{pontos.map(({ x, y, g }, i) => <ellipse key={i} cx={x} cy={y} rx="4.700" ry={i % 2 ? 1.300 : 3.200} transform={`rotate(${g} ${x} ${y})`} {...fio(i % 2 ? cor.sombra : cor.base, w)} />)}{pontos.map(({ x, y, g }, i) => (i % 2 ? null : <path key={i} transform={`translate(${x} ${y}) rotate(${g})`} d="M-3-3h3.500" {...fio(cor.luz, 1.200)} />))}</>
const OURO = { base: '#ffc526', sombra: '#c98a08', linha: '#5f3a02', luz: '#fff3b8' }
const PRATA = { base: '#dfe5ee', sombra: '#98a2b3', linha: '#363d4b', luz: '#ffffff' }

const Flor = ({ x, y, g, e = 1, cor }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}>{vezes(5, (k) => <path key={k} transform={`rotate(${k * 72})`} d="M0 0C-5-3-6-9-2.500-11-1-11.700 0-10.500 0-10c0-.5 1-1.700 2.500-1C6-9 5-3 0 0z" fill={cor[0]} stroke={cor[1]} strokeWidth="1" strokeLinejoin="round" />)}{vezes(5, (k) => <path key={k} transform={`rotate(${k * 72})`} d="M0-2v-4.500" {...fio(cor[2], 1.200)} />)}<circle r="2.400" fill="#ffd94a" stroke="#a45f06" strokeWidth=".8" /></g>
const FLORES = [['#ff4f86', '#7d0a35', '#ffc0d6'], ['#ffb02e', '#8a4a00', '#fff0b8'], ['#fdfbf4', '#7c7f92', '#ffd0e0'], ['#a45cf0', '#3c1278', '#e4ccff']]

const Alho = ({ x, y, g }) => <g transform={`translate(${x} ${y}) rotate(${g})`} strokeLinejoin="round"><path d="M-1.500-10h3l1 5.500C8-2 10 2.500 8.500 7 6 11.500-6 11.500-8.500 7-10 2.500-8-2-2.500-4.500z" fill="#f8f3ea" stroke="#5e4a5c" strokeWidth="1.200" /><path d="M2.500-4.500C8-2 10 2.500 8.500 7 7.300 9.200 3.800 10.300 0 10.300 5 6 5 0 2.500-4.500z" fill="#d9c7d8" /><path d="M0-6C-3 0-3 5 0 10M-2-4.500C-6-1-7 3-5.500 8M2-4.500C6-1 7 3 5.500 8" {...fio('#b08fb0', 1)} /><path d="M-5.500 0c-.8 1.300-1.200 2.700-1 4" {...fio('#fff', 1.500)} /></g>

// ---- gola de babados: cada gomo nasce na gola e termina num canudo redondo
const Babado = ({ n, rx, ry, cy, r, giro = 0 }) => {
  const em = (k, a, b, c) => { const t = Math.PI * (1.050 - (1.100 * (k + giro)) / n); return `${n1(60 + Math.cos(t) * a)} ${n1(c + Math.sin(t) * b)}` }
  return vezes(n, (k) => <g key={k}>
    <path d={`M${em(k, 15, 4, 77)}L${em(k, rx, ry, cy)}A${r} ${r} 0 0 0 ${em(k + 1, rx, ry, cy)}L${em(k + 1, 15, 4, 77)}z`} fill={k > n * 0.68 ? '#d3d8e4' : '#fbfcfe'} stroke="#70768c" strokeWidth="1.200" strokeLinejoin="round" />
    <path d={`M${em(k + 0.5, rx + 0.500, ry + 0.500, cy)}L${em(k + 0.5, rx * 0.88, ry * 0.85, cy - 0.500)}`} {...fio('#9aa1b5', 4.400)} /><path d={`M${em(k + 0.5, rx + 0.500, ry + 0.500, cy)}L${em(k + 0.5, rx * 0.95, ry * 0.94, cy)}`} {...fio('#5d6379', 2)} />
  </g>)
}

// ---- gato
const RABO_GATO = fita([[87, 96], [95, 105], [96, 117], [88, 127], [76, 129], [67, 123], [66, 115]], (t) => 5.400 - 1.400 * t, 60)
const CORPO_GATO = fita([[27, 97], [35, 90.500], [47, 89.500], [60, 90.500], [73, 89.500], [83, 91], [89, 97]], (t) => 7.500 + 3.200 * Math.sin(Math.PI * t) ** 0.6 - 5 * Math.max(0, t - 0.8) * 5 * 0.8, 60)
/** Listra que atravessa a fita, de uma borda até o meio. */
const listra = (q, a, b) => `M${lado(q, a)}L${lado(q, b)}`

// ---- jiboia-verde: dá a volta no pescoço, deixa o rabo de um lado e desce a cabeça do outro
const VERDE = { base: '#36c15a', sombra: '#157a3a', linha: '#062d18', luz: '#c9ffb8', barriga: '#f2e76a' }
const COBRA_RABO = fita([[41, 72], [33, 86], [29.500, 99], [31.500, 112], [39, 119], [46, 116]], (t) => 0.900 + 6.800 * (1 - t) ** 0.65, 60)
const COBRA_VOLTA = fita([[85, 70], [87, 83], [77, 94], [60, 98], [43, 94], [33, 83], [35, 70]], () => 8, 72)
const COBRA_PEITO = fita([[80, 70], [92, 83], [94, 98], [86, 109], [74, 111]], (t) => 8 - 1.200 * t, 54)
const Escamas = ({ f, de = 0, ate = f.length }) => {
  const raio = 'M' + f.filter((_, k) => k >= de && k <= ate && !((k - de) % 3)).map((q, k) => lado(q, k % 2 ? 0.12 : -0.38)).join('L')
  return <>
    <path d={area(f, -1, 1)} fill={VERDE.base} stroke={VERDE.linha} strokeWidth="1.700" strokeLinejoin="round" />
    <path d={area(f, 0.2, 0.92)} fill={VERDE.sombra} opacity=".45" /><path d={area(f, 0.6, 0.93)} fill={VERDE.barriga} /><path d={f.map((q, k) => (k % 2 || k < 2 ? '' : `M${lado(q, 0.62)}L${lado(q, 0.9)}`)).join('')} {...fio('#a8952a', 0.700)} />
    <path d={raio} {...fio(VERDE.sombra, 4)} /><path d={raio} {...fio('#f4ffe9', 2)} />
    <path d={'M' + f.map((q) => lado(q, -0.72)).join('L')} {...fio(VERDE.luz, 1.400)} strokeDasharray="9 4 3 6" />
  </>
}

export const PESCOCO = {
  cachecol: <g strokeLinejoin="round">
    <path d="M45.500 126l-1 8M49.500 127l-.5 8M53.500 127.500v8M57.500 127.500l.5 8M67.500 123l1.500 7M71 122l2 7M74.500 121l2.500 7M78 119.500l3 6.500" {...fio('#4d0a14', 4)} /><path d="M45.500 126l-1 8M49.500 127l-.5 8M53.500 127.500v8M57.500 127.500l.5 8M67.500 123l1.500 7M71 122l2 7M74.500 121l2.500 7M78 119.500l3 6.500" {...fio('#cf3a44', 2.200)} />
    <path d="M60 97l11-3 9.500 26.500c-4 2.500-9 4-14 4.500z" fill="#a62a35" stroke="#4d0a14" strokeWidth="1.400" /><path d="M64 110l12.700-3.500 1.700 4.700L64.900 115z" fill="#dcc08c" />
    <path d="M50 97l12 1-2 30.500c-6 .5-12-.2-17.500-2z" fill="#cf3a44" stroke="#4d0a14" strokeWidth="1.400" /><path d="M46.700 109.500l14.700 1.500-.4 5-15.300-1.800zM44.500 118.500l16 1.800-.3 4.200-16.800-1.700z" fill="#f2dcae" /><path d="M58 98l4 .3-2 30.200-4 .1c1.500-9 2-20 2-30.600z" fill="#000" opacity=".2" />
    <path d="M31 84c-1 13 13 20.500 29 20.500S90 97 89 84z" fill="#a62a35" stroke="#4d0a14" strokeWidth="1.400" /><Dentro d="M31 84c-1 13 13 20.500 29 20.500S90 97 89 84z"><path d="M40 90l-6 16M49 94l-2 14M71 94l2 14M80 90l6 16" {...fio('#dcc08c', 4.500)} strokeLinecap="butt" /></Dentro><path d="M31 84c-1 13 13 20.500 29 20.500S90 97 89 84" {...fio('#4d0a14', 1.400)} />
    <path d="M36 70c-8 7-8 20 3 25.500 12 5.500 30 5.500 42 0C92 90 92 77 84 70c-8 9-40 9-48 0z" fill="#cf3a44" stroke="#4d0a14" strokeWidth="1.400" /><Dentro d="M36 70c-8 7-8 20 3 25.500 12 5.500 30 5.500 42 0C92 90 92 77 84 70c-8 9-40 9-48 0z"><path d="M39 66l-9 30M49 72l-4 30M71 72l4 30M81 66l9 30" {...fio('#f2dcae', 5)} strokeLinecap="butt" />{vezes(20, (k) => <path key={k} d={`M${n1(31 + k * 2.950)} ${n1(82 + Math.sin((k / 19) * Math.PI) * 7)}l1.300 2 1.300-2`} {...fio('#7e1522', 0.900)} />)}<Sombra d="M82 64h16v36H70c8-7 13-20 12-36z" /></Dentro>
    <path d="M52 90c5-2.500 11-2.500 16 0 3 5 2.500 11.500-1 15-4 2-10 2-14 0-3.500-3.500-4-10-1-15z" fill="#e04852" stroke="#4d0a14" strokeWidth="1.400" /><path d="M55 95c3.300-1.300 6.700-1.300 10 0M54.500 100c3.500-1.200 7.500-1.200 11 0" {...fio('#7e1522', 1.300)} /><path d="M33.500 80c.7-2 1.700-3.700 3-5M55 91.800c1.500-.6 3-.9 4.700-1" {...fio('#ffb0b5', 1.900)} />
  </g>,

  borboleta: <g strokeLinejoin="round">
    <path d="M43 72C44 87 52 91 60 91s16-4 17-19l2.500 9C76 94 68 97 60 97s-16-3-19.500-16z" fill="#5d1287" stroke="#2f0647" strokeWidth="1.300" />
    <path d="M57.500 96C51 87 41 83.500 35 86c-3.500 6-3.500 17 0 23 8 1.700 16-2.500 22.500-11zM62.500 96C69 87 79 83.500 85 86c3.500 6 3.500 17 0 23-8 1.700-16-2.500-22.500-11z" fill="#8a28bd" stroke="#2f0647" strokeWidth="1.500" />
    <path d="M57.500 98C51 106.500 43 110.700 35 109c-1.300-2-2.200-4.700-2.600-7.500 8 2 16.600.700 25.100-4.500zM62.500 98c6.500 8.500 14.500 12.700 22.500 11 3.500-6 3.500-17 0-23 1.700 12-8 14.500-22.500 11z" fill="#5d1287" /><path d="M55 95l-13-4.500M55 99l-11 3.500M65 95l13-4.500M65 99l11 3.500" {...fio('#3e0a5e', 1.500)} />
    <g fill="#ffd257" stroke="#7a4b05" strokeWidth=".7"><circle cx="39.500" cy="90" r="2" /><circle cx="37.500" cy="98.500" r="2" /><circle cx="45" cy="104.500" r="2" /><circle cx="47.500" cy="90.500" r="1.600" /><circle cx="80.500" cy="90" r="2" /><circle cx="82.500" cy="98.500" r="2" /><circle cx="75" cy="104.500" r="2" /><circle cx="72.500" cy="90.500" r="1.600" /></g>
    <rect x="54.300" y="90" width="11.400" height="14" rx="4.500" fill="#a545d8" stroke="#2f0647" strokeWidth="1.500" /><path d="M61.700 90.700c2.200.3 3.500 1.800 3.500 3.800v5c0 2.200-1.500 3.700-3.500 3.900 1.500-4 1.500-8.700 0-12.700z" fill="#5d1287" /><path d="M57 94v4.500M36.700 88c2.500-.8 5.500-.4 8.300 1" {...fio('#f0ccff', 1.800)} />
  </g>,

  gravata: <g strokeLinejoin="round">
    <path d="M55.500 100l-6.500 24 11 13 11-13-6.500-24z" fill="#b52546" stroke="#47051a" strokeWidth="1.500" /><Dentro d="M55.500 100l-6.500 24 11 13 11-13-6.500-24z"><path d="M46 110l24 14M46 120l24 14M50 101l20 12" {...fio('#ffcf6b', 2.800)} /><path d="M46 114.500l24 14M46 104.500l24 14" {...fio('#7f1230', 1.200)} /><Sombra d="M61 98h12v41H60c4-14 4-28 1-41z" o={0.25} /></Dentro><path d="M54.300 111l-2 9.500" {...fio('#ff9db0', 1.700)} />
    <path d="M53 91.500h14l-2.300 10.500h-9.400z" fill="#cf3155" stroke="#47051a" strokeWidth="1.500" /><path d="M61.700 91.500h5.300L64.700 102h-3z" fill="#8c1534" />
    <Par><path d="M60 95L47 71c-4 4-7.500 10-9.500 17.500L49.500 106z" fill="#fff" stroke="#6b7083" strokeWidth="1.300" /><path d="M49.500 106L60 95l-1.800-3.300L49 101.500 39 87l-1.500 1.500z" fill="#c9cddb" /></Par>
  </g>,

  corrente: <>
    <Elos pontos={aoLongo(COLAR, 14)} cor={OURO} />
    <g strokeLinejoin="round"><path d="M57 102.500h6v5.500h-6z" fill={OURO.sombra} stroke={OURO.linha} strokeWidth="1.200" /><circle cx="60" cy="119" r="12.500" fill={OURO.base} stroke={OURO.linha} strokeWidth="1.500" /><path d="M64 107.200a12.500 12.500 0 0 1 0 23.600c4-7 4-16.600 0-23.600z" fill={OURO.sombra} /><circle cx="60" cy="119" r="9" fill="#7a2a02" /><Chama x={59.500} y={121} e={0.640} cor="#ff7a1f" /><Chama x={59.800} y={122.700} e={0.360} cor="#ffe99a" /><path d="M51 114.500c1.200-3 3.300-5 6-6" {...fio(OURO.luz, 2)} />{vezes(10, (k) => { const a = (k / 10) * Math.PI * 2; return <circle key={k} cx={n1(60 + Math.cos(a) * 10.800)} cy={n1(119 + Math.sin(a) * 10.800)} r="1.100" fill="#e9fbff" stroke="#5aa6c4" strokeWidth=".5" /> })}</g>
  </>,

  gola: <g>
    <Babado n={10} rx={32} ry={20} cy={82} r={5.200} /><path d="M41 74C44 91 76 91 79 74z" fill="#e4e8f0" stroke="#70768c" strokeWidth="1.200" strokeLinejoin="round" /><path d="M46 80l-2.500 4M52 84l-1.500 4M60 86v4M68 84l1.500 4M74 80l2.500 4" {...fio('#9aa1b5', 1.300)} />
  </g>,

  cracha: <g strokeLinejoin="round">
    <path d="M44 70c.5 16 5 29 13.500 39M76 70c-.5 16-5 29-13.500 39" {...fio('#064a30', 6.800)} /><path d="M44 70c.5 16 5 29 13.500 39M76 70c-.5 16-5 29-13.500 39" {...fio('#1fb57f', 4.600)} /><path d="M44.500 78c1.300 12 5 21.500 11 29M75.500 78c-1.300 12-5 21.500-11 29" {...fio('#c9ffe6', 1.200)} strokeDasharray="3 3" /><rect x="54.500" y="104.500" width="11" height="8.500" rx="2.500" fill={PRATA.base} stroke={PRATA.linha} strokeWidth="1.200" /><path d="M57 107h4" {...fio('#fff', 1.500)} />
    <rect x="40" y="111" width="40" height="26" rx="4" fill="#fdfcf7" stroke="#2f3a44" strokeWidth="1.500" /><path d="M40.700 115c0-2 1.300-3.300 3.300-3.300h32c2 0 3.300 1.300 3.300 3.300v3.500H40.700z" fill="#1fb57f" /><path d="M56 114.700h8" {...fio('#064a30', 2)} />
    <rect x="44" y="121" width="13" height="13" rx="1.500" fill="#ffc94a" stroke="#2f3a44" strokeWidth=".9" /><path d="M45 133.500c0-4 11-4 11 0z" fill="#fff" /><ellipse cx="50.500" cy="126" rx="4" ry="3.500" fill="#fff" /><path d="M49 125.700h.1M52 125.700h.1M49.500 127.900h2" {...fio('#0b0b0b', 1)} /><path d="M61 123h14M61 127h9" {...fio('#4a5763', 1.900)} /><path d="M61.500 131v3M63.500 131v3M65 131v3M67.500 131v3M69.500 131v3M71 131v3M73.500 131v3" stroke="#2f3a44" strokeWidth="1" /><path d="M74 111.700h2c2 0 3.300 1.300 3.300 3.300v18c0 1.700-1.300 3.300-3.300 3.300h-2.500c2.500-7 2.500-17 .5-24.600z" fill="#000" opacity=".1" />
  </g>,

  camera: <g strokeLinejoin="round">
    <path d="M36 87c0 10 2 15 6 20M84 87c0 10-2 15-6 20" {...fio('#2e1607', 7)} /><path d="M36 87c0 10 2 15 6 20M84 87c0 10-2 15-6 20" {...fio('#96592c', 4.600)} /><path d="M35.500 90c.2 6 1.500 10 4 13.500M84.500 90c-.2 6-1.500 10-4 13.500" {...fio('#e0a673', 1)} strokeDasharray="2 2" />
    <path d="M49 104l3.500-6h15l3.500 6z" fill="#aeb4be" stroke="#23262d" strokeWidth="1.400" /><path d="M55.500 100.500h9" {...fio('#4a4f5a', 2.500)} /><rect x="40" y="101" width="8" height="4" rx="1.500" fill="#d8dde5" stroke="#23262d" strokeWidth="1.200" />
    <rect x="34" y="104" width="52" height="33" rx="6" fill="#d8dde5" stroke="#23262d" strokeWidth="1.500" /><path d="M34.700 112h50.600v17.500H34.700z" fill="#5b3420" /><path d="M35 115h50M35 118.500h50M35 122h50M35 125.500h50" {...fio('#3b1f10', 0.900)} strokeDasharray="1.500 2" /><path d="M79 104h1c3.500 0 6 2.500 6 6v21c0 3.500-2.500 6-6 6h-3c3-10 4-22 2-33z" fill="#000" opacity=".22" /><path d="M38.500 108h9" {...fio('#fff', 1.900)} />
    <circle cx="60" cy="121" r="14.500" fill="#e8ecf2" stroke="#23262d" strokeWidth="1.500" /><circle cx="60" cy="121" r="11.300" fill="#1b1c22" /><circle cx="60" cy="121" r="8" fill="#22386f" stroke="#4a68b8" strokeWidth="1.200" /><circle cx="60" cy="121" r="4" fill="#0b1230" /><path d="M54.500 118.500c.8-2.500 2.500-4 5-4.500" {...fio('#bfe0ff', 2.200)} /><circle cx="63.500" cy="124.500" r="1.400" fill="#c48bff" />
    <rect x="73" y="106.500" width="9" height="4.500" rx="1" fill="#fff0a8" stroke="#23262d" strokeWidth="1" /><circle cx="41" cy="116.500" r="2.200" fill="#ff4a3a" stroke="#23262d" strokeWidth=".9" />
  </g>,

  medalha: <g strokeLinejoin="round">
    <path d="M41 70h9.500l15.500 41H56C48 99 42.500 85 41 70z" fill="#139447" stroke="#07391b" strokeWidth="1.400" /><path d="M46 72c1.500 14 6.500 27 15 39" {...fio('#ffd23e', 2.800)} strokeLinecap="butt" /><path d="M79 70h-9.500L54 111h10c8-12 13.500-26 15-41z" fill="#1fb357" stroke="#07391b" strokeWidth="1.400" /><path d="M74 72c-1.500 14-6.500 27-15 39" {...fio('#ffe06b', 2.800)} strokeLinecap="butt" />
    <rect x="53.500" y="106.500" width="13" height="5.500" rx="2" fill={OURO.sombra} stroke={OURO.linha} strokeWidth="1.200" />
    <path d={'M' + vezes(32, (k) => { const a = (k / 32) * Math.PI * 2, r = k % 2 ? 12.500 : 14.200; return `${n1(60 + Math.cos(a) * r)} ${n1(122 + Math.sin(a) * r)}` }).join('L') + 'z'} fill={OURO.base} stroke={OURO.linha} strokeWidth="1.400" /><path d="M65 109.500a13.500 13.500 0 0 1 0 25c3.500-8 3.500-17 0-25z" fill={OURO.sombra} /><circle cx="60" cy="122" r="9.500" fill="#e59f10" stroke={OURO.linha} strokeWidth="1" /><path d="M56.500 118l4.500-3v14M56 129h10" {...fio(OURO.linha, 4.600)} /><path d="M56.500 118l4.500-3v14M56 129h10" {...fio('#fff6cf', 2.700)} /><path d="M50 117.500c1.200-3.200 3.300-5.500 6.300-6.700" {...fio('#fff', 1.900)} opacity=".9" />
  </g>,

  toalha: {
    tras: <path d="M44 72h32v10c-9 4-23 4-32 0z" fill="#c5d0e0" stroke="#5a6b86" strokeWidth="1.300" />,
    frente: <Par><g strokeLinejoin="round"><path d="M46 70c-2 9-14 11-17 26l-1.500 31.500c6 2.500 14 2.500 20.500 0L50 104c.4-7 2-11.500 5.500-18-3.500-4.500-6-10-6-16z" fill="#f4f7fb" stroke="#5a6b86" strokeWidth="1.400" /><path d="M46 70c.5 9 1 12-1.500 20-2 7-1.500 10-2 15l-1.200 24c2.500-.3 4.700-.8 6.700-1.500L50 104c.4-7 2-11.500 5.500-18-3.500-4.500-6-10-6-16z" fill="#c5d0e0" /><path d="M28.200 113c6 2 14 2 21 0l-.4 5.800c-6.800 2-15 2-20.900 0z" fill="#2f7df0" /><path d="M28.500 107.500c6 1.600 14 1.600 21 0" {...fio('#2f7df0', 2)} /><path d="M34 99h.1M38 103h.1M35 92h.1M41 96h.1M43 88h.1M45 102h.1M32 123h.1M38 123.700h.1M44 123h.1M46 95h.1M47 82h.1" {...fio('#a9b8cf', 1.500)} /><path d="M31.500 98c1.300-5.500 4-9.500 8-13" {...fio('#fff', 2.200)} /><path d="M29 129l-.2 4M33 130l-.1 4M37 130.300v4M41 130.200l.1 4M45 129.400l.3 4" {...fio('#dfe7f1', 1.500)} /></g></Par>,
  },

  bandana: {
    tras: <g strokeLinejoin="round"><path d="M80 80c7-4 14-4 20 0-6 .5-9 2.500-12 6.500zM81 84c8 0 13 4 15 11-5-1-9 0-12 2.500z" fill="#b01f2e" stroke="#47040c" strokeWidth="1.400" /></g>,
    frente: <g strokeLinejoin="round">
      <path d="M37 69c-5 6-5.500 15-1 21l24 37 24-37c4.500-6 4-15-1-21-7 12-39 12-46 0z" fill="#dc2b3c" stroke="#47040c" strokeWidth="1.500" /><Dentro d="M37 69c-5 6-5.500 15-1 21l24 37 24-37c4.500-6 4-15-1-21-7 12-39 12-46 0z">
        <path d="M31 88l29 41 29-41" {...fio('#fff', 1.500)} transform="translate(0 -7)" /><path d="M31 84l29 40 29-40" {...fio('#fff', 1.500)} strokeDasharray=".1 4" transform="translate(0 -9)" />
        {[[47.500, 91, 0], [72.500, 91, 180], [60, 102, 90]].map(([x, y, g]) => <g key={x} transform={`translate(${x} ${y}) rotate(${g}) scale(.85)`}><path d="M5 0C5-5-3-6-5-1c-1 4 5 6 6 2 .5-2-2-3-2.500-1.500" {...fio('#fff', 1.700)} /><path d="M8-4h.1M7 4h.1M-8 3h.1M-7-5h.1" {...fio('#fff', 2)} /></g>)}<path d="M60 90h.1M38 82h.1M82 82h.1" {...fio('#ffd257', 2.700)} />
        <Sombra d="M80 64h14v28l-32 38c12-18 20-42 18-66z" o={0.24} /></Dentro>
      <path d="M36 83c5 6 13 9 22 9.500M44 98c4 1.500 8 4.500 11 9M84 83c-3 4-7 6.500-12 8" {...fio('#8f1220', 1.500)} /><path d="M34.700 79c.7 3 2.200 5.300 4.500 7.300" {...fio('#ff9aa4', 2)} />
    </g>,
  },

  havaiano: <>{aoLongo(CHEIO, 13, 0.06, 0.94).map(({ x, y, g }, k) => <path key={k} transform={`translate(${x} ${y}) rotate(${g})`} d="M0 1c-7 0-9 5-8 10 5 0 8-3 8-10zM0 1c7 0 9 5 8 10-5 0-8-3-8-10z" fill="#2ba35c" stroke="#0b4323" strokeWidth="1" strokeLinejoin="round" />)}{aoLongo(CHEIO, 11, 0.08, 0.92).map(({ x, y, g }, k) => <Flor key={k} x={x} y={y} g={g + k * 40} e={0.820} cor={FLORES[k % 4]} />)}</>,

  almofada: <><Par><g strokeLinejoin="round">
    <path d="M42 68C27 78 28 103 48.500 104.500" {...fio('#0e2a4d', 21.500)} /><path d="M42 68C27 78 28 103 48.500 104.500" {...fio('#3d7fd6', 18.700)} /><path d="M29.500 95c4 9 11 15 19 15.500 2 0 4-.5 5.500-1.500-6 0-17-3-24.500-14z" fill="#28579f" /><path d="M42 68C27 78 28 103 48.500 104.500" {...fio('#9cc6ff', 1.200)} strokeDasharray="2.500 2.500" /><path d="M50.500 97.500c3 1 5 3.500 5.500 6.500" {...fio('#9cc6ff', 1.500)} />
    <path d="M27 88c-.6-4 0-8 2-11.500" {...fio('#cfe4ff', 2.800)} /><path d="M35 97.500a4.300 4.300 0 1 0 4.500 5 5 5 0 0 1-4.500-5z" fill="#ffe27a" stroke="#7a4b05" strokeWidth=".8" /><path d="M31 86h.1M40 87h.1M46 109h.1M47 99.500h.1M37 78h.1" {...fio('#fff', 2.200)} />
  </g></Par></>,

  estetoscopio: <g strokeLinejoin="round">
    <path d="M44 70C41 90 47 103 60 107.500 73 103 79 90 76 70M60 110c0 13 5 18 14 17" {...fio('#0c1a2e', 6.400)} /><path d="M44 70C41 90 47 103 60 107.500 73 103 79 90 76 70M60 110c0 13 5 18 14 17" {...fio('#2a5fb0', 4)} /><path d="M42.500 80c0 11 4 19 11.500 23.500M77 82c-.7 8-3.500 14-8 18" {...fio('#a8ccff', 1.300)} />
    <path d="M55.500 104h9l-1.500 8.500h-6z" fill={PRATA.base} stroke={PRATA.linha} strokeWidth="1.300" /><circle cx="80" cy="122.500" r="9.500" fill={PRATA.base} stroke={PRATA.linha} strokeWidth="1.500" /><path d="M83 114a9 9 0 0 1 0 17c2-5.500 2-11.500 0-17z" fill={PRATA.sombra} /><circle cx="80" cy="122.500" r="6" fill="#f4f7fb" stroke={PRATA.sombra} strokeWidth="1.300" /><path transform="translate(80 123) scale(.5)" d="M0 7C-9 1-9-6-4.500-7-2-7.500-.5-6 0-4.500.5-6 2-7.500 4.500-7 9-6 9 1 0 7z" fill="#e8344a" /><path d="M73.500 119c.7-1.700 2-3 3.500-3.800" {...fio('#fff', 1.900)} />
  </g>,

  coleira: <g strokeLinejoin="round">
    {aoLongo([[40.500, 80], [46, 89.500], [60, 93.500], [74, 89.500], [79.500, 80]], 9).map(({ x, y, g }, k) => <g key={k} transform={`translate(${x} ${y}) rotate(${g})`}><path d="M-3.700-1L0 12 3.700-1z" fill={PRATA.base} stroke={PRATA.linha} strokeWidth="1.200" /><path d="M.500-1L0 12 3.700-1z" fill={PRATA.sombra} /></g>)}
    <path d="M42.500 71C44 88 76 88 77.500 71l3 10.500C76 94 68 97 60 97s-16-3-20.500-15.500z" fill="#2b2533" stroke="#08060b" strokeWidth="1.500" /><path d="M77.500 71l3 10.500C76 94 68 97 60 97c8-3 15-12 17.500-26z" fill="#15111a" /><path d="M42.500 82C47 95 73 95 77.500 82" {...fio('#7d6f92', 1.100)} strokeDasharray="2 2.300" /><path d="M43 79c1.200 3.500 3 6 5.500 7.800" {...fio('#a898c0', 1.600)} />
    <circle cx="60" cy="98.500" r="4.700" {...fio(PRATA.linha, 4)} /><circle cx="60" cy="98.500" r="4.700" {...fio(PRATA.base, 2.200)} /><path d="M56.500 102.500c1 1.500 6 1.500 7 0l3.500 11c-1.500 5-12.500 5-14 0z" fill="#e33b4e" stroke="#4d0612" strokeWidth="1.300" /><Chama x={59.700} y={110.500} e={0.480} cor="#ffe27a" />
  </g>,

  dente: <g strokeLinejoin="round">
    <path d={linhaDo(COLAR)} {...fio('#2a1508', 3.800)} /><path d={linhaDo(COLAR)} {...fio('#a9713f', 1.900)} strokeDasharray="3 2" />
    {aoLongo(COLAR, 9, 0.1, 0.9).map(({ x, y, g }, k) => (Math.abs(k - 4) < 2 ? null : k % 2 ? <g key={k} transform={`translate(${x} ${y}) rotate(${g * 0.4})`}><path d="M-4.200-2c2.500-1.300 6-1.300 8.500 0L.4 10.500z" fill="#fdf8ea" stroke="#5c4a2c" strokeWidth="1.200" /><path d="M1.700-2.700c.9 0 1.700.3 2.600.7L.4 10.500z" fill="#d3c39b" /></g> : <circle key={k} cx={x} cy={y} r="3.500" fill={k % 8 ? '#e8543a' : '#1fb5a8'} stroke="#2a1508" strokeWidth="1.200" />))}
    <path d="M48.500 104c7.500-3.300 15.500-3.300 23 0 .5 3-1 5-3 6 0 9-2.700 18.500-8.500 25-5.800-6.500-8.500-16-8.500-25-2-1-3.500-3-3-6z" fill="#fdf8ea" stroke="#5c4a2c" strokeWidth="1.500" /><path d="M64 101.800c2.700.3 5.200 1 7.500 2.200.5 3-1 5-3 6 0 9-2.700 18.500-8.500 25 4-10.500 5.300-22 4-33.200z" fill="#d3c39b" /><path d="M49.500 107.500c6.500-2.300 14.500-2.300 21 0" {...fio('#b09b6b', 1.500)} /><path d="M54.500 111.500c.3 5 1.200 9 2.700 12.700" {...fio('#fff', 2.500)} /><path d="M56 97.500h8v6.500h-8z" fill="#a9713f" stroke="#2a1508" strokeWidth="1.300" /><path d="M56 100.700h8" {...fio('#2a1508', 1)} />
  </g>,

  alho: <><path d={linhaDo(CHEIO)} {...fio('#4a3a1c', 4.400)} /><path d={linhaDo(CHEIO)} {...fio('#cdb27a', 2.500)} strokeDasharray="2.500 1.500" />{[0, 6, 1, 5, 2, 4, 3].map((k) => { const { x, y, g } = aoLongo(CHEIO, 7, 0.14, 0.86)[k]; return <Alho key={k} x={x} y={y + 5} g={g * 0.350} /> })}</>,

  fones: <g strokeLinejoin="round">
    <path d="M31 100C26 74 94 74 89 100" {...fio('#0d0d14', 9)} /><path d="M31 100C26 74 94 74 89 100" {...fio('#3b3b4c', 6)} />
    <Par><g transform="translate(35 107) rotate(16)"><path d="M-3-17c-5 0-8 3-8 8V9c0 5 3 8 8 8z" fill="#16161f" stroke="#0d0d14" strokeWidth="1.500" /><rect x="-4" y="-18" width="16" height="36" rx="8" fill="#3b3b4c" stroke="#0d0d14" strokeWidth="1.500" /><path d="M7-17.500c3 .8 5 3.800 5 7.500v20c0 3.700-2 6.700-5 7.500 2-11 2-24 0-35z" fill="#22222f" /><ellipse cx="4" cy="0" rx="5" ry="11" fill="#12121a" stroke="#ff3d8b" strokeWidth="2" /><Chama x={3.800} y={1} e={0.560} cor="#ff3d8b" /><path d="M-1-13c.8-1.500 2-2.300 3.500-2.500" {...fio('#9d9db8', 1.700)} /></g></Par>
  </g>,

  relogio: <>
    <Elos pontos={aoLongo(COLAR, 14)} cor={OURO} />
    <g strokeLinejoin="round"><rect x="55.500" y="99.500" width="9" height="6.500" rx="2.500" fill={OURO.sombra} stroke={OURO.linha} strokeWidth="1.300" /><circle cx="60" cy="119" r="16" fill={OURO.base} stroke={OURO.linha} strokeWidth="1.600" /><path d="M66 104.200a16 16 0 0 1 0 29.600c4.500-8.500 4.500-21 0-29.600z" fill={OURO.sombra} /><circle cx="60" cy="119" r="12.300" fill="#fffdf4" stroke={OURO.linha} strokeWidth="1.200" /><path d="M66 108.300a12.300 12.300 0 0 1-4 22.900c5.500-5.500 7-14.500 4-22.900z" fill="#dcd6c2" />
      {vezes(12, (k) => <path key={k} transform={`rotate(${k * 30} 60 119)`} d={k % 3 ? 'M60 108.700v1.300' : 'M60 108.700v3'} {...fio('#1a1410', k % 3 ? 1.200 : 2.200)} />)}<path d="M60 119l-5-3.700" {...fio('#1a1410', 2.700)} /><path d="M60 119l3.200-7.500" {...fio('#1a1410', 1.800)} /><path d="M60 119l4.500 6" {...fio('#e0263c', 1.100)} /><circle cx="60" cy="119" r="1.700" fill="#e0263c" /><path d="M47.500 114c1.400-3.400 3.700-6 7-7.500" {...fio(OURO.luz, 2)} /></g>
  </>,

  // o gato dorme em volta do pescoço, com o rabo caído no peito
  gato: <g strokeLinejoin="round">
    <path d={area(RABO_GATO, -1, 1)} fill="#f08c2e" stroke="#5a2503" strokeWidth="1.500" /><path d={area(RABO_GATO.slice(0, 48), 0.15, 0.92)} fill="#c4600f" opacity=".75" />{[14, 22, 30, 38].map((k) => <path key={k} d={listra(RABO_GATO[k], -0.85, 0.85)} {...fio('#9c440a', 2.300)} strokeLinecap="butt" />)}
    <path d={`${area(RABO_GATO.slice(47), -0.85, 0.85)}`} fill="#fff3e0" /><path d={`M${lado(RABO_GATO.at(-1), -1)}A4 4 0 0 1 ${lado(RABO_GATO.at(-1), 1)}`} fill="#fff3e0" stroke="#5a2503" strokeWidth="1.500" />
    <path d={area(CORPO_GATO, -1, 1)} fill="#f08c2e" stroke="#5a2503" strokeWidth="1.600" /><path d={area(CORPO_GATO, 0.35, 0.94)} fill="#c4600f" /><path d={'M' + CORPO_GATO.slice(22, 54).map((q) => lado(q, 0.8)).join('L')} {...fio('#ffd9a8', 1.200)} opacity=".6" />{[24, 30, 36, 42].map((k) => <path key={k} d={listra(CORPO_GATO[k], -0.9, 0.15)} {...fio('#9c440a', 2.500)} />)}
    <path d="M76 92c7-5 17-1 18.500 7 1 6-3 10-9 10-7 0-12.500-4-12.500-9 0-3 1-6 3-8z" fill="#f08c2e" stroke="#5a2503" strokeWidth="1.500" /><path d="M94.500 99c1 6-3 10-9 10-5 0-9.500-2-11.500-5 8 2 16 1 20.500-5z" fill="#c4600f" /><path d="M84 92.500c2.500.5 4.500 2 5.800 4M80 91.500c0 2 .5 3.500 1.500 5" {...fio('#9c440a', 2.200)} /><path d="M66 107.500c0-3 3-4.500 7-4.300 4 .2 7 1.700 7 4.200 0 2.700-3 3.900-7 3.900s-7-1.100-7-3.800z" fill="#fff3e0" stroke="#5a2503" strokeWidth="1.400" /><path d="M69.500 107v2.500M73 107v3" {...fio('#c9a888', 1.200)} />
    <path d="M43 100c5-1 9 1 9 6v4c0 5-9 5-9.500.5z" fill="#f08c2e" stroke="#5a2503" strokeWidth="1.500" /><path d="M42.800 109.500c2 1.500 6.500 1.500 9.200-.5 0 5.500-9 6-9.200.5z" fill="#fff3e0" stroke="#5a2503" strokeWidth="1.300" />
    <path d="M14 97c-1-6-1-11 1-16 4 1 7.500 3 10 6 3-.6 6-.6 9 0 2.500-3 6-5 10-6 2 5 2 10 1 16 2.500 9-4.500 17-15.500 17S11.500 106 14 97z" fill="#f08c2e" stroke="#5a2503" strokeWidth="1.600" /><path d="M17 90c-.5-2-.4-4 .1-5.500 1.800.7 3.200 1.700 4.400 3zM42 90c.5-2 .4-4-.1-5.500-1.800.7-3.200 1.700-4.400 3z" fill="#ffb7a8" /><path d="M45 97c2.500 9-4.500 17-15.500 17-2 0-4-.3-5.700-.8C33 112 41 107 45 97z" fill="#c4600f" opacity=".7" /><path d="M29.500 87.500v5.500M25.300 88.500l.7 4M33.700 88.500l-.7 4M13.500 99.500l4 .7M45.500 99.500l-4 .7" {...fio('#9c440a', 2)} />
    <path d="M29.500 101.500c3 0 4.500 1.500 6.500 2.500 1.500 3-2 6-6.500 6s-8-3-6.500-6c2-1 3.500-2.500 6.500-2.500z" fill="#fff3e0" /><path d="M18.500 98.500c1.700 2.300 5 2.300 6.700 0M33.800 98.500c1.700 2.300 5 2.300 6.700 0" {...fio('#3b1802', 1.900)} /><path d="M27.700 102.300h3.600l-1.800 2.200z" fill="#e8596a" stroke="#3b1802" strokeWidth=".8" /><path d="M29.500 104.700c-.5 2.200-2.700 2.700-4 1.700M29.500 104.700c.5 2.200 2.700 2.700 4 1.700" {...fio('#3b1802', 1.200)} /><path d="M19.500 104l-8.500-1M20 106.500l-8 1.500M39.500 104l8.500-1M39 106.500l8 1.500" {...fio('#fff', 0.900)} />
  </g>,

  cobra: <g strokeLinejoin="round">
    <Escamas f={COBRA_RABO} de={12} ate={42} />
    <Escamas f={COBRA_VOLTA} de={9} ate={63} /><path d={area(COBRA_VOLTA.slice(4, 24), -0.9, 0.9)} fill="#041f10" opacity=".28" />
    <Escamas f={COBRA_PEITO} de={8} ate={44} />
    <g transform="translate(68 113) rotate(38) scale(1.280)">
      <path d="M0 13.500c.4 2.500 0 4.500-.6 6.300M-.600 19.800c-.6 1.400-1.700 2.400-3 3M-.600 19.800c.8 1.300 1.800 2 3.200 2.400" {...fio('#4d0612', 2.700)} /><path d="M0 13.500c.4 2.500 0 4.500-.6 6.300M-.600 19.800c-.6 1.400-1.700 2.400-3 3M-.600 19.800c.8 1.300 1.800 2 3.200 2.400" {...fio('#ff3d55', 1.500)} />
      <path d="M-4.800-9.500c-6 2-8 8.500-6.400 13C-9.700 8-5.500 14.500 0 14.500S9.700 8 11.200 3.500C12.800-1 10.800-7.500 4.800-9.500z" fill={VERDE.base} stroke={VERDE.linha} strokeWidth="1.500" /><path d="M4.800-9.500c6 2 8 8.500 6.400 13C9.700 8 5.500 14.500 0 14.500-1 14.500-2 14.300-3 13.900 5 11 8.500 1 4.800-9.500z" fill={VERDE.sombra} opacity=".6" /><path d="M-8.800 7C-6.800 10.800-3.600 13.200 0 13.200S6.800 10.800 8.800 7" {...fio(VERDE.barriga, 1.700)} />
      <path d="M-3.500-8L0-3 3.500-8M0-3v5.500" {...fio('#f4ffe9', 1.900)} /><path d="M-1.900 9.500h.1M1.900 9.500h.1" {...fio(VERDE.linha, 1.600)} />
      {[-7.200, 7.200].map((x) => <g key={x}><ellipse cx={x} cy=".8" rx="3.300" ry="3.700" fill="#ffd21f" stroke={VERDE.linha} strokeWidth="1.100" /><path d={`M${x}-1.300v4.200`} {...fio('#1a0d02', 1.700)} /><path d={`M${x - 1.500}-.4h.1`} {...fio('#fff', 1.200)} /></g>)}<path d="M-11-2.300c1.500-2.200 4-3 6.800-2M11-2.300c-1.500-2.200-4-3-6.800-2" {...fio(VERDE.linha, 1.900)} />
    </g>
  </g>,
}
