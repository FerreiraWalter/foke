// Fundos de lugar: cada um é visto de um jeito (de cima, em corte, de baixo do disco).
// A cabeça do boneco fica em (80, 46); no retrato quadrado só aparece de x = 30 a 130.
import { fio, mexe, n1, sorte, vezes } from './traco.js'

const polar = (x, y, r, a) => `${n1(x + Math.cos(a) * r)} ${n1(y + Math.sin(a) * r)}`

// ---- praia vista de cima
const Guarda = ({ x, y, r, c, d = '#fff8ea', n = 12, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g})`}>
  <circle r={r} transform={`rotate(${-g}) translate(${r * 0.32} ${r * 0.42})`} fill="#6b4310" opacity=".32" /><circle r={r} fill={d} />
  <path d={vezes(n / 2, (k) => { const a = (k * 4 * Math.PI) / n; return `M0 0L${polar(0, 0, r, a)}A${r} ${r} 0 0 1 ${polar(0, 0, r, a + (2 * Math.PI) / n)}z` }).join('')} fill={c} />
  <path d={`M0 0L${polar(0, 0, r, 0.5 - g / 57.3)}A${r} ${r} 0 0 1 ${polar(0, 0, r, 3.4 - g / 57.3)}z`} fill="#3a1a05" opacity=".16" /><circle r={r * 0.36} fill="none" stroke="#3a1a05" strokeWidth=".5" opacity=".25" /><circle r={r * 0.09} fill="#7a4a1a" />
</g>
const mar = (d) => `M${126 + d}-6C${104 + d} 10 ${112 + d} 22 ${86 + d} 36 ${62 + d} 50 ${70 + d} 64 ${42 + d} 76 ${22 + d} 84 ${20 + d} 96 ${8 + d} 108`
const renda = vezes(26, (k) => { const t = k / 25, x = 112 - t * 100 + Math.sin(k * 2.100) * 3, y = 6 + t * 92 + Math.cos(k * 1.700) * 3; return `M${n1(x - 4)} ${n1(y)}q${n1(2 + sorte(k, 1) * 3)} ${n1(-4 - sorte(k, 2) * 3)} ${n1(5 + sorte(k, 3) * 4)} ${n1(-1 - sorte(k, 4) * 3)}` }).join('')
const areia = vezes(110, (k) => { const x = 40 + sorte(k, 1) * 122, y = sorte(k, 2) * 102; return x + y * 1.050 > 142 ? `M${n1(x)} ${n1(y)}h.1` : '' }).join('')
const Pegadas = ({ d }) => <path d={d} {...fio('#c69a5a', 1.300)} strokeDasharray="1.2 3.2" />

// ---- aurora: colunas de luz em degraus e os pinguins assistindo
const cortina = (n, passo, x0, base, alto) => {
  const cor = ['', '', '', '']
  vezes(n, (k) => { const x = x0 + k * passo, b = base(k), h = alto * (0.6 + sorte(k, 3) * 0.55); [1, 0.62, 0.34, 0.12].forEach((e, j) => { cor[j] += `M${n1(x)} ${n1(b - h * e)}h${passo - 0.5}V${n1(b)}h-${passo - 0.5}z` }) })
  return cor
}
const CORTINA1 = cortina(54, 3, -1, (k) => 40 + Math.sin(k * 0.21 + 1) * 11 + Math.sin(k * 0.47) * 4, 46)
const CORTINA2 = cortina(54, 3, -1, (k) => 24 + Math.sin(k * 0.17 + 3.600) * 9 + Math.sin(k * 0.6) * 3, 34)
const Pinguim = ({ x, y, e = 1, g = 0, vira, frente, luz = '#4fe39a' }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${vira ? -e : e} ${e})`} strokeLinejoin="round">
  <path d="M-6 0l-3 2h6zM6 0l3 2H3z" fill="#1b1a22" /><path d="M-9 0C-13-8-12.500-22-7.500-28h15C12.500-22 13-8 9 0z" fill={frente ? '#f3f7ee' : '#33506e'} stroke="#060b16" strokeWidth="1.300" /><path d="M-8-26c-6 5-8 13-6.500 20 3-3 5-7 5.500-12zM8-26c6 5 8 13 6.500 20-3-3-5-7-5.500-12z" fill="#0c1526" stroke="#060b16" strokeWidth=".9" />
  {frente ? <><path d="M-8-27c0-13 16-13 16 0-1 5-15 5-16 0z" fill="#0c1526" stroke="#060b16" strokeWidth="1.300" /><path d="M-7.500-25c3 3.500 12 3.500 15 0-.5 4-3 6.500-7.500 6.500S-7-21-7.500-25z" fill="#ffc648" /><path d="M-1.700-29.500h3.400L0-25.500z" fill="#ff7d2e" /><path d="M-3.500-31h.1M3.500-31h.1" {...fio('#fff', 1.900)} /></>
    : <><path d="M-7.500-27c0-7 3-10 7-11L3-46l2.500 9c2 2 2.500 6 2 10z" fill="#0c1526" stroke="#060b16" strokeWidth="1.300" /><path d="M5-41l1 4" {...fio('#ff7d2e', 1.300)} /><path d="M4-33c3 2 3 5 1.500 8-2 1-4 1-5.500 0 3-1 4.500-4 4-8z" fill="#ffc648" /><path d="M-10.500-9c0-7 1-13 4-17M-7-29c.5-5 3-7 6-8" {...fio(luz, 1.200)} /></>}
