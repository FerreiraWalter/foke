// Fundos gráficos: cada um imita um jeito de imprimir ou de mostrar imagem
// (gravura, visor de celular, câmera térmica, cédula, azulejo).
import { camadas, fio, mexe, n1, sorte, vezes } from './traco.js'

const CX = 80, CY = 46
const polar = (x, y, r, a) => `${n1(x + Math.cos(a) * r)} ${n1(y + Math.sin(a) * r)}`
const fatia = (x, y, r0, r1, a, b) => `M${polar(x, y, r0, a)}L${polar(x, y, r1, a)}A${r1} ${r1} 0 0 1 ${polar(x, y, r1, b)}L${polar(x, y, r0, b)}A${r0} ${r0} 0 0 0 ${polar(x, y, r0, a)}z`

// ---- tela azul: a janela travada que deixa rastro
const N = 40
const rastro = vezes(N, (k) => { const a = 2.500 + (k / N) * 6.283; return [n1(CX + Math.cos(a) * (57 + Math.sin(a * 2) * 5) - 17), n1(48 + Math.sin(a) * 35 - 12)] })
const Janela = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}><path d="M0 0h34v24H0z" fill="#c4c4c4" stroke="#111" strokeWidth=".7" /><path d="M.8 23V.8h32.400" fill="none" stroke="#fff" strokeWidth=".9" /><path d="M1.700 1.700h30.600v5.200H1.700z" fill="#000d86" /><path d="M27.500 2.600h3.800v3.400h-3.800z" fill="#c4c4c4" /><path d="M28.500 3.400l1.800 1.800M30.300 3.400l-1.800 1.800" stroke="#111" strokeWidth=".6" />{children}</g>

// ---- orgulho: leques abertos, cada um uma bandeira
const TINTA = '#120d18'
const Leque = ({ x, y, r, cores, por = 2, meio = -90, abre = 170, t = 7, d = 0 }) => {
  const n = cores.length * por, passo = (abre / n) * (Math.PI / 180), ini = ((meio - abre / 2) * Math.PI) / 180
  return vezes(n, (k) => {
    const a = ini + k * passo, b = a + passo, m = a + passo / 2
    return <g key={k} {...mexe('abre', t, { '--o': `${x}px ${y}px`, '--a': `${n1(((n - 1) / 2 - k) * (abre / n))}deg`, '--d': `${d}s` })}>
      <path d={`M${x} ${y}L${polar(x, y, r * 0.5, m)}`} {...fio('#f0c050', r * 0.034)} /><path d={`M${polar(x, y, r * 0.36, a)}L${polar(x, y, r, a)}L${polar(x, y, r * 0.965, m)}L${polar(x, y, r, b)}L${polar(x, y, r * 0.36, b)}z`} fill={cores[Math.floor(k / por)]} stroke={TINTA} strokeWidth={r * 0.014} strokeLinejoin="round" />
      <path d={`M${polar(x, y, r * 0.36, m)}L${polar(x, y, r * 0.965, m)}L${polar(x, y, r, b)}L${polar(x, y, r * 0.36, b)}z`} fill="#000" opacity=".2" /></g>
  }).concat(<circle key="p" cx={x} cy={y} r={r * 0.045} fill="#f0c050" stroke={TINTA} strokeWidth=".8" />)
}

// ---- girassol
const petalas = (n, r, l, w, o) => vezes(n, (k) => { const a = o + (k * 360) / n; return <g key={k} transform={`translate(${CX} ${CY}) rotate(${n1(a)}) translate(0 ${-r})`}><path d={`M0 8C${-w} 2 ${-w} ${-l * 0.6} ${n1((sorte(k, n) - 0.5) * 5)} ${n1(-l * (0.88 + sorte(k, 2) * 0.24))} ${w} ${-l * 0.6} ${w} 2 0 8z`} /><path d={`M0 4V${n1(-l * 0.62)}M${-w * 0.32} 2L${-w * 0.36} ${n1(-l * 0.36)}M${w * 0.32} 2L${w * 0.36} ${n1(-l * 0.42)}`} fill="none" strokeWidth="1" /></g> })
const sementes = [0, 1].map((p) => vezes(210, (k) => { const r = Math.sqrt(k + 0.5) * 2.080, a = k * 2.39996; return (k % 2) === p && r > 9 ? `M${polar(CX, CY, r, a)}L${polar(CX, CY, r + 1.100, a + 0.05)}` : '' }).join(''))
const pinceladas = vezes(11, (k) => ({ r: 50 + k * 6, c: ['#2a63cf', '#123a96', '#5f9af0', '#0f2f80'][k % 4], d: `${4 + (k % 3) * 2} ${3 + (k % 2) * 2}` }))

