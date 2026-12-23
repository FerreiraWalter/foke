// Esgoto das tartarugas: a boca de pedra do túnel fica em volta da cabeça do boneco,
// para o fundo ser reconhecido até no tamanho do placar.
import { n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const CHAMA = 'M0 9c-6 0-9-5-6-10 2-3 5-4 4-9 6 3 11 8 9 14-1 3-3 5-7 5z'
const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }
const TINTA = '#061319'

// parede: tijolos alinhados em fiadas, agrupados por cor
const parede = {}
for (let y = 0; y < 13; y++) for (let x = -1; x < 10; x++) {
  const cor = ['#1a3a46', '#1e4350', '#17333e', '#234c58', '#1b3d48'][Math.floor(sorte(x + 3, y) * 5)]
  const px = x * 18 + (y % 2) * 9
  parede[cor] = (parede[cor] ?? '') + `M${px + 1} ${y * 7.200 + 0.700}h15.600q.8 0 .8.8v4.600q0 .8-.8.8H${px + 1}q-.8 0-.8-.8v-4.600q0-.8.8-.8z`
}

// boca do túnel
const CX = 80, CY = 53, R = 31, RF = 42, PEDRAS = 17
const polar = (r, a) => `${n1(CX + Math.cos(a) * r)} ${n1(CY + Math.sin(a) * r)}`
const pedras = vezes(PEDRAS, (k) => {
  const passo = (Math.PI * 2) / PEDRAS, a = k * passo - Math.PI / 2 - passo / 2 + 0.022, b = a + passo - 0.044, m = (a + b) / 2
  return {
    d: `M${polar(R, a)}A${R} ${R} 0 0 1 ${polar(R, b)}L${polar(RF + sorte(k, 7) * 1.400, b)}A${RF} ${RF} 0 0 0 ${polar(RF + sorte(k, 2) * 1.400, a)}z`,
    luz: `M${polar(RF - 1.500, a + 0.05)}A${RF} ${RF} 0 0 1 ${polar(RF - 1.500, b - 0.05)}`,
    cor: ['#7d9c8f', '#6c8b80', '#8aa99a', '#75948a'][Math.floor(sorte(k, 5) * 4)], alto: -Math.sin(m),
  }
})
// o túnel some lá no fundo em anéis cada vez mais claros
const TUNEL = ['#0c3137', '#114443', '#185a4e', '#24765a', '#3b9a67', '#6cc77d', '#b5ee9b']
const aneis = TUNEL.map((cor, k) => ({ cor, r: R * 0.79 ** k, y: CY - 5 * (1 - 0.79 ** k) }))
const saida = { r: R * 0.79 ** 7, y: CY - 5 * (1 - 0.79 ** 7) }

/** Faixa de pano pendurada no cano, com o nó em cima e as duas pontas. */
const Bandana = ({ x, cor, sombra, luz, comp = 0 }) => (
  <g transform={`translate(${x} 9)`} stroke={TINTA} strokeWidth="1.100" strokeLinejoin="round">
    <path d={`M1-3c4 7 5 13 3.500 ${n1(20 + comp * 0.6)}l-3-2.200-2.600 3C0 11-1 4-2-3z`} fill={sombra} />
    <path d={`M-4.500-4C-7 6-7 15-5 ${26 + comp}l3.200-3.200 3.600 2.600C3.600 16 3 6 3.500-4z`} fill={cor} />
    <path d={`M-3.200 3c-1 6-1 11-.4 ${15 + comp}`} {...fio(luz, 1.200)} /><path d="M-6-5.500c3-1.600 8-1.600 11 0 .8 2 .8 4 0 5.600-3 1.400-8 1.400-11 0-.8-1.800-.8-3.800 0-5.600z" fill={cor} /><path d="M-4-4.200c2-.7 5-.7 7-.3" {...fio(luz, 1.100)} />
  </g>
)

