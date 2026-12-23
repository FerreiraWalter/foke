// Lámen visto de cima: o boneco fica dentro da tigela e os ingredientes em volta da cabeça.
import { n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }
const CX = 80, CY = 50, TINTA = '#3a1206'
const em = (r, g) => { const a = (g * Math.PI) / 180; return [n1(CX + Math.cos(a) * r), n1(CY + Math.sin(a) * r)] }

// macarrão: feixes de fios paralelos que fazem a mesma curva
const feixe = (n, d, dx, dy) => vezes(n, (k) => <g key={k} transform={`translate(${n1(k * dx)} ${n1(k * dy)})`}><path d={d} {...fio('#b8691c', 3.400)} /><path d={d} {...fio('#ffe39a', 2.300)} /><path d={d} {...fio('#fff6cf', 0.7)} /></g>)

// kamaboko: borda ondulada e o redemoinho rosa
const ONDA = 'M' + vezes(48, (k) => { const a = (k / 48) * Math.PI * 2, r = 9.300 + Math.cos(a * 12) * 0.75; return `${n1(Math.cos(a) * r)} ${n1(Math.sin(a) * r)}` }).join('L') + 'z'
const ESPIRAL = 'M' + vezes(44, (k) => { const a = k * 0.27, r = 0.4 + k * 0.145; return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}` }).join('L')
const Naruto = ({ x, y, e = 1, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><path d={ONDA} transform="translate(.8 1.500)" fill={TINTA} opacity=".4" /><path d={ONDA} fill="#fffaf2" stroke="#8c4a3a" strokeWidth=".9" /><path d={ESPIRAL} {...fio('#ff4f8f', 2)} /></g>
const Ovo = ({ x, y, g = 0, e = 1 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><ellipse cx=".8" cy="1.600" rx="8.600" ry="11" fill={TINTA} opacity=".4" /><ellipse rx="8.600" ry="11" fill="#fffaf0" stroke="#9c5a2a" strokeWidth=".9" /><path d="M7.500-4c1.500 6-1 13-7 14.300C6 7.500 7.500 2 7.500-4z" fill="#e8d6bd" /><circle cy="1.200" r="5.600" fill="#ff8f12" stroke="#d96a05" strokeWidth=".8" /><circle cx="-.6" cy=".6" r="3.900" fill="#ffb52b" /><path d="M-3-1c.6-1.500 1.700-2.300 3.200-2.400" {...fio('#fff3b8', 1.300)} /></g>
const Porco = ({ x, y, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g})`}><path d="M-11 1C-12-7-5-11.500 2-11 9-10.500 12.500-5 12 1.500 11.500 8 6 12 0 11.500-6 11-10.500 7-11 1z" transform="translate(.8 1.600)" fill={TINTA} opacity=".4" /><path d="M-11 1C-12-7-5-11.500 2-11 9-10.500 12.500-5 12 1.500 11.500 8 6 12 0 11.500-6 11-10.500 7-11 1z" fill="#8f3f22" stroke={TINTA} strokeWidth=".9" /><path d="M-9 1C-9.500-5.500-4-9.500 2-9 7.500-8.500 10.300-4 10 1.500 9.500 6.500 5 10 0 9.500-5 9-8.500 6-9 1z" fill="#e39a72" /><path d="M-6.500 1c0-5 4-7.500 8-7 4.500.5 6.500 4 6 7.500-.5 3.500-3.500 6-7 5.500-3-.5-4.500-3-4-5.500.4-2 2-3 4-2.700" {...fio('#ffe9d2', 1.700)} /><path d="M-3-7.500c-2.500 1-4 3-4.500 5.500M8 3c-.7 2-2 3.500-4 4.300" {...fio('#b8603a', 1)} /></g>
const Alga = ({ x, y, g }) => <g transform={`translate(${x} ${y}) rotate(${g})`}><path d="M-9-14h18v28H-9z" transform="translate(1 1.600)" fill={TINTA} opacity=".45" /><path d="M-9-14h18v28H-9z" fill="#16382b" stroke="#07170f" strokeWidth=".9" strokeLinejoin="round" /><path d="M-6-11v21M-2-12v20M2-11v22M6-12v19" {...fio('#2c5c46', 1)} strokeDasharray="4 2 7 3" /></g>