</g>

// ---- abdução
const CORPO = 'M-17-9c1-4 5-5 9-5H11c7 0 9 4 9 10v6c0 5-3 7-7 7h-24c-5 0-7-4-7-9z'
const Vaca = ({ id }) => <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M19-9c7-1 7 5 5 11" {...fio('#1b1420', 1.400)} /><path d="M24 1l-2 5 4-1z" fill="#1b1420" />
  <path d="M-10 6l-3 14h5l3-13zM-2 7l1 13h5L3 7zM9 7l4 12 4.500-1.500L14 5zM15 5l7 11 4-3-7-11z" fill="#efe9dc" stroke="#1b1420" strokeWidth="1.200" /><path d="M-13 17.500l-.6 2.700h5l.7-2.700zM-1.200 17.500l.2 2.700h5l-.2-2.700zM12.400 17l.8 2.300 4.400-1.500-.8-2.200zM20.600 14l1.500 2.200 3.800-3-1.400-2z" fill="#1b1420" />
  <path d="M2 8c0 6 9 6 9 0z" fill="#ff9db0" stroke="#1b1420" strokeWidth="1.100" /><clipPath id={id}><path d={CORPO} /></clipPath><path d={CORPO} fill="#fffaf0" stroke="#1b1420" strokeWidth="2.400" /><g clipPath={`url(#${id})`}><path d="M-9-16c10 0 12 9 6 12-6 4-13-3-6-12zM8-4c6-4 13 0 14 6-3 8-16 6-14-6zM-20 4c6-2 10 3 7 8h-9z" fill="#1b1420" /><path d="M-18 5c10 5 28 5 38 0v8h-38z" fill="#9aa27c" opacity=".45" /></g>
  <path d="M-14-13c5-3 8 0 9 3-3 2-6 1-9-1z" fill="#1b1420" /><path d="M-26-15c0-4-2-5-4-6M-17-16c1-4 3-5 5-5" {...fio('#e9d39a', 2)} />
  <path d="M-28-15c3-4 12-4 15 0 1 5 0 10-3 14h-9c-4-4-5-9-3-14z" fill="#fffaf0" stroke="#1b1420" strokeWidth="1.200" /><path d="M-21-17.500c4-.5 7 1 8 3 .5 3 0 6-1.500 8-4-1-7-5-6.500-11z" fill="#1b1420" /><path d="M-29-4c0-4 14-4 14 0 1 6-15 6-14 0z" fill="#ff9db0" stroke="#1b1420" strokeWidth="1.100" /><path d="M-25-3.500h.1M-19-3.500h.1" {...fio('#1b1420', 1.600)} />
  <circle cx="-25" cy="-11" r="2.500" fill="#fff" stroke="#1b1420" strokeWidth=".7" /><circle cx="-17.500" cy="-11" r="2.500" fill="#fff" stroke="#1b1420" strokeWidth=".7" /><path d="M-25-11h.1M-17.500-11h.1" {...fio('#1b1420', 1.700)} />
</g>

