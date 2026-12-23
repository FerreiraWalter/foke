// Homenagem às tartarugas do esgoto. A fivela leva a chama do FOKE.
import { n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const espelho = 'translate(120 0) scale(-1 1)'
const CHAMA = 'M0 9c-6 0-9-5-6-10 2-3 5-4 4-9 6 3 11 8 9 14-1 3-3 5-7 5z'
const P = '#0b0b0b'

// ---- bandanas: o pano fica por baixo dos olhos escolhidos e o nó voa para trás
const FURO = 'M34.500 46.500c.5-6 6.500-9.500 13-8.300 5.500 1 9.500 4.300 10 8.600.4 6-4.700 10-11.300 10s-12-4.300-11.700-10.300z'
const bandana = ({ base, sombra, luz, linha }) => ({
  tras: <g strokeLinejoin="round">
    <path d="M90 49c8 0 13 6 21 20-5-2-8.500-1.500-12 1.500-2-8-6-13-11-17z" fill={sombra} stroke={linha} strokeWidth="1.200" />
    <path d="M90 47c8-2 12-12 25-14-3 4.500-3.500 8.500-1.500 13-8-1-14 3-21 7z" fill={base} stroke={linha} strokeWidth="1.200" /><path d="M97 45c4-3 7-6.500 11.500-8.500" {...fio(luz, 1.600)} /><path d="M97 49.500c4-2 8-3.500 12-4" {...fio(sombra, 1.300)} />
  </g>,
  pele: <>
    <path d="M24 42.500C33 32.500 49 34 60 37c11-3 27-4.500 36 5.500l-.8 13.500C88 64.500 71 63.500 60 57.500 49 63.500 32 64.500 24.800 56z" fill={base} />
    <path d="M24.300 51C33 59 49 58 60 52.500 71 58 87 59 95.700 51l-.5 5C88 64.500 71 63.500 60 57.500 49 63.500 32 64.500 24.800 56z" fill={sombra} />
    <path d="M28.500 41C36 36 47 36.500 57 39" {...fio(luz, 1.900)} /><path d="M66 38.600c5-1 10-1.400 14.500-1" {...fio(luz, 1.500)} opacity=".6" />
    <path d="M26 47.500c2 .2 4 .8 5.500 2M94 47.500c-2 .2-4 .8-5.500 2M60 42v9" {...fio(sombra, 1.500)} />
    {[0, 1].map((k) => <g key={k} transform={k ? espelho : undefined}><path d={FURO} fill="#fff" stroke={linha} strokeWidth="1.500" /><path d="M36.500 45c1.500-4 6-6 11-5 4 .8 7 2.800 8.200 5.400-5-3.400-13-4-19.200-.4z" fill="#c9d3df" /></g>)}
    <path d="M24 42.500C33 32.500 49 34 60 37c11-3 27-4.500 36 5.500M24.800 56C32 64.500 49 63.500 60 57.500 71 63.500 88 64.500 95.200 56" {...fio(linha, 1.200)} />
  </>,
  frente: <path d="M92.500 44.500c4-1.500 7 1 7 4.500s-3 6-7 4.500c-1.500-3-1.500-6 0-9z" fill={base} stroke={linha} strokeWidth="1.200" />,
})

export const BANDANAS = {
  bandanaazul: bandana({ base: '#2f7df0', sombra: '#1a53b8', luz: '#9ccbff', linha: '#0d2c6b' }),
  bandanavermelha: bandana({ base: '#e8313a', sombra: '#a8131f', luz: '#ff9d98', linha: '#5c0710' }),
  bandanaroxa: bandana({ base: '#8d4fe0', sombra: '#5c29a6', luz: '#d3b3ff', linha: '#2f1161' }),
  bandanalaranja: bandana({ base: '#ff8a1f', sombra: '#d15a05', luz: '#ffd29a', linha: '#752c02' }),
}

// ---- casco e nunchaku
const PEITO = 'M40 91c6 3.500 34 3.500 40 0 5 14 7.500 30 7 47H33c-.5-17 2-33 7-47z'
const Bastao = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-4.800" y="0" width="9.600" height="35" rx="3" fill="#c98442" /><path d="M1 0h.8a3 3 0 0 1 3 3v29a3 3 0 0 1-3 3H1z" fill="#8a5020" /><path d="M-2.300 5v7" {...fio('#ffd49a', 1.600)} />
    <path d="M-4.800 14.500h9.600v13h-9.600z" fill="#26222b" /><path d="M-4.800 18.500l9.600-3.500M-4.800 22.500l9.600-3.500M-4.800 26.500l9.600-3.500" {...fio('#5b5366', 1.300)} />
    <rect x="-5.500" y="-1.500" width="11" height="5" rx="1.800" fill="#dfe6ee" /><path d="M1.500-1.500h2.200a1.800 1.800 0 0 1 1.800 1.800v1.400a1.800 1.800 0 0 1-1.800 1.800H1.500z" fill="#8e9aab" /><rect x="-4.800" y="0" width="9.600" height="35" rx="3" {...fio('#40200a', 1.100)} />
  </g>
)
// elos ao longo de uma curva, alternando de frente e de lado
const elos = (a, c, b, n) => vezes(n, (k) => {
  const t = k / (n - 1), q = (i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i], d = (i) => (1 - t) * (c[i] - a[i]) + t * (b[i] - c[i])
  return <ellipse key={k} transform={`translate(${n1(q(0))} ${n1(q(1))}) rotate(${n1((Math.atan2(d(1), d(0)) * 180) / Math.PI)})`} rx="2.900" ry={k % 2 ? 0.900 : 2} fill="none" stroke={k % 2 ? '#8e9aab' : '#e6ecf3'} strokeWidth="1.500" />
})