export function lamen(i) {
  return <>
    <defs>
      <radialGradient id={i} gradientUnits="userSpaceOnUse" cx={CX} cy="46" r="40"><stop offset="0" stopColor="#ffbe52" /><stop offset=".6" stopColor="#ee8f2a" /><stop offset="1" stopColor="#b9540f" /></radialGradient>
      <linearGradient id={i + 'm'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6b3519" /><stop offset="1" stopColor="#3b1a0c" /></linearGradient>
      <linearGradient id={i + 'r'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2443a" /><stop offset=".5" stopColor="#d3231f" /><stop offset="1" stopColor="#94121a" /></linearGradient>
      <clipPath id={i + 'c'}><circle cx={CX} cy={CY} r="38" /></clipPath>
    </defs>
    {/* mesa */}
    <rect width="160" height="100" fill={`url(#${i}m)`} /><path d="M0 20h160M0 45h160M0 70h160M0 95h160M22 0v20M138 20v25M12 45v25M150 70v25M30 70v25" {...fio('#2a1007', 1)} opacity=".7" /><path d="M4 9c10-2 12 2 22 0M126 31c8-2 18 2 28 0M2 58c8 2 14-2 22 0M134 84c8 2 14-2 22 0M4 83c8-2 14 1 20 0" {...fio('#8c4c26', 0.9)} opacity=".6" />
    {/* shoyu e pauzinhos */}
    <g transform="translate(14 50)"><circle cx="1.500" cy="2.500" r="13" fill="#1a0903" opacity=".5" /><circle r="12.500" fill="#f5ead6" stroke={TINTA} strokeWidth="1.200" /><circle r="9.300" fill="#2b0e06" /><path d="M-6.500-2.500c1-2.600 3-4.300 5.500-4.800" {...fio('#a8623a', 1.500)} />{vezes(4, (k) => <path key={k} transform={`rotate(${k * 90 + 45})`} d="M-1.500-10.900h3" {...fio('#2d62b8', 1.300)} />)}</g>
    <g strokeLinejoin="round"><path d="M139 104L145-4M148 104l5-108" {...fio('#1a0903', 5)} opacity=".5" transform="translate(1.500 2)" /><path d="M136.500 104L143.500-4h3.500L141.500 104zM145.500 104L151.500-4h3.500L150.500 104z" fill="#d3231f" stroke={TINTA} strokeWidth="1" /><path d="M142 20l5 .2M141.500 25l5 .2M150 20l4.500.2M149.700 25l4.500.2" {...fio('#ffd45a', 2)} /><path d="M139 96l5-80M147.700 96l4.300-80" {...fio('#ff8a7a', 0.9)} /></g>

    {/* tigela */}
    <circle cx={CX + 2} cy={CY + 3} r="49" fill="#1a0903" opacity=".55" /><circle cx={CX} cy={CY} r="48.500" fill={`url(#${i}r)`} stroke={TINTA} strokeWidth="1.500" />
    {vezes(22, (k) => <path key={k} transform={`rotate(${n1((k * 360) / 22)} ${CX} ${CY}) translate(${CX} ${CY - 44})`} d="M-5 2.200v-4.400H3.800v3.300H-1.600V-.2h2.500" {...fio('#fff0d2', 1.200)} />)}
    <circle cx={CX} cy={CY} r="39.500" fill="#fff0d2" stroke={TINTA} strokeWidth="1.100" /><circle cx={CX} cy={CY} r="38" fill={`url(#${i})`} />
    <g clipPath={`url(#${i}c)`}>
      <path d="M42 50a38 38 0 0 1 76 0c-3-21-19-33-38-33S45 29 42 50z" fill="#7a2f08" opacity=".45" />
      {feixe(6, 'M44 84c14-14 24 4 38-8s22-6 36-14', 0.6, -3.600)}{feixe(5, 'M62 60c-4-16 6-26 20-26s22 8 18 22', 0.9, 3.100)}
      {vezes(18, (k) => { const [x, y] = em(12 + sorte(k, 1) * 25, sorte(k, 2) * 360); return <circle key={k} cx={x} cy={y} r={n1(0.7 + sorte(k, 3) * 1.500)} fill="#ffd77a" opacity=".55" stroke="#c96a14" strokeWidth=".4" /> })}
    </g>
    {/* bambu */}
    {[0, 4.400, 8.800].map((d) => <path key={d} transform={`translate(${107 + d * 0.5} ${66 + d}) rotate(-24)`} d="M-9-1.700H9v3.600H-9z" fill="#e8b45c" stroke="#7a3f10" strokeWidth=".9" strokeLinejoin="round" />)}
    <Alga x={104} y={22} g={28} /><Alga x={94} y={17} g={12} />
    <Porco x={51} y={67} g={-10} /><Ovo x={48} y={43} g={14} /><Naruto x={60} y={24} g={20} /><Naruto x={112} y={47} e={1.050} g={-40} /><Ovo x={100} y={78} g={70} e={0.9} />
    {/* cebolinha */}
    {[[73, 17], [70, 34], [79, 25], [88, 34], [37.500, 56], [63, 80], [74, 84], [100, 40], [58, 36], [99, 58], [84, 78], [62, 54]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="2.500" ry={1.900 + (k % 2) * 0.5} transform={`rotate(${k * 40} ${x} ${y})`} fill="#e2ffb0" stroke={k % 3 ? '#3fae3a' : '#1f8a34'} strokeWidth="1.500" />)}
    {/* brilho da louça */}
    <path d="M36 34C41 21 51 11 64 6" {...fio('#fff', 1.800)} opacity=".55" /><path d="M125 65c-4 11-12 20-23 25" {...fio('#ffb3a6', 1.300)} opacity=".45" />
  </>
}