// ---- madrugada: o prédio da frente, uma vida em cada janela
const NOITE = '#141022'
const gente = (x, y, e = 1) => <g transform={`translate(${x} ${y}) scale(${e})`} fill={NOITE}><circle cy="-4" r="2.500" /><path d="M-4.500 4C-4.500-2 4.500-2 4.500 4z" /></g>
const JANELAS = {
  gato: ['#ffc95c', <path key="g" d="M-3 6.500c-1-5 0-7 2-8-1-2-1-4-.5-5.500L0-5.500h1.500L3-7c.5 2 .3 4-.5 5.500 2 2 2.500 5 1.500 8zM4 5c3 0 3 3 2 6" fill={NOITE} stroke={NOITE} strokeWidth="1" />],
  tv: ['#4a8df0', <g key="t"><path d="M-4-5.500h8v5h-8z" fill="#d9ecff" {...mexe('acende', 1.300, { '--min': '.45' })} /><path d="M-7 2h14v6H-7z" fill={NOITE} />{gente(-2.500, 5, 0.7)}{gente(3, 5.500, 0.6)}</g>],
  celular: ['#26365e', <g key="c">{gente(0, 4, 1)}<path d="M1.500-1l2 .8-1.200 3-2-.8z" fill="#bfe6ff" /><path d="M1.500 0L-1.500-2" {...fio('#bfe6ff', 1)} /></g>],
  planta: ['#ffd98a', <g key="p" fill="#1f5a38"><path d="M-2 7h5l-1-4h-3z" fill="#a8482a" /><path d="M.5 3C-6 2-7-3-6-6-2-5 0-2 .5 3zM.5 3C7 1 7-4 6-7 2-5 1-1 .5 3zM.5 2C-1-3 0-6 1-7.500 3-4 2-1 .5 2z" /></g>],
  halter: ['#ff9e57', <g key="h">{gente(0, 4)}<path d="M-6-5.500H6M-3.500 1L-4.500-5M3.500 1L4.500-5" {...fio(NOITE, 1.300)} /><path d="M-6.500-7.500v4M6.500-7.500v4" {...fio(NOITE, 2)} /></g>],
  festa: ['#c02a78', <g key="f">{gente(-3.500, 5, 0.85)}{gente(3, 4, 0.95)}<path d="M-7-6C-3-3 3-3 7-6" {...fio(NOITE, 0.6)} />{[['#ffe14d', -5, -4.600], ['#54e6c0', -1.500, -3.600], ['#ff8a3c', 2, -3.700], ['#7fd0ff', 5.200, -4.700]].map(([c, x, y], k) => <circle key={c} cx={x} cy={y} r="1.200" fill={c} {...mexe('acende', 0.9 + k * 0.2)} />)}</g>],
  fantasma: ['#2c4a52', <g key="g"><path d="M-4 7.500V-1c0-6 8-6 8 0v8.500l-2-1.800-2 1.800-2-1.800z" fill="#e8f6f2" /><path d="M-1.500-1h.1M1.600-1h.1" {...fio(NOITE, 1.400)} /></g>],
  geladeira: ['#1c2740', <g key="g"><path d="M1-6h6V7.500H1z" fill="#eafcff" /><path d="M1 0h6M2-3h4M2 3h3" stroke="#7fb6c9" strokeWidth=".7" />{gente(-2, 4)}</g>],
  leitura: ['#ffd06b', <g key="l">{gente(0, 3.500)}<path d="M-5 5l5 1.500L5 5V1L0 2.500-5 1z" fill="#fff4d6" stroke={NOITE} strokeWidth=".6" /></g>],
  aquario: ['#0f5f7a', <g key="a"><path d="M-7 6h14v2H-7z" fill={NOITE} /><path d="M-3 1c2-3 5-3 7 0-2 3-5 3-7 0zl-3-2v4z" fill="#ff9a2e" {...mexe('vai', 3, { '--x': '2px' })} /><path d="M-5 6V2M5 6V0" {...fio('#3fd08a', 1.200)} /></g>],
  binoculo: ['#f2b04a', <g key="b">{gente(0, 4)}<path d="M-3-2h2.600v2.200H-3zM.4-2H3V.2H.4z" fill="#05040a" /><path d="M-1.700-1h.1M1.700-1h.1" {...fio('#fff', 0.9)} /></g>],
  cortina: ['#ffbf5a', <path key="c" d="M-7-7.500h5c0 6-2 10-5 12zM7-7.500H2c0 6 2 10 5 12z" fill="#b0452f" />],
  persiana: ['#ffce78', <path key="p" d="M-7-6H7M-7-4H7M-7-2H7M-7 0H7M-7 2H7" stroke="#a3651f" strokeWidth="1" />],
  varal: ['#101626', <g key="v"><path d="M-9 1H9" stroke="#8d93ad" strokeWidth=".5" /><path d="M-7 1h4v6h-4z" fill="#e8e2d4" /><path d="M-2 1h5l-.6 2.500.6 4h-2L.5 4 0 7.500h-2z" fill="#3f73c9" /><path d="M4 1h4v4H4z" fill="#d8443a" /></g>],
  escuro: ['#0f1322', <path key="e" d="M-7 3L2-7.500h3L-7 6.500z" fill="#1d2440" />],
}
const PREDIO = ['persiana tv escuro festa gato celular planta escuro', 'fantasma escuro gato celular escuro halter tv cortina', 'planta varal cortina escuro escuro escuro leitura aquario', 'tv leitura escuro escuro escuro binoculo escuro varal', 'escuro festa persiana escuro escuro planta geladeira tv'].map((l) => l.split(' '))