export const EQUIPAMENTO = {
  casco: {
    tras: <>
      <path d="M60 76C26 76 6 100 5 140h110c-1-40-21-64-55-64z" fill="#4c6b24" stroke="#1d2c0b" strokeWidth="1.600" />
      <path d="M60 79.500C29 79.500 10 103 9 140h8c1-33 17-54 43-54s42 21 43 54h8c-1-37-20-60.500-51-60.500z" fill="#8fae3f" /><path d="M89 88c14 10 21 28 22 52h-8c-.6-22-7-38-18-47z" fill="#63832a" />
      <path d="M12 119l8 2M20 100l7 5M34 87l4 6M108 119l-8 2M100 100l-7 5M86 87l-4 6" {...fio('#2f4712', 1.800)} /><path d="M13 113c2-7 5-13 9.500-18" {...fio('#d3e88a', 1.500)} />
    </>,
    frente: <>
      <path d="M34 101c-4 11-6 24-6 37M86 101c4 11 6 24 6 37" {...fio('#000', 1.800)} opacity=".22" />
      <path d={PEITO} fill="#f4d27c" /><path d="M71 93c3.500-.4 7-1 9-2 5 14 7.500 30 7 47H74c1.500-16 .5-32-3-45z" fill="#cf9b41" />
      <path d="M40 91c6 3.500 34 3.500 40 0l2.200 6.500c-9 4-35 4-44.400 0z" fill="#8a5b1c" opacity=".5" />
      <path d="M60 94v44M36.500 107c7 3.500 16 3 23.500 0 7.500 3 16.500 3.500 23.500 0M34 121c8 3.500 18 3 26 0 8 3 18 3.500 26 0" {...fio('#9a6a22', 1.700)} /><path d="M41 100.500c4 1.600 8 2 12 1.700M38.500 112.500c4 1.500 9 1.800 14 1" {...fio('#fff0bd', 1.700)} />
      <path d={PEITO} {...fio('#5e3b0c', 1.300)} />
      <path d="M33.500 91.500l6.500-3.500 44 38-3 7z" fill="#7a4524" /><path d="M33.500 91.500l1.700-.9 46.800 40.200-1 2.200z" fill="#4a2510" /><path d="M40 91.500l40 34.500" {...fio('#c98a58', 1.200)} strokeDasharray="3 2.600" />
      <path d="M17.900 126c25 6.500 59 6.500 84.200 0l.9 12H17z" fill="#7a4524" /><path d="M84 129.300c6-.8 12-1.900 18.100-3.300l.9 12H84z" fill="#4a2510" /><path d="M21 129.500c19 4.200 40 5 57 3.600" {...fio('#c98a58', 1.200)} strokeDasharray="3 2.600" />
      <circle cx="60" cy="130" r="8.500" fill="#e9edf3" stroke="#30343c" strokeWidth="1.400" /><path d="M64 122.600a8.500 8.500 0 0 1 0 14.800c2-4.500 2-10.300 0-14.800z" fill="#9aa5b5" /><path transform="translate(59.500 130.400) scale(.6)" d={CHAMA} fill="#2f7d2b" />
    </>,
  },
  nunchaku: <>
    <path d="M37 131c2 3 6 4 10 3M80 129c3 3 6 4 9 3" {...fio('#000', 4)} opacity=".12" />
    {elos([33, 86], [33, 93], [41, 98], 6)}{elos([87, 86], [87, 92], [80, 96], 6)}
    <Bastao x={42.500} y={99} r={5} /><Bastao x={78.500} y={97} r={-8} />
  </>,
}

