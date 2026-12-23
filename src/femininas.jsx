// Cabelos, maquiagem, acessórios e roupas femininas. Cabelo comprido tem uma parte atrás do corpo.
import { area, fita, lado, n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const espelho = 'translate(120 0) scale(-1 1)'
const TRONCO = 'M60 83c-26 0-42 20-43 55h86c-1-35-17-55-43-55z'
const P = '#0b0b0b'
/** A mesma peça dos dois lados do rosto. */
const Par = ({ children }) => <>{children}<g transform={espelho}>{children}</g></>

const PRETO = { base: '#2c2536', sombra: '#17121f', linha: '#0b0810', luz: '#8272a3' }
const COBRE = { base: '#c4502a', sombra: '#87290f', linha: '#4d1406', luz: '#ff9d66' }
const CASTANHO = { base: '#54301f', sombra: '#321a10', linha: '#1c0d07', luz: '#a86c45' }
const CEREJA = { base: '#d42a78', sombra: '#8e1050', linha: '#4f0529', luz: '#ff8dbd' }
const MEL = { base: '#eab54a', sombra: '#b97a1c', linha: '#6e430a', luz: '#fff0b0' }

// ---- cachos: cada um é uma bola com o caracol por dentro
const Cacho = ({ x, y, r, g = 0, c = CASTANHO }) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${n1(r / 10)})`}><circle r="10" fill={c.base} stroke={c.linha} strokeWidth="1.300" /><path d="M-9.600 2.500A10 10 0 0 0 9.500 3C5 7-5 7-9.600 2.500z" fill={c.sombra} /><path d="M-6-3.500C-4-8 5-8 6-1.500 6.500 4-2.500 5-3 .5-3-2.500 1.500-3 2-.3" {...fio(c.luz, 1.500)} /></g>
const JUBA = vezes(17, (k) => { const a = Math.PI * (0.83 + (k * 1.340) / 16), R = 38 + (k % 2) * 5; return { x: 60 + Math.cos(a) * R * 1.02, y: 42 + Math.sin(a) * R, r: 11 + (k % 3) * 1.100, g: k * 47 } })

// ---- tranças: gomos que se cruzam ao longo da descida
const GOMOS = vezes(9, (k) => ({ x: 19.500 - Math.sin(k * 0.5) * 1.800, y: 52 + k * 8.200, e: 1 - k * 0.035 }))
const Tranca = () => <>
  {GOMOS.map(({ x, y, e }, k) => <g key={k} transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 10) / 10})`} stroke={PRETO.linha} strokeWidth="1.100" strokeLinejoin="round"><path d="M7-6c2 6-2 11-8 13-2-5 1-10 8-13z" fill={PRETO.sombra} /><path d="M-7-6c-2 6 1 12 8 14 3-6-1-11-8-14z" fill={PRETO.base} /><path d="M-5-2c0 3 1.500 5.500 4 7" {...fio(PRETO.luz, 1.200)} /></g>)}
  {[2, 5].map((k) => <g key={k} transform={`translate(${n1(GOMOS[k].x)} ${n1(GOMOS[k].y - 3)})`}><rect x="-7" y="-2.800" width="14" height="5.600" rx="2.200" fill="#ffc93d" stroke="#7a4c05" strokeWidth="1" /><path d="M-4.500-1h5" {...fio('#fff6c9', 1.200)} /></g>)}
  <path d="M14.500 123c-1 5-1 9 1 13 3 1 5 1 7 0 2-4 2-8 1-13z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.100" /><rect x="13.500" y="119.500" width="11" height="5" rx="2" fill="#ffc93d" stroke="#7a4c05" strokeWidth="1" />
</>

// ---- rabo de cavalo
const RABO = fita([[62, 6], [70, -15], [90, -17], [101, 10], [98, 44], [104, 72], [100, 98]], (t) => (5 + 10.500 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.85)) ** 0.8) * (1 - t ** 5), 46)

const Petala = ({ g, cor, linha, luz }) => <g transform={`rotate(${g})`}><path d="M0 0C-9-5-11-15-5-20-3-22-1-21 0-19 1-21 3-22 5-20 11-15 9-5 0 0z" fill={cor} stroke={linha} strokeWidth="1.100" strokeLinejoin="round" /><path d="M0-4v-10" {...fio(luz, 1.500)} /></g>