const Skate = () => (
  <g transform="translate(22 61) rotate(13)" strokeLinejoin="round">
    <path d="M-9 29c5 2 14 2 19-1l3 3c-6 3-19 3-25 0z" fill={TINTA} opacity=".5" />
    {[-16, 15].map((y) => <g key={y} stroke={TINTA} strokeWidth="1.100"><path d={`M-10 ${y - 1.500}h20v3h-20z`} fill="#9fb4bd" />{[-12.500, 8.500].map((x) => <g key={x}><rect x={x} y={y - 3.600} width="4.600" height="7.200" rx="1.800" fill="#fff1c9" /><path d={`M${x + 3.200} ${y - 2}v4`} {...fio('#d9b981', 1)} /></g>)}</g>)}
    <path d="M-7.500-22c0-9 15-9 15 0v44c0 9-15 9-15 0z" fill="#8d3fd6" stroke={TINTA} strokeWidth="1.400" /><path d="M2.500-28.300c3 .9 5 3 5 6.300v44c0 3.300-2 5.400-5 6.300z" fill="#6426a8" />
    <path d="M-7.500-5.500l15-7v7l-15 7zM-7.500 6l15-7v3.500l-15 7z" fill="#ffd23f" /><path d="M-5-22c.3-2.300 1.500-3.600 3.300-4.200" {...fio('#d9a6ff', 1.500)} />
    <path transform="translate(-.3 -17.500) scale(.42)" d={CHAMA} fill="#ff6a2b" />
    {[-17.500, -14.500, 13.500, 16.500].map((y) => <path key={y} d={`M-2.200 ${y}h.1M2.200 ${y}h.1`} {...fio('#e8d8ff', 1.200)} />)}
  </g>
)

const Pizza = () => (
  <g transform="translate(134 83)" strokeLinejoin="round">
    <ellipse cx="1" cy="1.500" rx="24" ry="3.400" fill={TINTA} opacity=".55" />
    <g stroke="#24140c" strokeWidth="1">
      <path d="M-19-6h34v7h-34z" fill="#ecd5a6" /><path d="M15-6l5-2.500v7L15 1z" fill="#9c7a48" />
      <path d="M-17-13h34v7h-34z" fill="#dcc290" /><path d="M17-13l4-2.500v7L17-6z" fill="#8f6d3d" />
      <path d="M-19-19h34v6h-34z" fill="#ecd5a6" /><path d="M15-19l5-3.500v6L15-13z" fill="#9c7a48" /><path d="M-19-19l5-3.500h34L15-19z" fill="#7a3a12" />
      <path d="M-14-22.500h34l3.500-20c-8-1-24-1-33 0z" fill="#fff3d6" />
    </g>
    <circle cx="6" cy="-32.500" r="7.200" fill="#e0342a" /><path transform="translate(5.600 -32) scale(.58)" d={CHAMA} fill="#ffe08a" />
    <path d="M-17-19.500c3-5 28-5 33.500-.4-5 2.400-28 2.600-33.500.4z" fill="#ffca3d" stroke="#a4541a" strokeWidth="1.300" /><path d="M-12-20.300c4-1.900 12-2.300 18-2" {...fio('#fff1a4', 1.100)} /><ellipse cx="-7" cy="-20.500" rx="2.800" ry="1.100" fill="#d3352a" /><ellipse cx="2" cy="-21.500" rx="2.400" ry="1" fill="#d3352a" /><ellipse cx="9" cy="-20.200" rx="2.700" ry="1.100" fill="#d3352a" />
    <path d="M-11-19c0 3.500.3 6 1 7.500.6 1.300 2.500 1 2.500-.4 0-1.800-.4-2.600.6-2.900s1.500.4 1.700 1.500c.4 1.100 1.900.9 1.900-.4L-2.600-19z" fill="#ffca3d" />
  </g>
)

