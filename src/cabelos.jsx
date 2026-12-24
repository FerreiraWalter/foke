// Cabelos. Os de anime ficam em anime.jsx e os compridos femininos em femininas.jsx.
import { Chama, Dentro, fio, Mechas, Par, TINTA } from './moldes.jsx'
import { area, fita, lado, n1, vezes } from './traco.js'

const { preto: PRETO, cobre: COBRE, castanho: CASTANHO, avela: AVELA, mel: MEL, cereja: CEREJA, azul: AZUL, neve: NEVE } = TINTA
const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }

// ---- raspado dos lados: faixas que vão sumindo até a orelha
const LADO_RASPADO = 'M24 53C19 34 26 16 42 10L46 30H37C34.500 35 33.500 43 33.500 53z'
const Raspado = ({ cor }) => <Par><Dentro d={LADO_RASPADO}><path d="M16 5h34v30H16z" fill={cor} opacity=".95" />{vezes(9, (k) => <path key={k} d={`M16 ${35 + k * 2}h34v2H16z`} fill={cor} opacity={n1(0.88 - k * 0.1)} />)}</Dentro></Par>

// ---- cabelo crespo: contorno de gomos e caracóis espalhados por dentro
const nuvem = (cx, cy, rx, ry, n, gordo) => {
  const p = vezes(n, (i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] })
  return `M${n1(p[0][0])} ${n1(p[0][1])}` + p.map((_, i) => { const [x, y] = p[(i + 1) % n]; return `A${gordo} ${gordo} 0 0 1 ${n1(x)} ${n1(y)}` }).join('') + 'z'
}
const Caracois = ({ pontos, cor }) => pontos.map(([x, y, g = 0, e = 1], k) => (
  <g key={k} transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${e})`}><path d="M-3.500 1.500C-3.500-3.500 3.500-3.500 3.500 1 3.500 3.500 0 3.500 0 1.200" {...fio(cor.linha, 1.5)} /><path d="M-4.500-1C-3-4.500 1.500-5.500 4-3" {...fio(cor.luz, 1.2)} opacity=".75" /></g>
))
const JUBA = nuvem(60, 26, 47, 47, 22, 7.6)
const CRESPOS = vezes(46, (i) => { const a = i * 2.4, r = Math.sqrt((i + 0.6) / 46) * 45; return [60 + Math.cos(a) * r, 25 + Math.sin(a) * r, i * 53, 0.9 + sorte(i, 1) * 0.35] }).filter(([x, y]) => y < 26 || x < 21 || x > 99)

// ---- dread: corda com voltas
const Dread = ({ d, cor = CASTANHO, w = 8, conta }) => <g>
  <path d={d} {...fio(cor.linha, w + 2.4)} /><path d={d} {...fio(cor.base, w)} /><path d={d} {...fio(cor.sombra, w)} strokeLinecap="butt" strokeDasharray="1.500 4.200" /><path d={d} {...fio(cor.luz, 1.3)} strokeDasharray="2.600 3.100" strokeDashoffset="-1.500" transform="translate(-1.800 0)" opacity=".8" />
  {conta && <g transform={`translate(${conta[0]} ${conta[1]}) rotate(${conta[2] ?? 0})`}><rect x="-5.500" y="-3.500" width="11" height="7" rx="2.500" fill={conta[3] ?? '#ffc93d'} stroke="#3a2005" strokeWidth="1.100" /><path d="M-3.300-1.200h3.600" {...fio('#fff', 1.200)} opacity=".8" /></g>}
</g>

// ---- rolinho de bobe
const Bobe = ({ x, y, r = 0, w = 26 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <path d={`M${-w / 2} -7h${w}c4 0 4 14 0 14h${-w}c-4 0-4-14 0-14z`} fill="#ff6fae" stroke="#7a1446" strokeWidth="1.300" /><path d={`M${-w / 2} 3h${w}c-.4 2.500-1 4-2 4h${4 - w}c-1 0-1.600-1.500-2-4z`} fill="#c93a7c" /><path d={`M${-w / 2 + 0.500} -4h.1M${-w / 2 + 0.500} 0h.1M${w / 2 - 0.500} -4h.1M${w / 2 - 0.500} 0h.1`} {...fio('#7a1446', 1.900)} />
    <path d={`M${-w / 2 + 5} -8.500h${w - 10}c2.500 5 2.500 12 0 17h${10 - w}c-2.500-5-2.500-12 0-17z`} fill={MEL.base} stroke={MEL.linha} strokeWidth="1.300" /><path d={`M${-w / 2 + 3.800} 3.500h${w - 7.600}c-.2 2-.6 3.500-1.200 5h${10 - w}c-.6-1.500-1-3-1.200-5z`} fill={MEL.sombra} /><path d={`M${-w / 2 + 5.500} -1h${w - 11}`} {...fio(MEL.sombra, 1.100)} /><path d={`M${-w / 2 + 6.500} -5h${(w - 13) * 0.7}`} {...fio(MEL.luz, 2.200)} />
  </g>
)

// ---- cobras da medusa: cada uma é uma fita que afina no rabo e termina na cabeça
const Cobra = ({ pts, g, e = 1, brava }) => {
  const f = fita(pts, (t) => 5.200 * e * (0.95 - 0.2 * Math.sin(t * Math.PI)), 24), [x, y] = pts.at(-1)
  return <g strokeLinejoin="round">
    <path d={area(f, -1, 1)} fill="#4faf4a" stroke="#123b1c" strokeWidth="1.200" /><path d={area(f, 0.2, 1)} fill="#2a7a38" /><path d={'M' + f.slice(1, 22).map((q) => lado(q, -0.45)).join('L')} {...fio('#c4f08a', 1.500)} strokeDasharray="3 2.500" />
    <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}>
      {brava && <path d="M0-9v-5M0-14l-2.500-3M0-14l2.500-3" {...fio('#ff4a5e', 1.400)} />}
      <path d="M-5 4C-9-1-7-9 0-10.500 7-9 9-1 5 4 2 6-2 6-5 4z" fill="#4faf4a" stroke="#123b1c" strokeWidth="1.200" /><path d="M1-10.300C7-9 9-1 5 4 3 5.300 1 5.700-1 5.300 3 1 3.500-5 1-10.300z" fill="#2a7a38" />
      <circle cx="-3.600" cy="-2.500" r="2.100" fill="#ffe04a" /><circle cx="3.600" cy="-2.500" r="2.100" fill="#ffe04a" /><path d="M-3.600-4v3M3.600-4v3" {...fio('#0d2413', 1.200)} /><path d="M-1.200-7.800h.1M1.300-7.800h.1" {...fio('#123b1c', 1)} />
    </g>
  </g>
}

// ---- trança: gomos dos dois lados que se cruzam descendo pela curva
export function Trancado({ pts, n, e = 1, afina = 0.25, cor }) {
  return fita(pts, () => 1, n - 1).map(({ x, y, nx, ny }, k) => (
    <g key={k} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1((Math.atan2(-ny, -nx) * 180) / Math.PI)}) scale(${n1(e * (1 - (afina * k) / n) * 100) / 100})`} stroke={cor.linha} strokeWidth="1.300" strokeLinejoin="round">
      <path d="M1-6C10-9 13-1 8 5 5 9-1 10-4 7-1 4 0-1 1-6z" fill={cor.sombra} /><path d="M7-4c2 2 1.500 5-1 7" {...fio(cor.base, 1.500)} />
      <path d="M-1-9C-10-10-13-3-8 3-5 7 1 8 4 5 1 2 0-3-1-9z" fill={cor.base} /><path d="M-8-4c-.5 2.500 1 5 3.500 6.500" {...fio(cor.luz, 1.500)} />
    </g>
  ))
}