export const CABELOS_F = {
  liso: {
    tras: <><path d="M60 3C27 3 11 23 12 57c1 27-6 49-3 74 11 6 26 4 31-4V70h40v57c5 8 20 10 31 4 3-25-4-47-3-74C109 23 93 3 60 3z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" /><path d="M96 24c9 11 13 22 12 35-1 26 6 48 3 72-6 3-13 4-19 2 8-34 9-70 4-109z" fill={PRETO.sombra} /><path d="M17 62c0 24-5 44-4 64" {...fio(PRETO.luz, 1.500)} /></>,
    frente: <>
      <Par><path d="M26 30C17 50 23 74 17 97c-2 10-2 19 1 27 6 2 12 1 14-5 2-22-4-43-3-62 0-9 2-17 5-23z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.200" strokeLinejoin="round" /><path d="M27 58c0 20 5 40 4 60M22.500 60c1 18-3 34-3.500 50" {...fio(PRETO.sombra, 1.600)} /></Par>
      <path d="M22 50C17 21 36 4 60 4s43 17 38 46c-1-6-3-11-6-14H28c-3 3-5 8-6 14z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" strokeLinejoin="round" />
      <path d="M26 39C26 20 40 11 60 11s34 9 34 28c-5-2-9-2.500-13-2.600l-2-2-3 2c-9-.7-20-.8-29 0l-3-2-2 2c-6 0-11 .8-16 2.600z" fill={PRETO.base} /><path d="M76 13c12 4 18 13 18 26-5-2-9-2.500-13-2.600l-2-2-3 2c3-7 3-15 0-23.400z" fill={PRETO.sombra} />
      <path d="M44 36c0-8 2-15 6-21M60 35.500V14M75 36c0-8-2-15-5-21M34 37c0-8 3-14 8-19" {...fio(PRETO.sombra, 1.300)} /><path d="M33 25c4-6 10-9.500 18-10.500M57 13.500c5-.3 9 .2 13 1.200" {...fio(PRETO.luz, 3)} />
    </>,
  },

  ondas: {
    tras: <><path d="M60 2C29 2 11 20 14 48c1 9-7 14-6 24 1 8 5 10 3 19-2 8-6 12-3 21 2 8 9 12 19 14 10 1 16-4 17-10h32c1 6 7 11 17 10 10-2 17-6 19-14 3-9-1-13-3-21-2-9 2-11 3-19 1-10-7-15-6-24C109 20 91 2 60 2z" fill={COBRE.sombra} stroke={COBRE.linha} strokeWidth="1.300" /></>,
    frente: <>
      <Par><path d="M61 6C35 3 18 22 21 48c1 8-6 13-5 23 1 7 6 9 4 17-2 7-5 13-1 21 4 6 13 6 16-1 2-7-4-11-3-19 1-7 4-10 2-18-2-8-5-12-3-22C34 31 52 28 61 6z" fill={COBRE.base} stroke={COBRE.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M28 34c-6 15 3 21-2 33-3 8 3 12 1 20-1 7-4 11-1 18" {...fio(COBRE.sombra, 1.700)} /><path d="M50 13c-11 4-18 10-21 19M21.500 68c0 6 4 9 3.500 15" {...fio(COBRE.luz, 2.500)} /><path d="M56 17c-6 6-14 10-20 17" {...fio(COBRE.sombra, 1.300)} /></Par>
    </>,
  },

  cachos: {
    tras: <><path d="M60 0C26 0 8 20 9 50c0 18 4 30 12 38h78c8-8 12-20 12-38C112 20 94 0 60 0z" fill={CASTANHO.sombra} />{[[18, 82, 12], [102, 82, 12], [25, 97, 10.500], [95, 97, 10.500]].map(([x, y, r], k) => <Cacho key={k} x={x} y={y} r={r} g={k * 80} />)}{JUBA.map((c, k) => <Cacho key={k} {...c} />)}</>,
    frente: <>
      <path d="M21 45C17 20 36 7 60 7s43 13 39 38c-4-8-9-13-15-16H36c-6 3-11 8-15 16z" fill={CASTANHO.base} />
      {[[21, 50, 8.500], [99, 50, 8.500], [19, 65, 7.500], [101, 65, 7.500], [36, 12, 10], [84, 12, 10], [60, 6, 11], [26, 31, 10], [94, 31, 10], [48, 16, 9.500], [73, 16, 9.500], [38, 27, 8], [83, 27, 8], [53, 28, 7.500], [68, 27, 8]].map(([x, y, r], k) => <Cacho key={k} x={x} y={y} r={r} g={k * 67} />)}
    </>,
  },

  trancas: {
    frente: <>
      <Par><Tranca /></Par>
      <path d="M22 54C15 23 34 6 60 6s45 17 38 48c-3-14-9-22-17-26-6-3-13-5-21-9-8 4-15 6-21 9-8 4-14 12-17 26z" fill={PRETO.base} stroke={PRETO.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M81 10c14 7 21 21 17 44-3-14-9-22-17-26-4-2-8-3.500-12-5 6-3 10-7 12-13z" fill={PRETO.sombra} />
      <path d="M60 7v12M51 7.500C44 12 38 19 33 32M42 10c-8 5-14 13-17 28M69 7.500C76 12 82 19 87 32M78 10c8 5 14 13 17 28" {...fio(PRETO.linha, 1.400)} /><path d="M46.500 10.500C40 15 34 22 30 31M55.500 9.500c-4 4-7 8-9.500 13" {...fio(PRETO.luz, 1.700)} strokeDasharray="3 2.500" />
    </>,
  },

  coques: {
    tras: <Par><g transform="translate(27 5)"><circle r="18" fill={CEREJA.base} stroke={CEREJA.linha} strokeWidth="1.400" /><path d="M-17 6A18 18 0 0 0 18 2C10 11-7 13-17 6z" fill={CEREJA.sombra} /><path d="M-11-5C-8-14 9-14 11-3 12 8-6 10-7 0-7-7 5-8 6-1 6 3 0 4-1 1" {...fio(CEREJA.linha, 1.400)} /><path d="M-13-4c1.500-5 5-9 10-10" {...fio(CEREJA.luz, 2.600)} /></g></Par>,
    frente: <>
      <Par><path d="M27 31c-7 12-6 26-3 40 1 4 4 4 4 0 0-11 0-22 6-34z" fill={CEREJA.base} stroke={CEREJA.linha} strokeWidth="1.200" strokeLinejoin="round" /><path d="M27 42c-1.500 7-1.500 14-1 21" {...fio(CEREJA.luz, 1.400)} /></Par>
      <path d="M23 48C18 22 36 7 60 7s42 15 37 41c-2-9-6-15-11-19-9 4-20 3-29-6-7 9-15 11-23 8-5 4-9 9-11 17z" fill={CEREJA.base} stroke={CEREJA.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M80 12c13 6 20 18 17 36-2-9-6-15-11-19-5 2-10 2.500-15 1.500 7-4 11-10 9-18.500z" fill={CEREJA.sombra} />
      <path d="M57 23c2-5 2-10 1-15M45 28c-1-7 0-13 4-19M72 28c0-7-2-13-6-19M34 31c0-7 2-13 6-17" {...fio(CEREJA.sombra, 1.400)} /><path d="M32 24c3-5 7-8.500 12-10.500M51 12.500c2-.5 3.500-.7 5-.7" {...fio(CEREJA.luz, 2.800)} />
    </>,
  },

  rabo: {
    tras: <><path d={area(RABO, -1, 1)} fill={MEL.base} stroke={MEL.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d={area(RABO, -1, -0.35)} fill={MEL.sombra} opacity=".55" /><path d={'M' + RABO.slice(6, 42).map((q) => lado(q, 0.1)).join('L')} {...fio(MEL.sombra, 1.500)} /><path d={'M' + RABO.slice(7, 30).map((q) => lado(q, -0.55)).join('L')} {...fio(MEL.luz, 2.200)} /></>,
    frente: <>
      <path d="M22 47C18 20 37 7 60 7s42 13 38 40c-4-10-9-16-16-19-14-6-31-6-44 0-7 3-12 9-16 19z" fill={MEL.base} stroke={MEL.linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M82 12c13 6 19 18 16 35-4-10-9-16-16-19-4-2-8-3-12-3.800 7-2 12-6 12-12.200z" fill={MEL.sombra} opacity=".8" />
      <path d="M61 9c-14 2-26 8-34 21M62 9c-9 4-15 9-19 16M63 9c0 5 0 10-1 15M65 9c8 4 13 9 16 17M67 9c13 3 22 9 27 21" {...fio(MEL.sombra, 1.300)} /><path d="M34 22c5-5 11-8 17-9.500" {...fio(MEL.luz, 2.800)} />
      <Par><path d="M29 31c-7 11-8 24-5 37 1 3 3 3 3 0 0-12 2-22 8-33z" fill={MEL.base} stroke={MEL.linha} strokeWidth="1.100" strokeLinejoin="round" /></Par>
      <g transform="translate(65 5) rotate(24)"><path d="M-12-1c-1-6 4-7 6-5 2-3 5-3 7 0 3-2 7-1 7 3 4 1 3 7-1 7-1 4-6 4-7 1-3 2-6 2-7-1-4 1-7-2-5-5z" fill="#d8204c" stroke="#5e0720" strokeWidth="1.200" strokeLinejoin="round" /><path d="M-6-4c0 2 1 4 2 5M1-5c0 3 1 5 1 7M6-2c-1 1-1 3-1 4" {...fio('#8f0d30', 1.200)} /><path d="M-9-2.500c1-1.500 2-1.800 3-1.500" {...fio('#ff93ad', 1.400)} /></g>
    </>,
  },

  laco: <g transform="translate(60 11) rotate(-7)" strokeLinejoin="round">
    <path d="M-5 4c-6 8-14 14-24 17l1 5 7-1 2 6C-9 26-1 16 3 6zM5 4c6 8 12 13 21 16l-1 5-7-1-3 6C7 24 1 15-2 6z" fill="#9c1030" stroke="#45041a" strokeWidth="1.300" />
    <path d="M-4-3C-14-19-32-24-40-17c-6 6-5 24 1 30 8 5 26-2 35-9z" fill="#de2450" stroke="#45041a" strokeWidth="1.500" /><path d="M4-3C14-19 32-24 40-17c6 6 5 24-1 30C31 18 13 11 4 4z" fill="#de2450" stroke="#45041a" strokeWidth="1.500" />
    <path d="M-40 6c1 3 1 5 1 7 8 5 26-2 35-9v-3c-12 7-25 11-36 5zM40 6c-1 3-1 5-1 7-8 5-26-2-35-9v-3c12 7 25 11 36 5z" fill="#9c1030" /><path d="M-7-1c-8-3-17-4-25-2M-7 1c-7 1-13 3-19 6M7-1c8-3 17-4 25-2M7 1c7 1 13 3 19 6" {...fio('#9c1030', 1.600)} />
    <path d="M-34-15c5-3 12-1 18 4M14-11c6-5 12-7 17-6" {...fio('#ff8ba4', 2.600)} /><path d="M-7-6c4-2.500 10-2.500 14 0 1.500 4 1.500 9 0 13-4 2.500-10 2.500-14 0-1.500-4-1.500-9 0-13z" fill="#de2450" stroke="#45041a" strokeWidth="1.400" /><path d="M-3.500-4.500c-.7 3-.7 6 0 9" {...fio('#ff8ba4', 1.800)} />
  </g>,

  hibisco: <g transform="translate(87 24) scale(.94)" strokeLinejoin="round">
    <path d="M-6 8c-12-1-19 4-22 12 9 3 18 0 24-7zM6 9c5 8 13 12 21 9 0-9-7-15-17-15z" fill="#1f8a55" stroke="#0a3a22" strokeWidth="1.200" /><path d="M-23 17c6-2 11-5 16-8M23 15c-5-1-9-4-13-7" {...fio('#7fdc9b', 1.200)} />
    {vezes(5, (k) => <Petala key={k} g={k * 72 - 20} cor={k % 2 ? '#ff4f6d' : '#ff6b7f'} linha="#7d0a26" luz="#ffc0c4" />)}<circle r="4" fill="#a8102f" /><path d="M0 0c4-3 8-8 10-14" {...fio('#ffdf6b', 2.600)} /><path d="M7-11h.1M11-9h.1M9-16h.1M13-14h.1" {...fio('#ff9d1c', 3)} />
  </g>,

  tiara: <g strokeLinejoin="round">
    <path d="M25 33C32 14 88 14 95 33l-3 3C82 22 38 22 28 36z" fill="#dfe5f2" stroke="#4b5470" strokeWidth="1.200" /><path d="M31 23c-3-7-3-12-2-16 5 2 8 5 10 10 1-9 3-14 6-18 4 4 6 8 7 14 2-11 4-19 8-25 4 6 6 14 8 25 1-6 3-10 7-14 3 4 5 9 6 18 2-5 5-8 10-10 1 4 1 9-2 16-16-10-42-10-58 0z" fill="#f4f7ff" stroke="#4b5470" strokeWidth="1.300" /><path d="M68 13c1-6 3-10 7-14 3 4 5 9 6 18 2-5 5-8 10-10 1 4 1 9-2 16-6-4-13-6.500-21-7.500z" fill="#a9b4d1" />
    <path d="M60-4c4 5 5 9 0 14-5-5-4-9 0-14z" fill="#e0285f" stroke="#6b0828" strokeWidth="1" /><path d="M59-1c-1 2-1.300 4-1 6" {...fio('#ffb3c9', 1.200)} />{[[45, 9], [75, 9], [33, 14], [87, 14]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.300" fill="#45b8ff" stroke="#124a7a" strokeWidth=".9" />)}<path d="M33 27c7-6 17-8.500 27-8.500" {...fio('#fff', 1.500)} />
  </g>,
}

const Argola = () => <><circle cx="20" cy="70" r="10.500" {...fio('#7a4c05', 4.800)} /><circle cx="20" cy="70" r="10.500" {...fio('#f7bd34', 3)} /><path d="M11.500 65.500c1.500-3 4-5 7-5.600" {...fio('#fff3b8', 1.500)} /></>
const Aro = () => <><path d="M57 45C51 38 38 37 28 37c-4-1-8-4-11-8-1 8 1 14 5 17 0 11 7 17 17 17s17-7 18-18z" fill="#ff6fae" fillOpacity=".34" /><path d="M33 42c4-1.500 9-1.300 13 0L36 57c-3-3-4.500-9-3-15z" fill="#fff" opacity=".28" /><path d="M57 45C51 38 38 37 28 37c-4-1-8-4-11-8-1 8 1 14 5 17 0 11 7 17 17 17s17-7 18-18z" {...fio('#16101a', 3.800)} /><path d="M22.500 36.500c2.500 1.200 5 1.600 8 1.600" {...fio('#fff', 1.300)} opacity=".7" /></>
export const ROSTO_F = {
  gatinho: { frente: <><Par><Aro /></Par><path d="M57 45c2-1.500 4-1.500 6 0" {...fio('#16101a', 3.800)} /></> },
  argolas: { frente: <Par><Argola /></Par> },
  sardas: { pele: <><Par><ellipse cx="36" cy="61" rx="9.500" ry="6" fill="#ff5d7a" opacity=".42" /></Par><path d="M52 55h.1M57 57.500h.1M63 57.500h.1M68 55h.1M60 54h.1M46 57h.1M74 57h.1M42 60h.1M78 60h.1" {...fio('#a8552f', 2.300)} /></> },
}

const LACRE = 'M42 86c5 5 31 5 36 0'
const contas = (n, y, fundo, r) => vezes(n, (k) => { const t = k / (n - 1), u = 2 * t - 1; return [n1(60 + u * 25), n1(y + (1 - u * u) * fundo), r] })
const Perola = ({ x, y, r }) => <g><circle cx={x} cy={y} r={r} fill="#f7f1ea" stroke="#8c7f86" strokeWidth=".9" /><path d={`M${n1(x + r * 0.75)} ${n1(y - r * 0.2)}a${r * 0.8} ${r * 0.8} 0 0 1-${n1(r * 1.200)} ${n1(r * 0.9)}`} {...fio('#cdb9c4', 1.100)} /><circle cx={n1(x - r * 0.3)} cy={n1(y - r * 0.35)} r={n1(r * 0.28)} fill="#fff" /></g>
export const PESCOCO_F = {
  perolas: <>{contas(15, 86, 22, 3.300).map(([x, y, r]) => <Perola key={x} x={x} y={y} r={r} />)}{contas(11, 84, 9, 3).map(([x, y, r]) => <Perola key={'c' + x} x={x} y={y} r={r} />)}</>,

  gargantilha: <>
    <path d="M37 82c8 6 38 6 46 0l1.500 8c-9 7-40 7-49 0z" fill="#1a141d" /><path d={LACRE} {...fio('#5d4a66', 1.200)} strokeDasharray="1.500 2.500" />
    {vezes(9, (k) => { const u = (k - 4) / 4; return <path key={k} transform={`translate(${n1(60 + u * 21)} ${n1(94.700 - u * u * 4.200)}) rotate(${n1(-u * 14)})`} d="M-3-1c0 5 6 5 6 0" fill="#1a141d" /> })}
    <circle cx="60" cy="98" r="2.200" {...fio('#ffc93d', 1.500)} /><path d="M60 100.500c5 5 7 9 7 12.500a7 7 0 0 1-14 0c0-3.500 2-7.500 7-12.500z" fill="#d3143c" stroke="#ffc93d" strokeWidth="1.700" /><path d="M56.500 111c0-2 1-4 2.500-6" {...fio('#ff9db1', 1.600)} />
  </>,

  vestido: <>
    <path d="M37 88c-3 6-4 11-5 18M83 88c3 6 4 11 5 18" {...fio('#06402f', 3.600)} /><path d="M37 88c-3 6-4 11-5 18M83 88c3 6 4 11 5 18" {...fio('#19a877', 2)} />
    <path d="M27 107c10-3 22 1 33 12 11-11 23-15 33-12 6 9 9 20 10 31H17c1-11 4-22 10-31z" fill="#12936a" stroke="#06402f" strokeWidth="1.400" strokeLinejoin="round" /><path d="M93 107c6 9 9 20 10 31H84c5-10 7-20 4-31z" fill="#0a5f44" />
    <path d="M60 119c-3 6-8 11-14 19M60 119c4 6 9 11 13 19M34 113c-3 8-5 16-6 25" {...fio('#0a5f44', 1.800)} /><path d="M31 111c8-1 16 2 23 9M41 124c-3 4-5 8-6 12" {...fio('#7df0c0', 1.700)} />
  </>,

  jaqueta: <>
    <path d={TRONCO} fill="#25212b" /><path d="M84 91c12 9 18 25 19 47H88c2-18 0-34-4-47z" fill="#131018" />
    <path d="M44 88c4 5 28 5 32 0 2 16 0 34-4 50H49c-5-16-7-34-5-50z" fill="#f5f0ea" /><path d="M68 91c3-.6 6-1.600 8-3 2 16 0 34-4 50h-7c3-15 4-31 3-47z" fill="#cfc6bf" />
    <path d="M40 85c-7 3-11 7-13 12l8 5-4 6 18 22c-2-16-4-30-5-42zM80 85c7 3 11 7 13 12l-8 5 4 6-17 22c2-16 3-30 4-42z" fill="#37313f" stroke="#0b080f" strokeWidth="1.300" strokeLinejoin="round" /><path d="M38 89c-3 2-5 4-6 7M35 109l9 11" {...fio('#8d8299', 1.700)} />
    <path d="M49 130l1.500 8M71 130l-1.500 8M45 95l3.500 32M75 95l-3.500 32" {...fio('#dbe1ea', 1.900)} strokeDasharray="1.700 1.500" /><path d="M24 118l9 4M88 122l9-4" {...fio('#dbe1ea', 1.700)} />{[[31, 98], [89, 98], [33, 113], [87, 113]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.700" fill="#dbe1ea" />)}
  </>,
}

const Cilios = () => <><circle cx="46" cy="47" r="8.500" /><circle cx="48.700" cy="44" r="3" fill="#fff" /><circle cx="43" cy="50" r="1.400" fill="#fff" /><path {...fio(P, 2.800)} d="M38.500 43l-6.500-3M40.500 40l-5-5.500M44 38l-2.500-6.500" /></>
const Delineado = () => <><path d="M34 47.500C37 40 50 38.500 55.500 48.500 51 54.500 40 55 34 47.500z" fill="#fff" /><circle cx="45.500" cy="47" r="5.600" fill="#2f8f63" /><circle cx="45.500" cy="47" r="2.900" /><circle cx="47.300" cy="45" r="1.600" fill="#fff" /><path d="M56.500 49.500C51 37.500 37 39 31.500 45.500L23 41.500c2.500 5 6 7.500 11 7.500 5-6.500 16-7.500 22.500.5z" /><path {...fio(P, 1.700)} d="M37 51.500c4 3.500 11 3.500 15.500.5M34 35.500c5-4 12-4.500 18-1.500" /></>
export const OLHOS_F = { cilios: <Par><Cilios /></Par>, delineado: <Par><Delineado /></Par> }
export const BOCAS_F = {
  batom: <><path d="M46 64c4-4 8.500-6.500 11.300-6.500 1.300 0 1.900.9 2.700.9s1.400-.9 2.700-.9C65.500 57.500 70 60 74 64c-3.500 5.500-8.500 8.500-14 8.500S49.500 69.500 46 64z" fill="#d3122f" /><path d="M46 64c5 1.300 9.500-.6 14 .6 4.500-1.200 9 .7 14-.6" {...fio('#5e0413', 1.700)} /><path d="M54.500 68.700c3 1.300 6.500 1.400 9.500.2" {...fio('#ff9aa5', 1.800)} /></>,
  gloss: <><path d="M44 60c5-3 10-4.500 13.300-4.500 1.300 0 1.900.8 2.700.8s1.400-.8 2.700-.8C66 55.500 71 57 76 60c-2.500 9-8.500 14-16 14s-13.500-5-16-14z" fill="#ff5f9e" /><path d="M48.500 61c7.500 1.600 15.500 1.600 23 0-2 5.500-6.300 8-11.500 8s-9.500-2.500-11.500-8z" fill={P} /><path d="M50 61.300c6.500 1.200 13.500 1.200 20 0l-1.500 3c-5.500 1-11.500 1-17 0z" fill="#fff" /><path d="M56 71.600c2.500.6 5 .6 7.500 0" {...fio('#ffd0e2', 1.600)} /></>,
}

// ---- fundos
const Rosa = ({ x, y, e = 1, g = 0, c = ['#c41237', '#8d0a28', '#ff6c84', '#4a0315'] }) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`} strokeLinejoin="round">
    {vezes(5, (k) => <path key={k} transform={`rotate(${k * 72})`} d="M-9-6C-16-17-6-24 2-22c10 2 13 11 6 18z" fill={k % 2 ? c[0] : c[1]} stroke={c[3]} strokeWidth="1.200" />)}
    {vezes(4, (k) => <path key={'m' + k} transform={`rotate(${k * 90 + 30})`} d="M-7-3c-5-9 3-15 9-13 7 2 8 9 3 14z" fill={k % 2 ? c[1] : c[0]} stroke={c[3]} strokeWidth="1.100" />)}
    <circle r="7" fill={c[0]} stroke={c[3]} strokeWidth="1.100" /><path d="M-4.500 1C-5-5 4-6 4.500 0 5 4-2 5-2 .5-2-2 1.500-2 1.500 0" {...fio(c[3], 1.300)} /><path d="M-13-13c1-4 4-6 8-7M-6-9c1-3 3-4 5-4.500" {...fio(c[2], 1.700)} />
  </g>
)
const Folha = ({ x, y, g, e = 1 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><path d="M0 0c-9-6-11-18 0-30C11-18 9-6 0 0z" fill="#1c5a3a" stroke="#07210f" strokeWidth="1.200" /><path d="M0-1c6-6 7-16 0-29z" fill="#0f3d26" /><path d="M0-3v-22M0-9l-4-4M0-15l-4-4" {...fio('#5bb583', 1)} /></g>
const LAMPADAS = vezes(14, (k) => { const a = (k / 14) * Math.PI * 2 - Math.PI / 2; return [n1(80 + Math.cos(a) * 41.500), n1(48 + Math.sin(a) * 41.500)] })
const BLUSH = ['#f2a0a8', '#cc6d7c', '#ffe0de', '#6b2433']

export const cenasFemininas = {
  espelho: (i) => <>
    <defs>
      <linearGradient id={i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1238" /><stop offset="1" stopColor="#2a0719" /></linearGradient>
      <linearGradient id={i + 'v'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d7c3f0" /><stop offset=".45" stopColor="#8d6fc0" /><stop offset="1" stopColor="#3a2560" /></linearGradient>
      <linearGradient id={i + 'o'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset=".5" stopColor="#d99a2b" /><stop offset="1" stopColor="#7d4a0c" /></linearGradient>
      <radialGradient id={i + 'h'}><stop offset="0" stopColor="#fff2c4" stopOpacity=".95" /><stop offset=".35" stopColor="#ffd27a" stopOpacity=".45" /><stop offset="1" stopColor="#ffb14d" stopOpacity="0" /></radialGradient>
      <linearGradient id={i + 'm'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9d2" /><stop offset=".2" stopColor="#d98f95" /><stop offset="1" stopColor="#7b3448" /></linearGradient>
    </defs>
    <rect width="160" height="100" fill={`url(#${i})`} />{vezes(9, (k) => <path key={k} d={`M${k * 20} 0v88`} stroke="#75204c" strokeWidth="6" opacity=".45" />)}
    <circle cx="80" cy="48" r="70" fill={`url(#${i}h)`} opacity=".55" />
    <circle cx="80" cy="50" r="47" fill="#1a0410" opacity=".5" /><circle cx="80" cy="48" r="47" fill={`url(#${i}o)`} stroke="#3d1c05" strokeWidth="1.300" /><circle cx="80" cy="48" r="35.500" fill={`url(#${i}v)`} stroke="#3d1c05" strokeWidth="1.300" /><path d="M56 34l22-20 9 .5-32 29zM54 52l42-37 4 2-44 40z" fill="#fff" opacity=".35" />
    {LAMPADAS.map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="10" fill={`url(#${i}h)`} />)}{LAMPADAS.map(([x, y]) => <g key={'l' + x + '-' + y}><circle cx={x} cy={y} r="4.300" fill="#fff6d6" stroke="#b06f16" strokeWidth=".9" /><circle cx={x - 1.200} cy={y - 1.300} r="1.300" fill="#fff" /></g>)}
    <rect y="86" width="160" height="14" fill={`url(#${i}m)`} /><path d="M0 86h160" stroke="#3a0f20" strokeWidth="1.200" />
    {/* perfume e batom */}
    <g stroke="#2a0818" strokeWidth="1.200" strokeLinejoin="round"><path d="M6 66h22c2 0 3 1 3 3v17c0 2-1 3-3 3H6c-2 0-3-1-3-3V69c0-2 1-3 3-3z" fill="#ff9ac0" /><path d="M4.500 76h25v9.500c0 1.500-1 2.500-2.500 2.500H7c-1.500 0-2.500-1-2.500-2.500z" fill="#e0407f" /><path d="M12 60h10v6H12z" fill="#ffe08a" /><path d="M10 51h14v9H10z" fill="#d99a2b" /><path d="M40 72h10v17H40z" fill="#1c1420" /><path d="M41 63h8v9h-8z" fill="#ffd25f" /><path d="M42 63V53c3-4 5-5 6-5v15z" fill="#d3122f" /></g><path d="M7 70v12M12.500 53v5M43.500 75v10" {...fio('#fff', 1.500)} opacity=".7" />
    {/* pincéis */}
    <g stroke="#2a0818" strokeWidth="1.200" strokeLinejoin="round"><path d="M126 72L119 49l3-1 8 24zM137 72V47h3.500v25zM146 72l7-23 3 1-6 22z" fill="#1c1420" /><path d="M119 49c-5-5-6-12-4-17 6 2 9 8 8 16z" fill="#ff9ac0" /><path d="M135.500 47c-3-6-1-14 3.300-18 4.300 4 6.300 12 3.300 18z" fill="#f7d9c8" /><path d="M153 49c0-6 2-11 6-14 2 5 1 11-3 15z" fill="#8a5bd0" /><path d="M121 70h34l-3 17c0 2-28 2-28 0z" fill="#efe6f5" /><path d="M146 70h9l-3 17c0 1-3 1.500-8 1.700z" fill="#b9a5cc" /></g><path d="M126 74l1.500 10" {...fio('#fff', 1.800)} />
  </>,

  rosas: (i) => <>
    <defs><radialGradient id={i} cx=".5" cy=".45" r=".7"><stop offset="0" stopColor="#5c1830" /><stop offset=".6" stopColor="#210a18" /><stop offset="1" stopColor="#0b0409" /></radialGradient></defs>
    <rect width="160" height="100" fill={`url(#${i})`} />
    {[[30, 40, -50], [48, 22, -20], [112, 22, 25], [131, 42, 60], [22, 72, -80], [138, 72, 85], [66, 14, -35], [96, 14, 40], [46, 84, -120], [114, 84, 120], [6, 22, 10], [154, 20, -15], [4, 96, 30], [156, 96, -30]].map(([x, y, g], k) => <Folha key={k} x={x} y={y} g={g} e={1.050} />)}
    <Rosa x={8} y={48} e={0.95} g={20} /><Rosa x={152} y={50} e={0.95} g={-30} c={BLUSH} /><Rosa x={18} y={14} e={0.8} g={50} c={BLUSH} /><Rosa x={142} y={12} e={0.8} g={10} /><Rosa x={14} y={88} e={0.9} g={70} c={BLUSH} /><Rosa x={146} y={90} e={0.9} g={40} />
    <Rosa x={80} y={9} e={0.8} g={15} c={BLUSH} /><Rosa x={56} y={16} e={0.85} g={-20} /><Rosa x={104} y={16} e={0.85} g={35} /><Rosa x={37} y={36} e={1} g={10} c={BLUSH} /><Rosa x={123} y={36} e={1} g={-15} c={BLUSH} /><Rosa x={39} y={66} e={1.150} g={60} /><Rosa x={121} y={66} e={1.150} g={-40} /><Rosa x={60} y={90} e={0.9} g={0} c={BLUSH} /><Rosa x={100} y={90} e={0.9} g={80} c={BLUSH} />
  </>,
}