// ---- globo de espelhos: ladrilhos na esfera
const globo = ['', '', '', '', '', '']
{
  const R = 45, L = 15
  vezes(L, (l) => {
    const t0 = (l / L) * Math.PI, t1 = ((l + 0.93) / L) * Math.PI, n = Math.max(4, Math.round(30 * Math.sin((t0 + t1) / 2)))
    const pt = (t, f) => `${n1(CX + R * Math.sin(t) * Math.sin(f))} ${n1(42 - R * Math.cos(t))}`
    vezes(n, (k) => { const f0 = ((k + (l % 2) * 0.5) / n) * Math.PI - Math.PI / 2, f1 = Math.min(Math.PI / 2, f0 + (Math.PI / n) * 0.92); const luz = Math.cos((f0 + f1) / 2 + 0.6) * Math.sin((t0 + t1) / 2 + 0.35); const s = sorte(k + l * 31, 3); const c = s > 0.93 ? 5 : s < 0.12 ? 0 : Math.max(0, Math.min(4, Math.floor(luz * 3.200 + s * 2))); globo[c] += `M${pt(t0, f0)}L${pt(t0, f1)}L${pt(t1, f1)}L${pt(t1, f0)}z` })
  })
}
const pontosDeLuz = vezes(90, (k) => { const anel = Math.floor(k / 18), a = ((k % 18) / 18) * 6.283 + anel * 0.17, r = 54 + anel * 13; return { x: n1(CX + Math.cos(a) * r), y: n1(42 + Math.sin(a) * r), g: n1((a * 180) / Math.PI), e: 1 + anel * 0.28, c: k % 4 } })
const Mao = ({ x, y, e = 1, g = 0, c }) => <path transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`} d="M-4 40L-3.500 6C-7 4-9-1-8-3s2.500 0 4 2L-5-9c-.4-3 2-3 2.600-.5L-1.500-3-1-11c.2-3 3-3 3 0l.2 8L4-9.500c.7-2.500 3-2 2.500.6L5-1l3-3c1.500-1.500 3 .4 2 2-2 3-3 6-5.500 8L4 40z" fill={c} />

// ---- fliperama: mesa de pinball vista de cima
const Batente = ({ x, y, r, c, n, d }) => <g transform={`translate(${x} ${y})`}><circle r={r} cx="1.500" cy="3" fill="#05071c" opacity=".6" /><circle r={r} fill="#f7ead0" stroke="#05071c" strokeWidth="1.200" /><circle r={r * 0.86} fill="none" stroke={c} strokeWidth={r * 0.16} strokeDasharray={`${n1(r * 0.34)} ${n1(r * 0.336)}`} /><circle r={r * 0.68} fill={c} stroke="#05071c" strokeWidth=".9" /><circle r={r * 0.68} fill="#ffe14d" {...mexe('acende', 1.100, { '--min': '0', '--d': `${d}s` })} opacity="0" /><path d={`M${vezes(10, (k) => polar(0, 0, k % 2 ? r * 0.27 : r * 0.58, (k * Math.PI) / 5 - Math.PI / 2)).join('L')}z`} fill="#f7ead0" stroke="#05071c" strokeWidth=".7" strokeLinejoin="round" /><text y={r * 0.17} textAnchor="middle" fontSize={r * 0.4} fontWeight="900" fill="#05071c">{n}</text><path d={`M${polar(0, 0, r * 0.93, 3.500)}A${r * 0.93} ${r * 0.93} 0 0 1 ${polar(0, 0, r * 0.93, 4.600)}`} {...fio('#fff', 1)} /></g>
const setas = vezes(13, (k) => ({ g: -120 + k * 20, k }))

// ---- azulejo: quartos de círculo que giram
const AZUL = '#1b4aa3', LOUCA = '#f3efe3'
const DESENHOS = [
  <path key="a" d="M-8-8H8A16 16 0 0 1-8 8z" />,
  <><path d="M-8-8H1A9 9 0 0 1-8 1z" /><path d="M8 8H-1A9 9 0 0 1 8-1z" /></>,
  <path key="c" d="M-8-8H8V8C2 8 0 4 0 0S-4-8-8-8z" />,
]

// ---- máquina de garra
const OLHINHOS = (x, y, e = 1) => <g transform={`translate(${x} ${y}) scale(${e})`}><circle cx="-3.800" r="1.700" fill={TINTA} /><circle cx="3.800" r="1.700" fill={TINTA} /><path d="M-4.300-.6h.1M3.300-.6h.1" {...fio('#fff', 0.9)} /></g>
const P = { stroke: TINTA, strokeWidth: 1.200, strokeLinejoin: 'round' }
const PELUCIAS = {
  urso: <g {...P}><path d="M-9 6C-13 16-9 24 0 24S13 16 9 6z" fill="#a8642f" /><ellipse cy="16" rx="5.500" ry="6" fill="#e3b27a" stroke="none" /><circle cx="-8.500" cy="-8" r="4.500" fill="#a8642f" /><circle cx="8.500" cy="-8" r="4.500" fill="#a8642f" /><circle cx="-8.500" cy="-8" r="2" fill="#e3b27a" stroke="none" /><circle cx="8.500" cy="-8" r="2" fill="#e3b27a" stroke="none" /><path d="M-12 0c0-15 24-15 24 0 0 13-24 13-24 0z" fill="#b87238" /><ellipse cy="3.500" rx="5" ry="3.800" fill="#e3b27a" stroke="none" />{OLHINHOS(0, -2)}<path d="M-1.500 2h3L0 3.800zM0 4v1.500" fill={TINTA} strokeWidth=".9" /><path d="M0-11v4" strokeWidth=".7" strokeDasharray="1.2 .9" /></g>,
  sapo: <g {...P}><path d="M-10 5C-15 14-12 23 0 23S15 14 10 5z" fill="#3fa34a" /><path d="M-5 9c0 14 10 14 10 0z" fill="#d6efa0" stroke="none" /><circle cx="-7" cy="-8" r="5.500" fill="#4fbf58" /><circle cx="7" cy="-8" r="5.500" fill="#4fbf58" /><path d="M-14 1C-14-12 14-12 14 1c0 11-28 11-28 0z" fill="#4fbf58" /><circle cx="-7" cy="-8.500" r="3.300" fill="#fff" strokeWidth=".8" /><circle cx="7" cy="-8.500" r="3.300" fill="#fff" strokeWidth=".8" /><path d="M-7-8h.1M7-8h.1" {...fio(TINTA, 2.600)} /><path d="M-9 1.500c5 4.500 13 4.500 18 0" fill="none" /><circle cx="-10" cy="-.5" r="1.700" fill="#ff8fa3" stroke="none" /><circle cx="10" cy="-.5" r="1.700" fill="#ff8fa3" stroke="none" /></g>,
  coelho: <g {...P}><path d="M-8 6C-12 15-9 23 0 23S12 15 8 6z" fill="#fff" /><path d="M-8-5C-13-18-10-26-7-26s5 9 4 18zM8-5c5-13 2-21-1-21S2-17 3-8z" fill="#fff" /><path d="M-7-8c-3-8-2-14-.5-14S-4-16-5-9zM7-8c3-8 2-14 .5-14S4-16 5-9z" fill="#ff9fc0" stroke="none" /><path d="M-11 0c0-13 22-13 22 0 0 12-22 12-22 0z" fill="#fff" /><path d="M-6.500-2.500l3 3M-3.500-2.500l-3 3" strokeWidth="1.300" /><circle cx="5" cy="-1" r="1.900" fill={TINTA} stroke="none" /><path d="M-1.500 2.500h3L0 4.200zM0 4.500v2M-2 7.300c1.300.8 2.700.8 4 0" fill="#ff5f8a" strokeWidth=".8" /></g>,
  tubarao: <g {...P}><path d="M0-14l5 8H-3z" fill="#4c86c6" /><path d="M-13 6l-7-5 1 12zM13 6l7-5-1 12z" fill="#4c86c6" /><path d="M-14 6C-14-14 14-14 14 6c0 22-28 22-28 0z" fill="#5a98dc" /><path d="M-11 6c3-5 19-5 22 0 0 17-22 17-22 0z" fill="#eef6ff" stroke="none" />{OLHINHOS(0, -2, 1.200)}<path d="M-8 7c5-3 11-3 16 0-2 7-14 7-16 0z" fill="#b8203c" /><path d="M-7 6.500l2 3 2-3.700 2 3.700 2-3.700 2 3.700 2-3.700 1.500 2.500" fill="#fff" strokeWidth=".6" /></g>,
  monstro: <g {...P}><path d="M-10-10l-4-9 8 5zM10-10l4-9-8 5z" fill="#ffd23a" /><path d="M-13 20C-17-2-13-14 0-14S17-2 13 20l-4.500-3-4.300 4L0 17l-4.300 4-4.200-4z" fill="#8a4fd0" /><circle cy="-2" r="6.500" fill="#fff" /><circle cx=".8" cy="-1.500" r="3" fill={TINTA} stroke="none" /><circle cx="2" cy="-2.800" r="1" fill="#fff" stroke="none" /><path d="M-6 9h12M-4 9v2.500h2.500V9M2 9v2.500h2.500V9" fill="#fff" strokeWidth=".9" /></g>,
  pato: <g {...P}><path d="M-10 6C-16 14-12 23 0 23S16 14 10 6z" fill="#ffd23a" /><path d="M0-12c-2-4 1-6 3-5M0-12c-4-3-4-6-2-7" fill="none" /><path d="M-11-1c0-15 22-15 22 0 0 12-22 12-22 0z" fill="#ffdf5a" />{OLHINHOS(0, -3)}<path d="M-6 2c3-3 9-3 12 0 1 4-13 4-12 0z" fill="#ff8a1c" /><path d="M-4 2.500h8" strokeWidth=".7" /></g>,
}
const PILHA = [['monstro', 12, 57, -14, 0.9], ['pato', 146, 58, 12, 0.9], ['coelho', 40, 63, 12, 0.85], ['tubarao', 122, 62, -10, 0.9], ['sapo', -2, 78, 20, 1], ['urso', 160, 80, -16, 1], ['tubarao', 20, 80, -8, 0.95], ['monstro', 140, 80, 8, 0.95], ['pato', 46, 85, 14, 0.95], ['coelho', 114, 88, -12, 0.95], ['urso', 30, 98, -6, 1], ['sapo', 130, 99, 8, 1], ['tubarao', 4, 102, 10, 1], ['pato', 154, 104, -8, 1], ['monstro', 58, 104, 8, 0.9], ['urso', 100, 106, -8, 0.9]]

// ---- cobrinha no visor verde
const VOLTA = 'M142.500 62.500H117.500V87.500H42.500V62.500H22.500V37.500H37.500V17.500H122.500V37.500H142.500z'
const malha = vezes(33, (k) => `M${k * 5}-1v102`).join('') + vezes(21, (k) => `M-1 ${k * 5}h162`).join('')
const pix = (x, y, l) => l.flatMap((r, j) => [...r].map((c, k) => (c === '#' ? `M${x + k * 5} ${y + j * 5}h5v5h-5z` : ''))).join('')

// ---- cédula do caramelo: curvas de máquina de gravar
const roseta = (R, amp, lobos, fases, passos = 220) => vezes(fases, (f) => 'M' + vezes(passos + 1, (k) => { const a = (k / passos) * 6.28319, r = R * (1 + amp * Math.cos(lobos * a + (f / fases) * 6.28319)); return polar(CX, CY, r, a) }).join('L')).join('')
const ondas = (y, n, passo, amp) => vezes(n, (k) => 'M' + vezes(55, (j) => `${n1(j * 3)} ${n1(y + k * passo + Math.sin(j * 0.33 + k * 0.34) * amp + Math.sin(j * 0.12 - k * 0.2) * amp)}`).join('L')).join('')
const Caramelo = ({ x, y, e, vira }) => <g transform={`translate(${x} ${y}) scale(${vira ? -e : e} ${e})`} stroke="#3b200c" strokeWidth="1.300" strokeLinejoin="round">
  <path d="M-15 46c-1-14 1-22 6-28h18c6 6 9 15 9 28z" fill="#c9843c" /><path d="M-6 20c0 10 3 17 7 21 4-4 7-11 7-21z" fill="#f6e3c2" strokeWidth=".9" /><path d="M-10 21c6 4 14 4 20 0" stroke="#c2281c" strokeWidth="3" fill="none" /><circle cy="26" r="2.400" fill="#f0c050" strokeWidth=".9" />
  <path d="M-13-14C-20-18-27-11-26 0c0 6 4 8 7 6 4-3 6-9 7-15zM13-14c7-4 14 3 13 14 0 6-4 8-7 6-4-3-6-9-7-15z" fill="#94551f" />
  <path d="M-14-10c4-9 24-9 28 0 3 6 2 12-1 17-3 8-6 14-13 14S-10 15-13 7c-3-5-4-11-1-17z" fill="#d9954a" /><path d="M-3-16h6l2 14c5 1 8 6 7 11-2 7-6 12-12 12s-10-5-12-12c-1-5 2-10 7-11z" fill="#f6e3c2" stroke="none" />
  <path d="M-3.500 12c0 11 7 11 7.500 0z" fill="#f2607a" strokeWidth=".9" /><path d="M.2 13v5" strokeWidth=".7" /><path d="M-8 9c3 4 7 4 8 .5 1 3.500 5 3.500 8-.5" fill="none" strokeWidth="1.200" /><path d="M-4.500 2c1-3 8-3 9 0 0 3-3 5-4.500 5S-4.500 5-4.500 2z" fill="#2a1408" /><path d="M-2.500 2c1-.8 2-1 3-1" {...fio('#fff', 0.8)} />
  <ellipse cx="-7.500" cy="-4" rx="2.600" ry="3" fill="#2a1408" stroke="none" /><ellipse cx="7.500" cy="-4" rx="2.600" ry="3" fill="#2a1408" stroke="none" /><path d="M-8.300-5.300h.1M6.700-5.300h.1" {...fio('#fff', 1.300)} /><path d="M-11-10c2-1.500 4-1.500 5.500-.5M11-10c-2-1.500-4-1.500-5.500-.5" fill="none" strokeWidth="1.200" />
  <path d="M-23-6l4 8M-21-9l5 9M23-6l-4 8M21-9l-5 9M-12 30l2 8M-9 28l2 9M13 30l-2 8M10 28l-2 9M-13 2l3 5M13 2l-3 5" {...fio('#6f3d12', 0.8)} />
</g>

// ---- cordel: xilogravura
const goivas = vezes(90, (k) => { const l = k % 2, x = l ? 160 - sorte(k, 1) * 20 : sorte(k, 1) * 20, y = sorte(k, 2) * 100; return `M${n1(x)} ${n1(y)}l${n1((l ? 1 : -1) * (3 + sorte(k, 3) * 7))} ${n1((sorte(k, 4) - 0.5) * 3)}` }).join('')
const talhos = (x, y, w, h, n, g, s) => vezes(n, (k) => { const a = x + sorte(k, s) * w, b = y + sorte(k, s + 1) * h, l = 2 + sorte(k, s + 2) * 3; return `M${n1(a)} ${n1(b)}l${n1(Math.cos(g) * l)} ${n1(Math.sin(g) * l)}` }).join('')
const AVE = 'M0 0C6-10 16-14 24-12c-5 3-8 6-9 10 8-3 14 0 16 3l-6 1c-3 5-9 7-16 5-6 6-14 7-20 3 6 0 9-3 10-7-6 2-12 0-16-6 6 3 11 1 17-9z'

// ---- flamingos
const Flamingo = ({ x, y, e = 1, vira, c = ['#ff6d8d', '#e63f68', '#ffb4c0'], t = 4 }) => <g transform={`translate(${x} ${y}) scale(${vira ? -e : e} ${e})`} stroke="#3a0820" strokeLinejoin="round" strokeLinecap="round">
  <path d="M-10 6v44M-3 8l5 18-8 5" {...fio('#3a0820', 3.600)} /><path d="M-10 6v44M-3 8l5 18-8 5" {...fio(c[1], 1.700)} />
  <g {...mexe('balanca', t, { '--a': '2.5deg' })}><path d="M6-4C22-6 20-22 8-28S-2-50 10-52" {...fio('#3a0820', 9)} /><path d="M6-4C22-6 20-22 8-28S-2-50 10-52" {...fio(c[0], 6.600)} /><path d="M9-5C21-9 18-20 7-26" {...fio(c[2], 1.700)} />
    <path d="M4-55c2-6 13-6 15 0 3 1 5 4 5 8 0 3-2 6-4 7 0-4-2-6-5-7-6 1-12-2-11-8z" fill={c[0]} strokeWidth="1.200" /><path d="M19-54.500c3 1 5 4 5 7.500 0 3-2 6-4 7 0-4-2-6-4.500-7z" fill="#fff3e4" strokeWidth="1.100" /><path d="M23.800-46c0 2.500-2 5-3.800 6 0-2.500-.7-4.500-2-5.500 2 .5 4 .3 5.800-.5z" fill="#1c0c14" strokeWidth=".9" /><circle cx="13" cy="-53.500" r="1.900" fill="#fff6d8" strokeWidth=".7" /><path d="M13.200-53.500h.1" {...fio('#1c0c14', 1.500)} /></g>
  <path d="M-30-2C-24-14-8-18 4-13c9 3 12 10 8 16C6 13-14 15-22 8c-4-1-7-5-8-10z" fill={c[0]} strokeWidth="1.300" /><path d="M-32-3C-24-9-12-12-2-7c-2 9-14 13-24 8z" fill={c[1]} strokeWidth="1.100" /><path d="M-26-3c7-3 14-4 20-2M-22 2c6 0 11-1 15-4" {...fio(c[2], 1.300)} />
</g>

export const estampas = {
  telazul: () => <>
    <rect width="160" height="100" fill="#0a35c9" /><path d="M8 12h40M8 18h52M8 24h30M112 78h38M104 84h46M120 90h28M62 50h36M66 56h28" stroke="#7fa0ff" strokeWidth="2.600" strokeDasharray="7 1.600 11 1.600 4 1.600" />
    {rastro.map(([x, y], k) => <g key={k} {...mexe('rastro', 6, { '--d': `${n1((k - N) * 0.15)}s` })}><Janela x={x} y={y}><path d="M10 11h18M10 14.500h12" stroke="#222" strokeWidth="1.200" /><circle cx="5.800" cy="13" r="2.800" fill="#e01f2d" /><path d="M4.700 11.900l2.200 2.200M6.900 11.900l-2.200 2.200" stroke="#fff" strokeWidth=".8" /><path d="M12 18h10v3.600H12z" fill="#e2e2e2" stroke="#444" strokeWidth=".5" /></Janela></g>)}
    <path transform="translate(38 64)" d="M0 0v12.500l3-2.800 2 4.800 2.200-1-2-4.600h4z" fill="#fff" stroke="#000" strokeWidth=".9" />
  </>,

  fitas: () => <>
    <rect width="160" height="100" fill="#1b1424" />{vezes(46, (k) => <path key={k} transform={`translate(${n1(sorte(k, 1) * 160)} ${n1(sorte(k, 2) * 70)}) rotate(${n1(sorte(k, 3) * 180)})`} d="M-1.500-.8h3v1.600h-3z" fill={['#ff3b4e', '#ff9a1f', '#ffe02e', '#22b14c', '#2f7bff', '#a24be0', '#5bcffa', '#f5a9b8'][k % 8]} />)}
    <Leque x={-2} y={30} r={34} meio={-28} abre={120} cores={['#d60270', '#d60270', '#9b4f96', '#0038a8', '#0038a8']} por={2} d={-6.700} /><Leque x={162} y={30} r={34} meio={-152} abre={120} cores={['#ff218c', '#ffd800', '#21b1ff']} por={3} d={-6.500} />
    <Leque x={80} y={72} r={72} abre={208} por={3} cores={['#e8202f', '#ff8c1a', '#ffe11f', '#12a150', '#1f5fe0', '#8a2bc4']} d={-6} />
    <Leque x={22} y={104} r={42} meio={-96} abre={150} cores={['#5bcffa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcffa']} por={2} d={-6.300} /><Leque x={138} y={104} r={42} meio={-84} abre={150} cores={['#d62900', '#ff9b55', '#ffffff', '#d461a6', '#a50062']} por={2} d={-6.100} />
  </>,

  bolhas: () => <>
    <rect width="160" height="100" fill="#e8860f" /><path d="M0 0h160v40c-30 10-50-6-84 2S20 40 0 46z" fill="#f7ae25" /><path d="M0 72c30-8 60 6 92 0s50-2 68 2v28H0z" fill="#c25d08" />
    <g transform="rotate(16 118 50)"><path d="M112-30h12v160h-12z" fill="#fffaf0" stroke="#7a2f04" strokeWidth="1.300" />{vezes(16, (k) => <path key={k} d={`M112 ${-28 + k * 11}l12-6v5.500l-12 6z`} fill="#e3202e" />)}<path d="M114.500-30v160" stroke="#fff" strokeWidth="1.400" opacity=".7" /></g>
    <g transform="translate(30 70) rotate(-14)"><circle r="22" fill="#4fa82e" stroke="#7a2f04" strokeWidth="1.400" /><circle r="19.500" fill="#f4f7c0" /><circle r="17.500" fill="#b9d93a" />{vezes(9, (k) => <path key={k} transform={`rotate(${k * 40})`} d="M0-2.500C-5-8-6.500-13-4-16c2.500-1.200 5.500-1.200 8 0 2.500 3 1 8-4 13.500z" fill="#dcef7a" />)}<circle r="1.800" fill="#f4f7c0" /></g>
    {[[34, 26, 26, 14], [124, 34, 27, -18], [140, 78, 24, 24], [-2, 44, 20, 30], [104, 2, 18, 8], [60, 4, 17, -12]].map(([x, y, l, g]) => <g key={x} transform={`translate(${x} ${y}) rotate(${g})`}><g {...mexe('balanca', 4 + (l % 5), { '--a': '3deg' })}><rect x={-l / 2} y={-l / 2} width={l} height={l} rx={l * 0.2} fill="#fff3d0" fillOpacity=".5" stroke="#fffaf0" strokeWidth="1.500" /><rect x={-l * 0.3} y={-l * 0.3} width={l * 0.6} height={l * 0.6} rx={l * 0.14} fill="#ffc44a" fillOpacity=".55" /><path d={`M${-l * 0.38} ${l * 0.1}V${-l * 0.24}Q${-l * 0.38} ${-l * 0.38} ${-l * 0.24} ${-l * 0.38}H${l * 0.02}`} {...fio('#fff', l * 0.085)} /><path d={`M${l * 0.36} ${l * 0.12}V${l * 0.24}Q${l * 0.36} ${l * 0.36} ${l * 0.24} ${l * 0.36}`} {...fio('#fff', l * 0.05)} /></g></g>)}
    {camadas(3, 45, -100).map(({ c, ks, copias }) => <g key={c} {...mexe('passa', 9 + c * 4, { '--y': '-100px' })} fill="#fff6da" fillOpacity=".45" stroke="#fffdf4" strokeWidth=".7">{copias.map((dy) => ks.map((k) => <circle key={`${dy}${k}`} cx={n1(sorte(k, 1) * 160)} cy={n1(sorte(k, 2) * 100 + dy)} r={n1(0.9 + sorte(k, 3) ** 3 * 3.600)} />))}</g>)}
  </>,

  girassol: () => <>
    <rect width="160" height="100" fill="#1747b0" /><g fill="none" strokeWidth="4.200">{pinceladas.map(({ r, c, d }, k) => <circle key={r} cx={CX} cy={CY} r={r} stroke={c} strokeDasharray={d} {...mexe('gira', 90 + k * 14, { '--o': '80px 46px' })} />)}</g>
    <g fill="#e07a10" stroke="#2a1206" strokeWidth="1.500" strokeLinejoin="round">{petalas(19, 33, 34, 9.500, 9)}</g><g fill="#ffc51f" stroke="#2a1206" strokeWidth="1.500" strokeLinejoin="round">{petalas(19, 31, 29, 9, 0)}</g>
    <circle cx={CX} cy={CY} r="34" fill="#2a1206" /><circle cx={CX} cy={CY} r="31" fill="#4a200a" /><path d={sementes[0]} {...fio('#e07a10', 1.500)} /><path d={sementes[1]} {...fio('#120702', 1.700)} /><circle cx={CX} cy={CY} r="34" fill="none" stroke="#120702" strokeWidth="1.500" strokeDasharray="2.500 2" />
    <g {...mexe('vai', 2.300, { '--x': '7px', '--y': '-6px' })}><g transform="translate(34 24) rotate(18)" stroke="#120702" strokeWidth="1.100" strokeLinejoin="round"><path d="M-14 4c-6-3-9-1-13 3s-6 4-9 2" fill="none" strokeDasharray="1.500 2" stroke="#cfe0ff" /><path d="M0-4C-6-14-13-13-12-8c1 3 6 5 11 5zM3-4C2-14 9-16 11-11c1 3-3 7-7 7z" fill="#dff0ff" /><path d="M-11 0c2-6 17-7 20 0-2 7-17 7-20 0z" fill="#ffc51f" /><path d="M-6-4c-1.500 3-1.500 6 0 8.500M-1-5c-1.500 3.500-1.500 7 0 10M4-4.500c-1.500 3-1.500 6 0 9" fill="none" strokeWidth="2" /><circle cx="10" r="3.600" fill="#120702" /><circle cx="11.500" cy="-1" r="1" fill="#fff" stroke="none" /></g></g>
  </>,

  xadrez: () => <>
    <rect width="160" height="100" fill="#141c5c" />{vezes(16, (k) => <path key={k} d={fatia(CX, CY, 20, 130, (k * Math.PI) / 8, ((k + 0.5) * Math.PI) / 8)} fill="#1d2a80" />)}<circle cx={CX} cy={CY} r="43" fill="#e8262e" stroke="#05071c" strokeWidth="1.400" /><circle cx={CX} cy={CY} r="34" fill="#ffcf24" stroke="#05071c" strokeWidth="1.200" /><circle cx={CX} cy={CY} r="28" fill="#0d1444" stroke="#05071c" strokeWidth="1.200" />
    {vezes(4, (f) => <path key={f} d={setas.filter(({ k }) => k % 4 === f).map(({ g }) => { const a = ((g - 90) * Math.PI) / 180; return `M${polar(CX, CY, 41, a)}L${polar(CX, CY, 35.300, a + 0.1)}L${polar(CX, CY, 35.300, a - 0.1)}z` }).join('')} fill="#ffe14d" stroke="#05071c" strokeWidth=".8" strokeLinejoin="round" {...mexe('acende', 1.200, { '--d': `${-f * 0.3}s`, '--min': '.25' })} />)}
    <path d="M-2 78C10 40 6 8 40-4M162 78C150 40 154 8 120-4" {...fio('#05071c', 7)} /><path d="M-2 78C10 40 6 8 40-4M162 78C150 40 154 8 120-4" {...fio('#8f9ab8', 5)} /><path d="M-3 76C9 40 5 8 38-5M163 76C151 40 155 8 122-5" {...fio('#fff', 1.300)} />
    <g stroke="#05071c" strokeWidth="1.300" strokeLinejoin="round"><path d="M14 62l22 22-22-3z" fill="#1ab5a5" /><path d="M146 62l-22 22 22-3z" fill="#1ab5a5" /></g><path d="M13 60l25 25M147 60l-25 25" {...fio('#f7ead0', 2.600)} /><g {...mexe('balanca', 0.55, { '--o': '40px 93px', '--a': '9deg' })}><path d="M37 90c-3 3-2 7 2 7l24 5 1-3-22-10c-2-1-4 0-5 1z" fill="#f7ead0" stroke="#05071c" strokeWidth="1.300" /><circle cx="40" cy="93" r="1.700" fill="#e8262e" /></g><g {...mexe('balanca', 0.7, { '--o': '120px 93px', '--a': '-9deg' })}><path d="M123 90c3 3 2 7-2 7l-24 5-1-3 22-10c2-1 4 0 5 1z" fill="#f7ead0" stroke="#05071c" strokeWidth="1.300" /><circle cx="120" cy="93" r="1.700" fill="#e8262e" /></g>
    <Batente x={38} y={26} r={13.500} c="#1ab5a5" n="100" d={0} /><Batente x={122} y={26} r={13.500} c="#e8262e" n="100" d={-0.4} /><Batente x={27} y={55} r={9.500} c="#ff8a1c" n="50" d={-0.7} /><Batente x={133} y={55} r={9.500} c="#ff8a1c" n="50" d={-0.2} />
    <g {...mexe('bola', 5)}><circle cx="33" cy="76" r="4.300" fill="#dfe6f2" stroke="#05071c" strokeWidth="1.100" /><path d="M30.500 77.500c1.500 2 4.500 1.800 5.500-.5" {...fio('#7f8aa8', 1.300)} /><circle cx="31.800" cy="74.600" r="1.100" fill="#fff" /></g>
  </>,

  disco: () => <>
    <rect width="160" height="100" fill="#1f0b2e" />
    <g {...mexe('gira', 60, { '--o': '80px 42px' })}>{pontosDeLuz.map((p, k) => <ellipse key={k} cx={p.x} cy={p.y} rx={n1(2 * p.e)} ry={n1(1.500 * p.e)} transform={`rotate(${p.g} ${p.x} ${p.y})`} fill={['#ff4fa0', '#ffd23a', '#4fd8ff', '#c9a2ff'][p.c]} opacity={n1(0.95 - (p.e - 1) * 0.35)} />)}</g>
    <path d="M80-4v4" stroke="#cfc8dc" strokeWidth="3" /><circle cx={CX} cy="42" r="46" fill="#0c0414" />
    {globo.map((d, k) => <path key={k} d={d} fill={['#3a1c5c', '#7a2f8f', '#d84a94', '#f59ac0', '#ffe6f0', '#58e0f0'][k]} {...(k > 2 ? mexe('acende', 1.100 + k * 0.3, { '--min': '.55', '--d': `${-k * 0.3}s` }) : {})} />)}
    {[[10, 74, 1, -12], [30, 80, 0.85, 8], [47, 88, 0.8, -8], [128, 78, 0.95, -6], [147, 73, 1.050, 12], [112, 88, 0.8, 10]].map(([x, y, e, g], k) => <g key={x} {...mexe('vai', 0.45 + (k % 3) * 0.05, { '--y': '-4px' })}><Mao x={x} y={y} e={e} g={g} c={k % 2 ? '#0c0414' : '#2a0f3e'} /></g>)}
  </>,

  fichado: () => <>
    <rect width="160" height="100" fill="#e4dcc6" /><path d="M0 58h160v42H0z" fill="#6f9384" /><path d="M0 57h160v2.400H0z" fill="#3f5a4f" />
    <path d={vezes(12, (k) => `M0 ${n1(2 + k * 8.200)}h160`).join('')} stroke="#2a2723" strokeWidth=".7" /><path d={vezes(6, (k) => `M0 ${n1(2 + k * 16.400)}h160`).join('')} stroke="#2a2723" strokeWidth="1.500" />
    <g fill="#2a2723" fontSize="6.800" fontWeight="800" style={{ fontVariantNumeric: 'tabular-nums' }}>{vezes(6, (k) => { const v = `1,${90 - k * 10}`; return <g key={k}><text x="32" y={n1(9.400 + k * 16.400)}>{v}</text><text x="128" y={n1(9.400 + k * 16.400)} textAnchor="end">{v}</text><text x="3" y={n1(9.400 + k * 16.400)}>{v}</text><text x="157" y={n1(9.400 + k * 16.400)} textAnchor="end">{v}</text></g> })}</g>
    <path d="M62 46c0-15 11-22 28-22s28 8 28 23c0 9-5 15-12 18 7 7 10 18 10 37H62c0-19 3-30 9-38-6-4-9-9-9-18z" fill="#1c1a17" opacity=".2" /><path d="M18 30l8-3M20 33l5-2M140 70l7 4M137 74l5 3M24 82l3-6" {...fio('#2a2723', 0.7)} opacity=".5" />
    <g transform="translate(138 44) rotate(-5)"><path d="M0 0h14v8.500H0z" fill="#fffdf4" stroke="#2a2723" strokeWidth=".5" /><path d="M4.500-1.800h5v3.200h-5z" fill="#e8c95a" opacity=".9" /><path d="M2 3.500h10M2 5.800h7" stroke="#8a857a" strokeWidth=".7" /></g>
    <rect width="160" height="100" fill="#fff" opacity="0" {...mexe('flash', 6)} />
  </>,

  termica: () => <>
    <rect width="160" height="100" fill="#0b0a3c" /><g strokeLinejoin="round" strokeLinecap="round">{[['#2b1080', 118], ['#5c1a9e', 92], ['#a01f96', 70], ['#dc2f62', 51], ['#f7602a', 35], ['#ffa21f', 22], ['#ffe04a', 11], ['#fffbd6', 4]].map(([c, w], k) => <path key={c} d="M58 45c0-13 9-19 22-19s22 6 22 19c0 8-4 13-9 16 8 6 12 16 13 42H54c1-26 5-36 13-42-5-3-9-8-9-16z" fill={c} stroke={c} strokeWidth={w} {...mexe('respira', 2.600, { '--o': '80px 60px', '--e': '1.045', '--d': `${-k * 0.3}s` })} />)}
      {[['#5c1a9e', 26], ['#a01f96', 18], ['#dc2f62', 11], ['#f7602a', 6], ['#ffa21f', 2], ['#ffe04a', 0]].map(([c, w]) => <path key={c} d="M12 100c-2-12 1-20 6-23l-1-9 5 4h5l5-4-1 9c6 4 8 12 7 23zM38 96c8 1 9-8 6-13" fill={c} stroke={c} strokeWidth={w || 1} />)}</g><path d="M12 100c-2-12 1-20 6-23l-1-9 5 4h5l5-4-1 9c6 4 8 12 7 23" fill="none" stroke="#fffbd6" strokeWidth="1" />
    <g fill="none" stroke="#fff" strokeWidth="1.200"><path d="M35 26v-7h7M125 26v-7h-7M35 74v7h7M125 74v7h-7" /><path d="M118 36h8M122 32v8" /></g><g fill="#fff" fontSize="6.500" fontWeight="700"><text x="112" y="29">36,7°</text><text x="16" y="62">38,4°</text></g>
    {['#fffbd6', '#ffe04a', '#ffa21f', '#f7602a', '#dc2f62', '#a01f96', '#5c1a9e', '#2b1080', '#0b0a3c'].map((c, k) => <path key={c} d={`M146 ${22 + k * 6.200}h6v6.200h-6z`} fill={c} />)}<path d="M146 22h6v55.800h-6z" fill="none" stroke="#fff" strokeWidth=".9" />
  </>,

  azulejo: () => <>
    <rect width="160" height="100" fill="#c9c4b4" />
    {vezes(70, (k) => { const c = k % 10, l = Math.floor(k / 10), q = Math.floor(sorte(k, 3) * 4), d = Math.floor(sorte(k, 5) * 3), inv = sorte(k, 7) > 0.62; const cor = k === 23 || k === 47 || k === 6 ? '#f08a24' : AZUL; return <g key={k} transform={`translate(${8 + c * 16} ${2 + l * 16}) rotate(${q * 90})`}><g {...mexe('vira', n1(14 + sorte(k, 9) * 16), { '--d': `${-n1(sorte(k, 11) * 30)}s` })}><path d="M-7.700-7.700H7.700V7.700H-7.700z" fill={inv ? cor : LOUCA} /><g transform="scale(.962)" fill={inv ? LOUCA : cor}>{DESENHOS[d]}</g></g></g> })}
  </>,

  garra: () => <>
    <rect width="160" height="100" fill="#0f8f96" /><path d={vezes(11, (k) => `M${k * 16}-2l-10 60h8l10-60z`).join('')} fill="#18a9ad" /><path d="M0 50c40-8 120-8 160 0v52H0z" fill="#0a5e68" />
    {PILHA.map(([q, x, y, g, e], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}>{PELUCIAS[q]}</g>)}
    <path d="M10 0h12L0 40V18zM30 0h5L0 62v-9zM128 100l32-56v14l-24 42z" fill="#fff" opacity=".16" />
    <g {...mexe('morde', 5, { '--y': '5px' })}><path d="M80-30V4" stroke={TINTA} strokeWidth="4.500" /><path d="M80-30V4" stroke="#d7dde6" strokeWidth="2.200" strokeDasharray="1.500 1.200" />
      {[1, -1].map((s) => <g key={s} transform={`translate(80 0) scale(${s} 1)`}><g {...mexe('balanca', 2.500, { '--o': '7px 14px', '--a': '-3deg' })}><path d="M6 15c14-2 26 4 29 16 1 6-1 12-6 17" {...fio(TINTA, 7.500)} /><path d="M6 15c14-2 26 4 29 16 1 6-1 12-6 17" {...fio('#c5cddb', 5)} /><path d="M8 14c14-1 23 5 26 15" {...fio('#fff', 1.400)} /><circle cx="30" cy="21.500" r="2" fill="#8792a8" stroke={TINTA} strokeWidth=".9" /></g></g>)}
      <path d="M67 3h26l3 8c0 9-6 13-16 13S64 20 64 11z" fill="#e8262e" stroke={TINTA} strokeWidth="1.400" strokeLinejoin="round" /><path d="M65 11h30" stroke={TINTA} strokeWidth="1.100" /><path d="M69 5.500h10" {...fio('#ff9a9f', 1.700)} /><circle cx="80" cy="17" r="3" fill="#ffd23a" stroke={TINTA} strokeWidth="1" /></g>
    {[0, 1].map((l) => <g key={l} transform={l ? 'translate(160) scale(-1 1)' : undefined}><path d="M-2-2h9v104h-9z" fill="#e8262e" stroke={TINTA} strokeWidth="1.300" />{[0, 1].map((f) => <g key={f} fill="#fff0b0" stroke={TINTA} strokeWidth=".7" {...mexe('acende', 1, { '--d': `${-f * 0.5}s`, '--min': '.35' })}>{vezes(5, (k) => <circle key={k} cx="3" cy={4 + (k * 2 + f) * 12} r="2" />)}</g>)}</g>)}
  </>,

  cobrinha: () => <>
    <rect width="160" height="100" fill="#b3c832" /><path d={VOLTA} transform="translate(1.200 1.500)" fill="none" stroke="#7f931c" strokeWidth="5" strokeDasharray="80.260 19.740" pathLength="100" opacity=".6" {...mexe('corre', 12, { '--n': 76 })} /><path d={VOLTA} fill="none" stroke="#1f2b08" strokeWidth="5" strokeDasharray="80.260 19.740" pathLength="100" {...mexe('corre', 12, { '--n': 76 })} />
    <g fill="#1f2b08"><path d={pix(130, 15, ['.#.', '#.#', '.#.'])} {...mexe('acende', 0.9, { '--min': '.2' })} /></g>
    <path d={malha} stroke="#b3c832" strokeWidth=".9" /><path d={malha} stroke="#a2b72a" strokeWidth=".45" />
  </>,

  caramelo: () => <>
    <rect width="160" height="100" fill="#efe4cb" /><path d={ondas(-4, 26, 4.300, 3.200)} fill="none" stroke="#c9a877" strokeWidth=".45" /><path d={ondas(-2, 26, 4.300, -3.600)} fill="none" stroke="#a9b7b4" strokeWidth=".4" />
    <g fill="none"><circle cx={CX} cy={CY} r="45" fill="#efe4cb" stroke="#7a5230" strokeWidth="1" /><path d={roseta(37, 0.17, 12, 7)} stroke="#8a5a2c" strokeWidth=".45" /><path d={roseta(29, 0.24, 9, 6)} stroke="#4f7a78" strokeWidth=".45" /><path d={roseta(43, 0.035, 36, 3)} stroke="#7a5230" strokeWidth=".55" /></g>
    <g fontSize="25" fontWeight="900" letterSpacing="-1" stroke="#4a2c14" strokeWidth=".9"><text x="4" y="37" fill="#d9954a">200</text></g><path d="M5 41h40M5 43.500h40M5 46h28" stroke="#7a5230" strokeWidth=".8" /><circle cx="23" cy="67" r="14" fill="#efe4cb" stroke="#7a5230" strokeWidth=".9" /><circle cx="23" cy="67" r="12" fill="none" stroke="#7a5230" strokeWidth=".5" strokeDasharray="1.200 .8" /><g fill="#8a5a2c"><path d="M23 66c4 0 7 4 6 7-1 2.500-3.500 1-6 1s-5 1.500-6-1c-1-3 2-7 6-7z" /><ellipse cx="16" cy="65" rx="1.900" ry="2.700" transform="rotate(-24 16 65)" /><ellipse cx="20.500" cy="61" rx="2" ry="2.900" transform="rotate(-8 20.500 61)" /><ellipse cx="25.500" cy="61" rx="2" ry="2.900" transform="rotate(8 25.500 61)" /><ellipse cx="30" cy="65" rx="1.900" ry="2.700" transform="rotate(24 30 65)" /></g>
    <ellipse cx="128" cy="52" rx="29" ry="40" fill="#f7efdc" stroke="#7a5230" strokeWidth="1" /><ellipse cx="128" cy="52" rx="26.500" ry="37" fill="none" stroke="#7a5230" strokeWidth=".45" strokeDasharray="1.200 .8" /><g {...mexe('balanca', 1.600, { '--o': '126px 80px', '--a': '1.5deg' })}><Caramelo x={125} y={42} e={1.020} /></g>
  </>,

  cordel: () => <>
    <rect width="160" height="100" fill="#f3b63a" /><path d={goivas} {...fio('#17120e', 1)} />
    <circle cx="36" cy="22" r="11" fill="#d43a1e" stroke="#17120e" strokeWidth="1.600" />{vezes(16, (k) => <path key={k} transform={`translate(36 22) rotate(${k * 22.500})`} d={k % 2 ? 'M-1.600-13L0-21l1.600 8z' : 'M-2-13.500l2-5 2 5z'} fill="#17120e" />)}<path d="M31 20h3M38 20h3M33 26c2 1.600 4 1.600 6 0" {...fio('#17120e', 1.400)} />
    <path d="M0 82c24-5 50-3 80-3s60-2 80 3v20H0z" fill="#17120e" /><path d={talhos(0, 85, 158, 14, 60, 0.06, 1)} {...fio('#f3b63a', 1.100)} />
    <path d="M17 84V48c0-6 9-6 9 0v14c3 1 5-1 5-4v-9c0-5 7-5 7 0v11c0 7-5 11-12 11v13zM17 72c-8 0-12-4-12-10v-7c0-5 7-5 7 0v5c0 3 2 4 5 4z" fill="#17120e" /><path d="M21.500 48v33M34.500 50v10M8.500 56v7" {...fio('#f3b63a', 1.300)} strokeDasharray="2.500 1.800" /><path d="M21 43c-3-3-1-5 .5-6 1.500 1 3.500 3 .5 6z" fill="#d43a1e" />
    {/* boi */}<g fill="#17120e" stroke="#f3b63a" strokeWidth="1.300" strokeLinejoin="round"><path d="M164 40c-10-5-22-5-29 1-6 4-9 9-10 16-1 8-4 11-3 16 5 3 9 5 10 11l1 14h7l1-11c7 2 12 1 17-1l1 12h6z" /><path d="M129 47l11-4c0 5-3 8-9 9z" /><path d="M112 46h17c1 9-3 16-8 23-1 7-4 9-9 9s-8-4-7-9c1-8 3-16 7-23z" /><path d="M114 47c-9 0-14-8-11-18 2 7 7 10 15 11zM126 47c9 0 15-9 11-19-1 7-6 11-14 12z" /></g>
    <path d="M141 50c6 3 12 4 18 2M139 57c7 4 14 5 21 3M136 74c6 3 14 4 22 2M130 62l3 6M127 68l3 5M118 50l1 9M122 52l-1 7M112 62l1 5" {...fio('#f3b63a', 1.300)} /><circle cx="112" cy="54.500" r="1.900" fill="#f3b63a" /><circle cx="124" cy="55" r="1.600" fill="#f3b63a" /><path d="M108.500 72h.1M113 73.500h.1" {...fio('#f3b63a', 2)} /><path d="M148 62c-2-3-6-2-6 1s4 6 6 8c2-2 6-5 6-8s-4-4-6-1z" fill="#d43a1e" />
    <g {...mexe('vai', 3, { '--x': '-5px', '--y': '3px' })}><path d={AVE} transform="translate(112 22) scale(.8)" fill="#17120e" /><path d="M117 17l7-4M116 20l9-3M112 25l7 0" {...fio('#f3b63a', 1)} /></g><g {...mexe('vai', 3.700, { '--x': '5px', '--y': '-3px' })}><path d={AVE} transform="translate(74 13) scale(-.62 .62)" fill="#17120e" /><path d={AVE} transform="translate(140 11) scale(.5)" fill="#17120e" /></g>
    {/* calango */}<path d="M42 88c4-3 9-3 13-1 5 2 9 0 13-3M42 88c-4 1-7-1-8-3 3-2 7-1 8 3zM46 86l-2-4M47 89l-1 4M55 87l1-4M56 89l0 4" {...fio('#f3b63a', 1.900)} fill="#f3b63a" />
    <path d="M0 0h160v100H0z" fill="none" stroke="#17120e" strokeWidth="3" />
  </>,

  flamingos: () => <>
    <rect width="160" height="100" fill="#0a5a4c" /><path d="M0 66h160v34H0z" fill="#0f7d6c" /><path d="M6 74h30M60 70h44M116 76h36M20 88h26M100 90h40" {...fio('#7fe0c0', 1.200)} /><path d="M0 0h160v18C130 26 120 12 90 18S30 26 0 16z" fill="#084538" />
    {[[22, 62, 0.72, 0], [62, 58, 0.72, 1], [100, 58, 0.72, 0], [140, 62, 0.72, 1]].map(([x, y, e, v], k) => <Flamingo key={k} x={x} y={y} e={e} vira={v} c={['#d9456c', '#a82a52', '#f08aa0']} t={5 + k * 0.4} />)}
    <Flamingo x={20} y={76} e={1.050} t={4.200} /><Flamingo x={141} y={76} e={1.050} vira t={3.700} /><Flamingo x={54} y={84} e={1} vira c={['#ff8f7a', '#ef5a4a', '#ffd0c0']} t={4.800} /><Flamingo x={107} y={84} e={1} c={['#ff8f7a', '#ef5a4a', '#ffd0c0']} t={4.500} />
  </>,
}