export function esgoto(i) {
  const u = (n) => `url(#${i}${n})`
  return <>
    <defs>
      <radialGradient id={i + 'q'}><stop offset="0" stopColor="#ffc861" stopOpacity=".75" /><stop offset=".4" stopColor="#ff9a2e" stopOpacity=".28" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
      <radialGradient id={i + 'f'} gradientUnits="userSpaceOnUse" cx={CX} cy="49" r="33"><stop offset="0" stopColor="#f6ffc9" stopOpacity=".95" /><stop offset=".3" stopColor="#d3ff9d" stopOpacity=".5" /><stop offset="1" stopColor="#7be08a" stopOpacity="0" /></radialGradient>
      <linearGradient id={i + 'w'} gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="100"><stop offset="0" stopColor="#f0ffc0" /><stop offset=".25" stopColor="#93ee6b" /><stop offset=".6" stopColor="#4fd662" /><stop offset="1" stopColor="#1fa35a" /></linearGradient>
      <linearGradient id={i + 'c'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf9a" /><stop offset=".3" stopColor="#d9783c" /><stop offset="1" stopColor="#7a3218" /></linearGradient>
      <linearGradient id={i + 's'} gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="96"><stop offset="0" stopColor="#fff7d6" stopOpacity=".28" /><stop offset=".45" stopColor="#0a2229" stopOpacity="0" /><stop offset="1" stopColor="#06151b" stopOpacity=".6" /></linearGradient>
      <linearGradient id={i + 'v'} x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stopColor="#050f14" stopOpacity="0" /><stop offset="1" stopColor="#050f14" stopOpacity=".3" /></linearGradient>
      <clipPath id={i + 'b'}><circle cx={CX} cy={CY} r={R} /></clipPath>
    </defs>
    <rect width="160" height="100" fill="#0b1f27" />
    {Object.entries(parede).map(([cor, d]) => <path key={cor} d={d} fill={cor} />)}
    <ellipse cx="22" cy="24" rx="40" ry="38" fill={u('q')} /><ellipse cx="138" cy="24" rx="40" ry="38" fill={u('q')} />

    {/* dentro do túnel */}
    <circle cx={CX} cy={CY + 1.500} r={RF + 3} fill={TINTA} opacity=".55" />
    <g clipPath={u('b')}>
      {aneis.map((a) => <circle key={a.cor} cx={CX} cy={n1(a.y)} r={n1(a.r)} fill={a.cor} stroke={TINTA} strokeOpacity=".35" strokeWidth={n1(a.r / 26)} />)}
      {vezes(14, (k) => { const a = (k / 14) * Math.PI * 2 + 0.2; return <path key={k} d={`M${n1(CX + Math.cos(a) * saida.r)} ${n1(saida.y + Math.sin(a) * saida.r)}L${polar(R + 1, a)}`} stroke={TINTA} strokeWidth=".8" opacity=".28" /> })}
      <circle cx={CX} cy={n1(saida.y)} r={n1(saida.r)} fill="#fbffdf" />
      <path d={`M${n1(CX - 4)} ${n1(saida.y + 4)}h8L${CX + 27} ${CY + 33}h-54z`} fill={u('w')} />
      <circle cx={CX} cy={CY} r={R} fill={u('f')} />
      <path d="M70 66h9M84 71h12M62 73h12M80 78h14" {...fio('#f2ffc4', 1.100)} opacity=".8" />
    </g>
    {/* pedras da boca */}
    {pedras.map((p, k) => <g key={k}><path d={p.d} fill={p.cor} stroke={TINTA} strokeWidth="1.300" strokeLinejoin="round" />{p.alto > -0.3 && <path d={p.luz} {...fio('#d9f0dc', 1.200)} opacity=".6" />}</g>)}
    <circle cx={CX} cy={CY} r={(R + RF) / 2} fill="none" stroke={u('s')} strokeWidth={RF - R} /><circle cx={CX} cy={CY} r={R + 0.300} {...fio('#c9ff9e', 1.100)} opacity=".75" />

    {/* água que transborda e corre na frente */}
    <path d="M0 88h160v12H0z" fill="#27525a" /><path d="M0 88h160v2.500H0z" fill="#6fa79a" /><path d="M28 88v3M54 88v3M112 88v3M140 88v3" stroke={TINTA} strokeWidth=".9" opacity=".6" />
    <path d="M58 76c10 5 34 5 44 0 2 6 3 13 9 24H49c6-11 7-18 9-24z" fill={u('w')} stroke={TINTA} strokeWidth="1.300" strokeLinejoin="round" /><path d="M65 82c-1 5-3 11-5 17M75 83c0 6-1 11-2 17M87 83c0 6 1 11 2 17M96 82c1 5 3 11 5 17" {...fio('#e4ffae', 1.300)} opacity=".75" />

    <Skate /><Pizza />
    {/* cano e as quatro bandanas */}
    <path d="M-2 2.500h164v7H-2z" fill={u('c')} stroke={TINTA} strokeWidth="1.300" />{[4, 66, 94, 154].map((x) => <path key={x} d={`M${x - 3.500} 1h7v10h-7z`} fill={u('c')} stroke={TINTA} strokeWidth="1.300" strokeLinejoin="round" />)}
    <Bandana x={37} cor="#2f7bff" sombra="#1546b0" luz="#a9ccff" comp={4} /><Bandana x={51} cor="#f0342f" sombra="#971520" luz="#ffab9e" />
    <Bandana x={109} cor="#a24df0" sombra="#5f2199" luz="#e0b8ff" /><Bandana x={123} cor="#ff8a1c" sombra="#ad4c08" luz="#ffd59a" comp={4} />
    <rect width="160" height="100" fill={u('v')} />
  </>
}