export const CABELOS_CURTOS = {
  curto: <>
    <path d="M23.500 46C19 20 36 6 60 6s41 14 36.500 40c-2.500-4-4-9-5-15H29c-1 6-3 11-5.500 15z" fill={AVELA.base} stroke={AVELA.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M83 12c11.500 7 16.500 18 13.500 34-1.700-2.700-3-6-3.900-9.500C94.500 28 91.500 19 83 12z" fill={AVELA.sombra} />
    <Mechas solta cor={AVELA} lista={[[[28, 20], [44, 16], [30, 37], 1, 0.12], [[80, 17], [92, 24], [91, 38], 1, 0.12], [[36, 15], [54, 12], [39, 38], -3, 0.14], [[66, 12], [84, 18], [80, 38], 2, 0.14], [[46, 13], [64, 12], [50, 40], -3, 0.14], [[56, 12], [74, 14], [65, 39], 2, 0.14]]} />
    <path d="M32 21c4-5 9-8.500 15-10" {...fio(AVELA.luz, 2.800)} /><path d="M53 10c4-.5 8-.3 11 .3" {...fio(AVELA.luz, 2)} /><path d="M38 24c3.500-5 8-8 13.500-9.500M70 13.500c5 1.500 9 4 12 8" {...fio(AVELA.linha, 1.100)} opacity=".6" />
  </>,

  // laterais em degradê, topo cheio, testa reta e a risca da navalha
  americano: <>
    <Raspado cor={PRETO.base} />
    <path d="M31.500 31.500C25 14 30 0 46-5c8-3 20-3 28 0 16 5 21 19 14.500 36.500-1.500 1-3 .8-4.500.3-15-2.800-33-2.800-48 0-1.500.5-3 .7-4.500-.3z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M75-4.600C90.500.8 95 14.500 88.500 31.500c-1.500 1-3 .8-4.500.3-4-.8-8.500-1.400-13-1.700C80 21 82 7 75-4.600z" fill={PRETO.sombra} />
    {vezes(24, (i) => <path key={i} d={`M${n1(36 + sorte(i, 4) * 46)} ${n1(1 + sorte(i, 5) * 23)}c1.500-2.500 4-2 4 .5`} {...fio(i % 3 ? PRETO.linha : PRETO.luz, 1.400)} />)}
    <path d="M33.500 14C34 6 39 1 47-1.500M52-3c3-.7 6-1 9-.9" {...fio(PRETO.luz, 2.700)} />
    <path d="M86.500 35.500l8.500 5M86 40l8 5" {...fio('#fff', 1.500)} />
  </>,

  cortina: <>
    <path d="M22 50C16 18 38 4 60 4s44 14 38 46c-3-5-6-10-8-16-10-6-21-13-29-24-8 11-20 18-31 24-2 6-5 11-8 16z" fill={MEL.sombra} stroke={MEL.linha} strokeWidth="1.300" strokeLinejoin="round" />
    <Par><path d="M62 5C40 1 20 16 20 44c0 9 2 15 6 21 1-5 2.500-9 5.500-13C44 44 56 28 62 5z" fill={MEL.base} stroke={MEL.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M59 13C52 28 41 40 29 46c-3 4-4 9-4 14 1-6 3.500-9.500 6.500-12.500C44 40 55 27 59 13z" fill={MEL.sombra} opacity=".75" /><path d="M54 12C46 24 36 34 25.500 41M46 11C38 20 30 28 23.500 36" {...fio(MEL.sombra, 1.300)} /></Par>
    <path d="M28 28c5-8 12-14 20-17M23.500 43c.5-3 1-5 2-7.500" {...fio(MEL.luz, 2.600)} /><path d="M73 12c6 3 11 7 15 12" {...fio(MEL.luz, 1.700)} opacity=".7" />
  </>,

  tigela: <g strokeLinejoin="round">
    <path d="M20.500 47C14 15 36 1 60 1s46 14 39.500 46c-4 1.500-7 .5-9-1.500-20-6-41-6-61 0-2 2-5 3-9 1.500z" fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.400" /><path d="M83 7c14 8 20 21 16.500 40-4 1.500-7 .5-9-1.500-4-1.200-8-2.200-12-2.900C86 31 88 18 83 7z" fill={CASTANHO.sombra} />
    <path d="M60 2c-1 13-1 26 0 39M50 3c-6 12-9 25-9 38.500M70 3c6 12 9 25 9 38.500M40 7c-7 10-11 22-12 36M80 7c7 10 11 22 12 36" {...fio(CASTANHO.linha, 1.200)} opacity=".75" />
    <path d="M24.500 31c1-9 6-16 13-20l4 6.500c-6 4-10 8.500-11.500 15zM44 9.500c9-3.200 20-3.500 29-1l-1.500 6.300c-8-1.700-17-1.500-24.500.6z" fill={CASTANHO.luz} opacity=".9" /><path d="M29.500 45.500c20-6 41-6 61 0" {...fio(CASTANHO.linha, 1.800)} />
  </g>,

  calvo: <>
    <path d="M40 27c4-5 10-7.500 17-7.500M35 33h.1" {...fio('#fff', 3.600)} opacity=".95" />
    <Par><path d="M31 26c-5-1-9 1-11 5-5 1-7 5-5.500 9-3.500 2-4 7-.5 9.500-1 4 2 7.500 6 7 2 3 7 2.500 9-1 .5-10-1-20 2-29.500z" fill={AVELA.base} stroke={AVELA.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M29 31c-4 0-7 1-9 4M27.500 38c-5-1-9 0-12 2M27.500 45c-5-.5-9 .5-12 3M28 51c-3 0-6 1.500-7.500 5" {...fio(AVELA.sombra, 1.500)} /><path d="M27 28.500c-3 0-4.500 1-6 3M23 41.500c-2.500-.2-4.500.2-6 1" {...fio(AVELA.luz, 1.500)} /></Par>
    {['M28 29C38 13 64 9 84 24', 'M29 27C41 9 66 6 85 22', 'M31 24C44 6 66 4 84 19'].map((d) => <g key={d}><path d={d} {...fio(AVELA.linha, 2.600)} /><path d={d} {...fio(AVELA.luz, 1.100)} /></g>)}
  </>,

  samurai: {
    tras: <g strokeLinejoin="round"><path d="M50 8C46 2 48-5 53-9h15c5 4 6 11 2 17z" fill={CASTANHO.sombra} stroke={CASTANHO.linha} strokeWidth="1.300" /><path d="M44-15c-1-11 9-17 18-15 10-1 17 7 14 16-1 8-9 12-16 11-8 1-15-4-16-12z" fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.400" /><path d="M76-15c-1 9-9 13-16 12-5 .6-10-1.500-13-5 11 3 23-2 24-18 4 2.500 6 7 5 11z" fill={CASTANHO.sombra} /><path d="M50-10C48-21 58-27 66-22c6 4 4 13-3 13-6 0-7-7-2-8.500" {...fio(CASTANHO.linha, 1.400)} /><path d="M48.500-18c1.500-5 5-8 10-8.500" {...fio(CASTANHO.luz, 2.400)} /><path d="M50-4c7 3 14 3 20 0l1 5c-7 3-15 3-22 0z" fill="#d8283f" stroke="#4d0612" strokeWidth="1.200" /><path d="M52-1c3 1 6 1.400 9 1.300" {...fio('#ff8d9b', 1.200)} /></g>,
    frente: <>
      <path d="M23.500 47C19 21 37 6 60 6s41 15 36.500 41c-2-9-6-16-13-20-14-6-33-6-47 0-7 4-11 11-13 20z" fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M82 11c12 6 17 18 14.500 36-2-9-6-16-13-20-3-1.300-6-2.300-9-3 7-3 9.500-7 7.500-13z" fill={CASTANHO.sombra} />
      <path d="M59 7C44 11 33 20 27 35M60 7c-10 4-18 10-23 18M60 7c-4 4-8 9-10 15M61 7c4 4 8 9 10 15M61 7c10 4 18 10 23 18M62 7c15 4 26 13 32 28" {...fio(CASTANHO.linha, 1.200)} /><path d="M32 25c5-7 11-11.500 18-14" {...fio(CASTANHO.luz, 2.600)} />
      <path d="M31 27c-9 9-9 22-5 33M29 31c-3 8-3 16-1 23M89 28c8 9 9 20 6 31" {...fio(CASTANHO.linha, 2.600)} /><path d="M31 27c-9 9-9 22-5 33M89 28c8 9 9 20 6 31" {...fio(CASTANHO.base, 1.200)} />
    </>,
  },

  chanel: {
    tras: <path d="M60 1C28 1 11 22 14 50c1 13-2 23-5 31 12 7 27 7 37 2h28c10 5 25 5 37-2-3-8-6-18-5-31C109 22 92 1 60 1z" fill={AZUL.sombra} stroke={AZUL.linha} strokeWidth="1.300" />,
    frente: <g strokeLinejoin="round">
      <Par><path d="M29 28C17 40 21 58 14 72c-2 4-4 7-6 9 9 6 21 5 29-1-4-4-6-10-5-17 1-11-1-22-3-35z" fill={AZUL.base} stroke={AZUL.linha} strokeWidth="1.300" /><path d="M27 42c-3 13-1 25-8 38M30.500 52c-1 10-1 20 1.500 29" {...fio(AZUL.sombra, 1.500)} /></Par>
      <path d="M22.500 45C16 19 37 3 60 3s44 16 37.500 42c-3-1.700-6-2.700-9.500-3.200-18-2.600-38-2.600-56 0-3.500.5-6.500 1.500-9.500 3.200z" fill={AZUL.base} stroke={AZUL.linha} strokeWidth="1.300" /><path d="M82 8.500c13 7 19 20 15.500 36.500-3-1.700-6-2.700-9.500-3.200-3.500-.5-7-.9-10.500-1.200C85 31 87 19 82 8.500z" fill={AZUL.sombra} />
      <path d="M44 39.500C43 27 47 15 55 7M60 39.500V6M76 39.500C77 27 73 15 65 7M32 41c-1-11 4-22 12-29M88 41c1-11-4-22-12-29" {...fio(AZUL.sombra, 1.500)} /><path d="M28 30c2-9 8-15 15-18.500M50 9.500c5-1.500 11-1.700 16-.7M22 53c0 7-1 12-3.500 18" {...fio(AZUL.luz, 2.700)} />
    </g>,
  },

  // cobre um olho só
  emo: {
    tras: <Mechas cor={PRETO} lista={[[[24, 40], [40, 60], [10, 74], 3], [[96, 40], [80, 60], [111, 76], -3], [[24, 26], [36, 50], [7, 54], 3], [[96, 26], [84, 50], [114, 54], -3], [[28, 56], [48, 72], [20, 90], 3], [[92, 56], [72, 72], [101, 90], -3]]} />,
    frente: <>
      <path d="M22 50C14 18 36 1 62 2c24 1 42 18 36 48-1-7-4-13-8-18H34c-6 4-10 10-12 18z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" strokeLinejoin="round" />
      <path d="M36 6C52-4 88-1 97 24c5 14 3 28-3 42-1-5-3-8-6-10-1 6-4 10-9 13 0-6-2-10-5-13-2 4-5 6-10 8 1-9-2-16-9-22-9-7-20-10-28-7 0-12 3-23 9-29z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.400" strokeLinejoin="round" /><path d="M97 24c5 14 3 28-3 42-1-5-3-8-6-10-1 6-4 10-9 13 0-6-2-10-5-13 9-12 11-29 5-46 8 3 14 7 18 14z" fill={PRETO.sombra} />
      <path d="M44 4c18 5 32 18 35 37 1 8 0 15-3 21 5-3 8-8 9-14C87 27 74 10 54 1.500c-4 .3-7 1.200-10 2.500z" fill="#e8264f" stroke="#560519" strokeWidth="1" /><path d="M54 5.500c14 6 25 18 27.500 35" {...fio('#ff8da2', 1.500)} />
      <path d="M36 9c16 2 28 11 33 26 2 7 2 13 0 20M33 17c12 1 22 6 29 15M66 3c13 7 22 19 24 35 1 6 0 12-1 17" {...fio(PRETO.linha, 1.300)} /><path d="M31 23c1-6 4-11 8-14.500M43 14c6 1.500 11 4 16 8" {...fio(PRETO.luz, 2.500)} />
      <path d="M27 34c-6 9-6 21-3 32 2-3 3-6 3.500-9 2 2 3 4 3.500 7 2-10 0-20 1-30z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.200" strokeLinejoin="round" />
    </>,
  },

  mullet: {
    tras: <><path d="M26 30C16 52 20 74 8 98c6 1 11 0 15-3 0 4-1 7-3 10 8 0 14-3 17-7h46c3 4 9 7 17 7-2-3-3-6-3-10 4 3 9 4 15 3C100 74 104 52 94 30z" fill={COBRE.sombra} stroke={COBRE.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M24 50c0 16 0 32-7 45M29 60c1 13 0 25-4 38M96 50c0 16 0 32 7 45M91 60c-1 13 0 25 4 38" {...fio(COBRE.linha, 1.200)} /><path d="M21 58c0 11-2 21-6 31M26.500 66c0 9 0 17-2 25" {...fio(COBRE.luz, 1.700)} opacity=".8" /></>,
    frente: <>
      <path d="M22.500 48C16 19 33 2 60 2s44 17 37.500 46c-2-7-4.500-13-9-17H31.500c-4.500 4-7 10-9 17z" fill={COBRE.base} stroke={COBRE.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M84 8C95.500 15 101 28.500 97.500 48c-1.200-4.200-2.600-7.800-4.300-10.800C95.500 27 92.500 16 84 8z" fill={COBRE.sombra} />
      <Mechas solta cor={COBRE} lista={[[[27, 24], [37, 20], [23, 51], -1, 0.1], [[83, 20], [93, 24], [97, 51], 1, 0.1], [[30, 18], [48, 14], [33, 40], -2, 0.12], [[74, 14], [90, 20], [87, 40], 2, 0.12], [[42, 12], [62, 12], [46, 41], -3, 0.12], [[58, 12], [78, 14], [72, 41], 3, 0.12], [[52, 12], [68, 12], [59, 38], -1, 0.12]]} />
      <path d="M37 24c4-6.500 10-10.500 18-12.500M66 10.500c7 1.500 12.500 4.700 16.500 9.500" {...fio(COBRE.linha, 1.200)} opacity=".6" /><path d="M31 19c4-6 9.500-10 16.500-12M53 5.700c4-.6 8-.5 11.500 0" {...fio(COBRE.luz, 2.600)} />
    </>,
  },

  nevou: <>
    <Raspado cor="#5b4636" />
    <path d={'M34 34C29 20 32 6 46 0c9-4 20-4 29 0 13 6 16 20 11 34-3-2-6-3-9-3H43c-3 0-6 1-9 3z'} fill={NEVE.sombra} stroke={NEVE.linha} strokeWidth="1.300" strokeLinejoin="round" />
    {[[44, 1, 7], [55, -3, 7.500], [66, -3, 7.500], [77, 2, 7], [35, 11, 7], [86, 12, 7], [47, 10, 7], [59, 7, 7.500], [71, 9, 7.500], [34, 23, 6.500], [87, 24, 6.500], [42, 21, 7], [53, 18, 7], [65, 18, 7], [77, 20, 7], [39, 31, 5.500], [48, 29, 6], [59, 28, 6.500], [70, 29, 6], [80, 31, 5.500]].map(([x, y, r], k) => (
      <g key={k} transform={`translate(${x} ${y}) rotate(${k * 61}) scale(${r / 10})`}><circle r="10" fill={NEVE.base} stroke={NEVE.linha} strokeWidth="1.600" /><path d="M-9.500 3A10 10 0 0 0 9.500 3C5 7-5 7-9.500 3z" fill={NEVE.sombra} /><path d="M-5.500-2C-4-7 5-7 5.500-.5 5.500 4-2 4.500-2 .5" {...fio('#8d92a8', 1.700)} /></g>
    ))}
  </>,

  topete: <g strokeLinejoin="round">
    <path d="M23.500 50C18 30 26 14 40 9h42c14 6 20 21 14.500 41-2 1-4 1-5.500 0-.5-7-2-12-5-16H34c-3 4-4.500 9-5 16-1.500 1-3.500 1-5.500 0z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" /><path d="M25 40c-.3-9 2-16 7-22M95 40c.3-9-2-16-7-22M29 40c0-7 2-13 5-18M91 40c0-7-2-13-5-18" {...fio(PRETO.luz, 1.200)} opacity=".6" />
    <path d="M30 31C16 20 20-8 44-19c26-12 58 0 59 24 .5 13-7 23-17 28 2-7 0-12-6-14-12-3-36 0-50 12z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.500" /><path d="M103 5c.5 13-7 23-17 28 2-7 0-12-6-14-6-1.500-14-1.500-23 .5C74 17 90 12 91-10c7 3.500 11.700 8.500 12 15z" fill={PRETO.sombra} />
    <path d="M32 24C24 12 32-6 50-11c18-5 36 2 37 13 .6 7-6 11-12 9-6-2.500-5-10 1-10.500" {...fio(PRETO.linha, 1.600)} /><path d="M37 15C35 4 45-3 58-4c9-.6 16 2 18.500 6.500M30 8c1-9 7-16 16-20M57-17c12-2 25 2 32 10" {...fio(PRETO.luz, 2.600)} /><path d="M42 12c4-5 11-8 19-8" {...fio(PRETO.luz, 1.500)} opacity=".7" />
  </g>,

  moicano: <>
    <Raspado cor={CEREJA.linha} />
    <Mechas cor={CEREJA} lista={[
      [[42, 24], [52, 10], [24, 0], -4, 0.12], [[68, 10], [78, 24], [96, 0], 4, 0.12], [[43, 16], [56, 5], [32, -19], -5, 0.12], [[64, 5], [77, 16], [88, -19], 5, 0.12],
      [[46, 10], [64, 4], [47, -32], -5, 0.12], [[56, 4], [74, 10], [73, -32], 5, 0.12], [[49, 12], [71, 12], [60, -34], 2, 0.12],
      [[43, 28], [57, 16], [36, -4], -4, 0.14], [[63, 16], [77, 28], [84, -4], 4, 0.14], [[47, 24], [63, 14], [50, -16], -4, 0.14], [[57, 14], [73, 24], [70, -16], 4, 0.14],
    ]} />
    <path d="M44 27c1-8 5-14 9-17h14c4 3 8 9 9 17l-6 3H50z" fill={CEREJA.base} />
    <Mechas solta cor={CEREJA} lista={[[[43, 18], [57, 10], [45, 37], -2, 0.12], [[63, 10], [77, 18], [75, 37], 2, 0.12], [[48, 10], [66, 8], [54, 41], -3, 0.12], [[56, 8], [73, 10], [67, 40], 3, 0.12]]} />
  </>,

  dreads: {
    tras: <>{[['M30 30C14 40 17 70 12 92', 12.500, 82, 10], ['M90 30c16 10 13 40 18 62', 107.500, 82, -10, '#3ec6b8'], ['M34 40C24 56 28 84 24 108', 25, 98, 8, '#3ec6b8'], ['M86 40c10 16 6 44 10 68', 95, 98, -8], ['M40 50C35 68 38 88 36 104'], ['M80 50c5 18 2 38 4 54']].map(([d, ...c]) => <Dread key={d} d={d} conta={c.length ? c : undefined} />)}</>,
    frente: <>
      <path d="M22 48C15 18 36 1 60 1s45 17 38 47c-2-6-5-11-9-14H31c-4 3-7 8-9 14z" fill={CASTANHO.sombra} stroke={CASTANHO.linha} strokeWidth="1.300" />
      {['M57 3C40 2 26 14 22 34c-1 9-3 19-6 27', 'M63 3c17-1 31 11 35 31 1 9 3 19 6 27', 'M58 4C46 8 36 18 31 35', 'M62 4c12 4 22 14 27 31', 'M59 4c-6 7-11 17-13 29', 'M61 4c6 7 11 17 13 29', 'M60 3v28'].map((d) => <Dread key={d} d={d} w={7.500} />)}
      <Dread d="M44 8C34 14 28 30 27 52" conta={[27.500, 47, 4]} w={7} /><Dread d="M78 9c9 7 14 20 15 38" w={7} conta={[92.500, 43, -6, '#e2455a']} />
    </>,
  },

  pompons: {
    tras: <Par><path d={nuvem(20, 8, 17, 17, 11, 5.400)} fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.400" /><Caracois cor={CASTANHO} pontos={[[12, 2, 10], [22, -3, 80], [30, 5, 140], [11, 13, 200], [21, 8, 300], [22, 18, 250], [30, 15, 30]]} /></Par>,
    frente: <>
      <path d="M23 47C17 21 36 6 60 6s43 15 37 41c-3-9-8-16-16-20-8 0-15-3-21-10-6 7-13 10-21 10-8 4-13 11-16 20z" fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M81 11c12 6 19 18 16 36-3-9-8-16-16-20-4 0-8-.8-11.500-2.500 7-1.500 11.500-6 11.500-13.500z" fill={CASTANHO.sombra} />
      <path d="M60 6v11M52 8c-8 3-16 7-23 13M54 13c-8 4-17 8-26 17M68 8c8 3 16 7 23 13M66 13c8 4 17 8 26 17" {...fio(CASTANHO.linha, 1.200)} /><path d="M37 15c4-2.500 8-4 12-5" {...fio(CASTANHO.luz, 2.200)} /><path d="M34 31c-3 0-4 3-2 4.500M40 28.500c-2 1-2 3.500 0 4M86 31c3 0 4 3 2 4.500M80 28.500c2 1 2 3.500 0 4" {...fio(CASTANHO.linha, 1.400)} />
      {[[31, 17, -42, '#ffb52e'], [89, 17, 42, '#ff5f8f']].map(([x, y, r, c]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-8" y="-3.500" width="16" height="7" rx="3.500" fill={c} stroke="#3b1205" strokeWidth="1.200" /><path d="M-5-1h5" {...fio('#fff', 1.500)} opacity=".8" /></g>)}
    </>,
  },

  blackpower: {
    tras: <><path d={JUBA} fill={CASTANHO.base} stroke={CASTANHO.linha} strokeWidth="1.600" /><path d="M96-6c18 22 18 54-4 72-6 3-14 5-22 6 24-18 34-46 26-78z" fill={CASTANHO.sombra} opacity=".8" /></>,
    frente: <>
      <path d="M22 50C14 22 34 8 60 8s46 14 38 42c-1-7-4-12-7-15-3 1-6 0-8-3-4 2-8 1-11-2-4 2.500-8 2.500-12 0-4 2.500-8 2.500-12 0-3 3-7 4-11 2-2 3-5 4-8 3-3 3-6 8-7 15z" fill={CASTANHO.base} /><path d="M22 50c1-7 4-12 7-15 3 1 6 0 8-3 4 2 8 1 11-2 4 2.500 8 2.500 12 0 4 2.500 8 2.500 12 0 3 3 7 4 11 2 2 3 5 4 8 3 3 3 6 8 7 15" {...fio(CASTANHO.linha, 1.500)} />
      <Caracois cor={CASTANHO} pontos={CRESPOS} /><path d="M22 6C27-6 38-14 50-17" {...fio(CASTANHO.luz, 3.400)} opacity=".9" />
      <g transform="translate(90 -4) rotate(32)" strokeLinejoin="round"><path d="M-9 0h18v5c0 3-2 4-4 4H-5c-2 0-4-1-4-4z" fill="#ffb52e" stroke="#5b3000" strokeWidth="1.300" /><path d="M-3-1C-4-7-7-9-6-15c1-5 11-5 12 0 1 6-2 8-3 14z" fill="#ffb52e" stroke="#5b3000" strokeWidth="1.300" /><Chama x={0} y={-11.500} e={0.500} cor="#d8283f" /><path d="M2-1c1-6 4-8 4-14 1 3 1 6-.5 9L3.500 0H9v5c0 3-2 4-4 4H1c2-3 2-6 1-10z" fill="#c97708" opacity=".6" /></g>
    </>,
  },

  bobes: <>
    <path d="M22 48C15 20 36 6 60 6s45 14 38 42c-3-7-6-12-10-15H32c-4 3-7 8-10 15z" fill={MEL.sombra} stroke={MEL.linha} strokeWidth="1.300" strokeLinejoin="round" />
    <Bobe x={21} y={45} r={-82} w={24} /><Bobe x={99} y={45} r={82} w={24} /><Bobe x={28} y={19} r={-50} w={26} /><Bobe x={92} y={19} r={50} w={26} />
    <Bobe x={60} y={-9} w={30} /><Bobe x={60} y={7} w={35} /><Bobe x={60} y={23} w={38} />
    <path d="M42 32c-2 4 0 8 4 8M78 32c2 4 1 7-2 8.500" {...fio(MEL.linha, 2.900)} /><path d="M42 32c-2 4 0 8 4 8M78 32c2 4 1 7-2 8.500" {...fio(MEL.base, 1.300)} />
  </>,

  medusa: {
    tras: <><Cobra pts={[[40, 50], [18, 56], [27, 74], [15, 84]]} g={-120} e={0.95} /><Cobra pts={[[80, 50], [102, 56], [93, 74], [105, 85]]} g={120} e={0.95} brava /><Cobra pts={[[42, 30], [25, 27], [25, 8], [15, 1]]} g={-40} /><Cobra pts={[[78, 30], [95, 27], [95, 8], [105, 0]]} g={40} /><Cobra pts={[[50, 14], [36, 6], [44, -10], [34, -20]]} g={-30} brava /><Cobra pts={[[72, 14], [86, 6], [78, -10], [89, -19]]} g={34} /></>,
    frente: <>
      <path d="M23 47C17 21 36 7 60 7s43 14 37 40c-3-8-7-13-12-16H35c-5 3-9 8-12 16z" fill="#2a7a38" stroke="#123b1c" strokeWidth="1.300" strokeLinejoin="round" />
      <Cobra pts={[[34, 14], [24, 26], [31, 38], [20, 46], [18, 56]]} g={178} e={0.9} /><Cobra pts={[[86, 14], [96, 26], [89, 38], [100, 46], [102, 57]]} g={182} e={0.9} /><Cobra pts={[[56, 8], [40, 12], [48, 24], [35, 32]]} g={-125} e={0.92} /><Cobra pts={[[64, 8], [80, 12], [72, 24], [85, 32]]} g={125} e={0.92} /><Cobra pts={[[60, 26], [54, 12], [68, 2], [60, -14]]} g={-14} e={1.120} brava />
    </>,
  },
}