export const lugares = {
  poente: () => <>
    <rect width="160" height="100" fill="#f3d8a2" /><path d={areia} {...fio('#dcb675', 0.9)} />
    <path d={mar(9) + 'H-10V-10z'} fill="#dcb47a" />
    <g {...mexe('vai', 4.500, { '--x': '4px', '--y': '3px' })}><path d={mar(3) + 'H-10V-10z'} fill="#fffdf4" /><path d={mar(-2) + 'H-10V-10z'} fill="#a6ecdf" /><path d={renda} {...fio('#fffdf4', 1.500)} /></g>
    <g {...mexe('vai', 5.500, { '--x': '3px', '--y': '2px' })}><path d={mar(-16) + 'H-10V-10z'} fill="#4fd3cc" /><path d={mar(-17)} {...fio('#e8fff8', 1.200)} strokeDasharray="14 5 4 9 22 7" /></g><path d={mar(-38) + 'H-10V-10z'} fill="#14b0bd" /><path d={mar(-39)} {...fio('#8cebe2', 1)} strokeDasharray="9 12 20 8" /><path d={mar(-66) + 'H-10V-10z'} fill="#0b8ea6" />
    <g {...mexe('vai', 9, { '--x': '10px', '--y': '8px' })}><path d="M24 14c8-5 14-3 18 3 3 5 2 10-2 15 0-5-2-8-5-9-4 0-8 2-11 5 1-5 1-9 0-14zM40 30l9 9" transform="rotate(-8 34 22)" fill="#077085" stroke="#077085" strokeWidth="1.500" strokeLinejoin="round" /></g>
    <g transform="translate(52 12) rotate(24)"><ellipse cx="2" cy="2" rx="3.600" ry="13" fill="#077085" opacity=".5" /><ellipse rx="3.500" ry="13" fill="#ffcf3a" /><path d="M0-12V12" stroke="#e2452e" strokeWidth="1.500" /><circle cy="1" r="2.600" fill="#5a3216" /><path d="M-5 5l10-8" {...fio('#8a5a2e', 1)} /></g>
    <g transform="translate(18 62)"><circle cx="1.500" cy="2" r="7" fill="#077085" opacity=".45" /><circle r="5.400" fill="none" stroke="#ff5a7a" strokeWidth="4" /><circle r="5.400" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="4.240" /><circle r="3" fill="#c98a5a" /><path d="M-2 3l-3 7M2 3l1 8" {...fio('#c98a5a', 1.900)} /></g>
    <Pegadas d="M150-4C140 20 146 34 128 48S116 78 126 104" />
    <g transform="translate(139 50) rotate(-24)"><path d="M-5-10h11v22H-5z" transform="translate(1.500 2)" fill="#6b4310" opacity=".28" /><path d="M-5-10H6v22H-5z" fill="#ef4d3c" /><path d="M-5-6H6M-5-1H6M-5 4H6M-5 9H6" stroke="#fff3da" strokeWidth="1.800" /></g>
    <g transform="translate(104 90) rotate(38)"><path d="M-5-10H6v22H-5z" transform="translate(2 1)" fill="#6b4310" opacity=".28" /><path d="M-5-10H6v22H-5z" fill="#2a6fd6" /><path d="M-2-10v22M3-10v22" stroke="#ffd84f" strokeWidth="1.600" /></g>
    <g transform="translate(150 70)"><path d="M-6-4H7V7H-6z" fill="#6b4310" opacity=".28" transform="translate(1.500 1.500)" /><path d="M-6-4H6V6H-6z" fill="#fdfdfb" /><path d="M-4.500-2.500h9v7h-9z" fill="#bfe9f2" /><path d="M-2.500-.5h.1M1.500 0h.1M-1 2.700h.1M3 3h.1" {...fio('#e2452e', 2.500)} /></g>
    <Guarda x={119} y={24} r={14.500} c="#e8412f" g={8} /><Guarda x={151} y={26} r={11} c="#1f8a5a" d="#ffe07a" g={20} /><Guarda x={123} y={74} r={13} c="#ffb91c" g={-10} /><Guarda x={76} y={98} r={12} c="#1d6fd0" g={14} /><Guarda x={150} y={96} r={11} c="#ef5d8f" g={0} /><Guarda x={142} y={-2} r={10} c="#ff8a1c" g={5} />
    <g transform="translate(101 53)"><circle cx="1.500" cy="2" r="3" fill="#6b4310" opacity=".3" /><circle r="3" fill="#fff" /><path d="M0-1.500l1.400 1-.5 1.700H-.9l-.5-1.700z" fill="#222" /></g>
  </>,

  aurora: () => <>
    <rect width="160" height="100" fill="#060d1c" />{vezes(34, (k) => <circle key={k} cx={n1(sorte(k, 1) * 160)} cy={n1(sorte(k, 2) * 60)} r={n1(0.3 + sorte(k, 3) * 0.6)} fill="#fff" />)}
    <g {...mexe('vai', 11, { '--x': '-9px' })}>{CORTINA2.map((d, k) => <path key={k} d={d} fill={['#2a1b57', '#5b2a86', '#a83f9a', '#ff9fd0'][k]} opacity=".9" />)}</g>
    <g {...mexe('vai', 8, { '--x': '7px' })}>{CORTINA1.map((d, k) => <path key={k} d={d} fill={['#0b3b44', '#0f7a58', '#28c97a', '#d8ffc2'][k]} opacity={k ? 1 : 0.8} />)}</g>
    <path d="M0 66l14-9 9 5 16-12 13 11 10-5 14 9 20-13 12 10 14-8 16 11 10-6 12 6v40H0z" fill="#0f2c40" /><path d="M39 50l-9 7 6-1 3 3 4-3 5 2zM96 52l-9 6 6-1 4 3 4-4 4 2z" fill="#7fe0b8" /><path d="M0 68c30-5 60 3 90-1s50-3 70 0v35H0z" fill="#8fd6c4" /><path d="M0 80c30-6 60 4 100-1s40-2 60 1v22H0z" fill="#58a8a6" />
    {vezes(15, (k) => <Pinguim key={k} x={4 + k * 11 + sorte(k, 1) * 4} y={76 + sorte(k, 2) * 5} e={0.36 + sorte(k, 3) * 0.07} g={sorte(k, 4) * 8 - 4} luz="#57d6a0" />)}
    <Pinguim x={13} y={89} e={0.95} g={-3} /><Pinguim x={53} y={86} e={0.72} g={4} vira /><Pinguim x={33} y={93} e={1.050} g={3} /><Pinguim x={107} y={86} e={0.72} g={-4} /><Pinguim x={125} y={93} e={1.050} g={-3} frente /><Pinguim x={147} y={90} e={0.95} g={4} vira /><Pinguim x={-3} y={95} e={1} /><Pinguim x={163} y={97} e={0.95} g={-6} vira />
  </>,

  abducao: (i) => <>
    <rect width="160" height="100" fill="#0a1030" />{vezes(40, (k) => <circle key={k} cx={n1(sorte(k, 1) * 160)} cy={n1(sorte(k, 2) * 80)} r={n1(0.3 + sorte(k, 3) * 0.7)} fill="#dfe6ff" />)}
    <path d="M0 78c30-9 60-6 80-6s50-3 80 6v24H0z" fill="#12301f" /><path d="M46 18L2 100h156L114 18z" fill="#8fbf3c" /><path d="M54 18L22 100h116L106 18z" fill="#c4e552" /><path d="M63 18L46 100h68L97 18z" fill="#f0fb9a" />
    <path d="M0 87c30-7 60-5 80-5s50-2 80 5v15H0z" fill="#1c4a2a" /><ellipse cx="80" cy="96" rx="74" ry="13" fill="#5f9a34" /><g fill="none" stroke="#c4e552" strokeWidth="2.200"><ellipse cx="80" cy="96" rx="64" ry="10.500" /><ellipse cx="80" cy="96" rx="46" ry="7" /><ellipse cx="22" cy="93" rx="9" ry="2.400" /><ellipse cx="138" cy="93" rx="9" ry="2.400" /></g>
    {vezes(4, (k) => <ellipse key={k} cx="80" cy="84" rx="44" ry="7" fill="none" stroke="#fbffd0" strokeWidth="1.600" opacity={0.75 - k * 0.12} {...mexe('sobe', 5, { '--y': '-62px', '--d': `${-k * 1.250}s` })} />)}
    <g {...mexe('vai', 3.400, { '--y': '-5px' })}><g transform="translate(35 55) rotate(-20) scale(.82)"><Vaca id={i + 'a'} /></g></g><g {...mexe('vai', 4.300, { '--y': '5px' })}><g transform="translate(127 47) rotate(162) scale(.78)"><Vaca id={i + 'b'} /></g></g>
    <g {...mexe('vai', 2.900, { '--y': '-4px' })}><g transform="translate(113 78) rotate(24)" stroke="#1b1420" strokeWidth="1" strokeLinejoin="round"><path d="M-5-6h10l-1.500 12h-7z" fill="#c8d2dc" /><path d="M-5-6c0-7 10-7 10 0" fill="none" /><path d="M-4.600-4h9.200l-.2 2h-8.800z" fill="#fff" /></g></g>
    <g {...mexe('vai', 2.600, { '--y': '1.5px' })}><path d="M22 4C30-14 130-14 138 4z" fill="#53607d" /><ellipse cx="80" cy="8" rx="66" ry="14" fill="#8d9ab5" stroke="#1b1420" strokeWidth="1.600" /><ellipse cx="80" cy="10" rx="53" ry="10.500" fill="#46526e" stroke="#1b1420" strokeWidth="1.200" /><ellipse cx="80" cy="12" rx="36" ry="7.500" fill="#fbffd0" stroke="#1b1420" strokeWidth="1.200" /><ellipse cx="80" cy="12.500" rx="24" ry="4.600" fill="#c4e552" />
      {['#ff4d5e', '#ffd84f', '#5ee0ff'].map((c, f) => <g key={c} fill={c} stroke="#1b1420" strokeWidth=".7" {...mexe('acende', 1.200, { '--d': `${-f * 0.4}s`, '--min': '.3' })}>{vezes(5, (j) => j * 3 + f).filter((k) => k < 14).map((k) => { const a = 0.12 + (k * (Math.PI - 0.24)) / 13; return <circle key={k} cx={n1(80 + Math.cos(a) * 59.500)} cy={n1(8.500 + Math.sin(a) * 12.300)} r="1.900" /> })}</g>)}</g>
  </>,

  cidade: () => <>
    <rect width="160" height="100" fill="#3a2a44" /><path d={vezes(26, (k) => `M0 ${k * 4}h160`).join('')} stroke="#30223a" strokeWidth=".8" /><path d={vezes(5, (k) => `M0 ${20.500 + k * 22}h160`).join('')} stroke="#54405e" strokeWidth="1.800" />
    {PREDIO.map((l, y) => l.map((nome, x) => { const [cor, dentro] = JANELAS[nome]; const k = y * 8 + x; return <g key={k} transform={`translate(${10 + x * 20} ${9.500 + y * 22})`}><path d="M-8.500-9h17V9h-17z" fill="#1d1426" /><path d="M-7-7.500H7v15H-7z" fill={cor} />{nome === 'escuro' && k % 3 === 0 && <path d="M-7-7.500H7v15H-7z" fill="#ffc95c" {...mexe('acende', 5 + (k % 5), { '--min': '0', '--d': `${-k}s` })} opacity="0" />}{dentro}<path d="M0-7.500v15M-7-7.500H7v15H-7z" fill="none" stroke="#1d1426" strokeWidth={['tv', 'fantasma', 'festa', 'varal', 'escuro'].includes(nome) ? 0 : 0.7} /><path d="M-9.500 9h19" stroke="#7a6284" strokeWidth="2" /></g> }))}
    {[[20, 25], [140, 47], [100, 3], [40, 69]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-3.200-2.500h6.400v5.500h-6.400z" fill="#c9c3cf" /><circle r="1.900" fill="#7e7788" /><path d="M-2 3v9" stroke="#7a6284" strokeWidth=".7" /></g>)}<path d="M60-2v104M120-2v104" stroke="#271b30" strokeWidth="1.800" />
  </>,
}