// ---- elmo do vilão: aço com três lâminas na testa
export const ELMOS = {
  elmo: <g strokeLinejoin="round">
    {[0, 1].map((k) => <g key={k} transform={k ? espelho : undefined}>
      <path d="M33 5C22-3 17-15 19-30c7 10 16 17 27 23z" fill={k ? '#8995a8' : '#dfe7f1'} stroke="#2b3342" strokeWidth="1.300" /><path d="M22.500-20c4 9 10 15 18 19.500" {...fio(k ? '#b9c4d4' : '#fff', 1.500)} />
      <path d="M27 28C18 30 9 37 5 47c8-2 14-1 20 3l4-14z" fill={k ? '#5e6a7e' : '#aab6c8'} stroke="#2b3342" strokeWidth="1.300" /><path d="M10 43c5-6 10-9 16-10.500" {...fio(k ? '#8d99ad' : '#e9f0f8', 1.400)} />
      <path d="M24 34c-1.500 12 .5 25 9.500 34 3-4 4-8 3.500-12-4-6-5.500-13-5-21z" fill={k ? '#6c788c' : '#c3cedd'} stroke="#2b3342" strokeWidth="1.300" /><path d="M27 41c.2 7 2 13 5 18.500" {...fio(k ? '#97a3b6' : '#fff', 1.500)} />
    </g>)}
    <path d="M23 38C20 8 36-7 60-7s40 15 37 45c-10-6-22-8-37-8s-27 2-37 8z" fill="#b9c4d4" stroke="#2b3342" strokeWidth="1.300" /><path d="M75-4.500c16 6 24 20 22 42.500-6-3.600-12.500-5.800-20-7 4-12 4-24-2-35.500z" fill="#75829a" />
    <path d="M31 20c2-9 7-15 14-18.500" {...fio('#fff', 3)} opacity=".85" />
    <path d="M23 38C33 31.500 45 29.500 60 29.500S87 31.500 97 38l-1.200 6.500C85 38 73 36.500 60 36.500S35 38 24.200 44.500z" fill="#5a2f86" stroke="#2b3342" strokeWidth="1.200" /><path d="M29 38.500c8-4 18-5.700 29-5.700" {...fio('#b48be0', 1.500)} />
    <path d="M60-36c7 11 9 24 7 41h-14c-2-17 0-30 7-41z" fill="#eef3f9" stroke="#2b3342" strokeWidth="1.300" /><path d="M60-36c7 11 9 24 7 41h-7z" fill="#9ba7ba" />
    <path d="M44 4c10-4 22-4 32 0-2 11-8 20-16 26-8-6-14-15-16-26z" fill="#d6deea" stroke="#2b3342" strokeWidth="1.300" /><path d="M62 1.100c5 .2 10 1.200 14 2.900-2 11-8 20-16 26 3-9 4-19 2-28.900z" fill="#8491a6" /><path transform="translate(59.500 12.500) scale(.72)" d={CHAMA} fill="#5a2f86" />
    {[[30, 27], [41, 22.500], [79, 22.500], [90, 27]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="1.900" fill="#3c4658" /><circle cx={x - 0.500} cy={y - 0.600} r=".8" fill="#e9f0f8" /></g>)}
  </g>,
}

// ---- grátis: olhos brancos de quadrinho e a fatia na boca
const Fenda = <><path d="M63.500 51C67 42 77 36.500 90 37.500c.5 11-5.500 17.500-14 17.500-5.500 0-10-1-12.500-4z" fill="#fff" stroke={P} strokeWidth="3" strokeLinejoin="round" /><path d="M68 49.500c4-5 10-8.500 17-9.300" fill="none" stroke="#c9d3df" strokeWidth="1.800" strokeLinecap="round" /></>
export const OLHAR_TARTARUGA = { fenda: <>{Fenda}<g transform={espelho}>{Fenda}</g></> }
export const BOCA_TARTARUGA = {
  pizza: <g strokeLinejoin="round">
    <path d="M44 64c3 1 6 1 9 0" fill="none" stroke={P} strokeWidth="4.500" strokeLinecap="round" />
    <g transform="translate(-2 1) rotate(13 50 63)"><path d="M50 63c10-5 22-9 34-11l6 24c-4 1-5 1-6 5-.600 3-4 3-4.500 0-.5-3-1.500-4.500-4-5.500-2-.8-3.200 0-3.500 2.500-.3 2.600-3.500 2.600-4 0-.6-5-9-9-18-15z" fill="#ffc83a" stroke={P} strokeWidth="2.500" />
    <path d="M58 67c8 2 20 5 31 6l1 3c-4 1-5 1-6 5-.600 3-4 3-4.500 0-.5-3-1.500-4.500-4-5.500-2-.8-3.200 0-3.500 2.500-.3 2.600-3.500 2.600-4 0-.5-4-5-7-10-11z" fill="#f09a17" /><path d="M56 62c7-3 13-5 20-6.500" {...fio('#fff0a6', 2)} />
    <circle cx="69" cy="64.500" r="4.300" fill="#d3352a" /><circle cx="80.500" cy="68.500" r="4.500" fill="#d3352a" /><circle cx="78.500" cy="57.800" r="3" fill="#d3352a" /><path d="M67 63c.6-1 1.600-1.400 2.600-1.300M78.500 67c.6-1 1.600-1.400 2.600-1.300" {...fio('#ff8d78', 1.200)} /><path d="M62.500 62l2.500 1.500M73.500 69.500l1.500 2" {...fio('#3f8f2c', 1.700)} />
    <path d="M82 50.500c-.5-4.500 6-5.500 7.500-1 2.500 8 5 17 6.500 25 .6 4.500-6 6-7.300 1.500C86.500 67.500 84 59 82 50.500z" fill="#d98b3a" stroke={P} strokeWidth="2.500" /><path d="M86 50.500c2 7 4 14 5.500 21" {...fio('#f7c67f', 2)} /></g>
  </g>,
}
