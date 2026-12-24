// Fundos de água: carpas, fundo do mar, tubarão e capivaras.
// A cabeça do boneco fica em (80, 46); no perfil só se vê de y = 16 a 84, no retrato de x = 30 a 130.
import { area, camadas, dentes, fio, fita, lado, mexe, n1, sorte, vezes } from './traco.js'

const CX = 80, CY = 46
const junta = (l, q) => l.map((o) => o[q]).join('')

// ---- carpas: vistas de cima, nadando em roda
const NANQUIM = '#04191b'
const perfil = (t) => Math.sin(Math.PI * Math.min(1, t) ** 0.6) ** 0.8 * (1 - 0.2 * t) + 0.18 * t
const carpa = (R, a, L, w, bate = 1) => {
  const c = Math.cos(a), s = Math.sin(a), Rc = R * 1.700
  const f = fita(vezes(9, (k) => { const u = L / 2 - (L * k) / 8, d = R - (u * u) / (2 * Rc) + Math.sin((k / 8) * 5) * bate * (k / 8) * 1.800; return [CX + c * d - s * u, CY + s * d + c * u] }), (t) => w * Math.max(0.1, perfil(t)) + 0.25, 60)
  const em = (k, d, n) => { const q = f[k]; return `${n1(q.x + q.ny * d + q.nx * n)} ${n1(q.y - q.nx * d + q.ny * n)}` }
  const ambos = (g) => g(1) + g(-1), W = (k) => f[k].w
  const mancha = (t0, t1, e, l) => { const p = f.slice(t0, t1), h = (k) => Math.abs(Math.sin((Math.PI * k) / (p.length - 1))) ** 0.5 * l * (1 + 0.16 * Math.sin(k * 1.300)); return 'M' + p.map((q, k) => lado(q, Math.min(0.88, e + h(k)))).join('L') + 'L' + p.map((q, k) => lado(q, Math.max(-0.88, e - h(k)))).reverse().join('L') + 'z' }
  const e = w / 7
  return {
    corpo: area(f, -1, 1), sombra: area(f.slice(9), 0.45, 1), mancha, fim: `${n1(f[60].x)}px ${n1(f[60].y)}px`,
    peito: ambos((s) => `M${em(15, 0, s * W(15) * 0.86)}C${em(15, 1 * e, s * (W(15) + 5 * e))} ${em(15, 5 * e, s * (W(15) + 9 * e))} ${em(15, 10 * e, s * (W(15) + 8.500 * e))}C${em(15, 11.500 * e, s * (W(15) + 5 * e))} ${em(15, 9 * e, s * (W(15) + 1.500 * e))} ${em(21, 0, s * W(21) * 0.86)}z`),
    raiosPeito: ambos((s) => [[8.600, 7.600], [10.300, 5.600], [9.600, 3.300]].map(([d, n]) => `M${em(17, 0, s * W(17))}L${em(15, d * e, s * (W(15) + n * e))}`).join('')),
    ventre: ambos((s) => `M${em(35, 0, s * W(35) * 0.86)}Q${em(35, 2 * e, s * (W(35) + 4.500 * e))} ${em(35, 7 * e, s * (W(35) + 4 * e))}Q${em(35, 6 * e, s * (W(35) + 0.8 * e))} ${em(39, 0, s * W(39) * 0.86)}z`),
    cauda: `M${em(59, -1, W(59) * 0.9)}C${em(60, 4 * e, 2.500 * e)} ${em(60, 9 * e, 8 * e)} ${em(60, 16 * e, 8.500 * e)}C${em(60, 13 * e, 5 * e)} ${em(60, 11 * e, 2 * e)} ${em(60, 11 * e, 0)}C${em(60, 12 * e, -2 * e)} ${em(60, 14 * e, -4 * e)} ${em(60, 18 * e, -6 * e)}C${em(60, 10 * e, -6 * e)} ${em(60, 5 * e, -2.500 * e)} ${em(59, -1, -W(59) * 0.9)}z`,
    raiosCauda: [[13, 6.500], [10, 3], [10.500, -2], [14, -4.800]].map(([d, n]) => `M${em(60, 1, n * 0.12)}Q${em(60, d * 0.5 * e, n * 0.42 * e)} ${em(60, d * e, n * e)}`).join(''),
    dorso: `M${em(24, 0, 0)}Q${em(30, 0, 3.200 * e)} ${em(40, 2 * e, 2.400 * e)}Q${em(38, 0, 0.6 * e)} ${em(41, 0, 0)}Q${em(32, 0, -0.5 * e)} ${em(24, 0, 0)}z`,
    escamas: f.filter((_, k) => k > 16 && k < 55 && k % 3 === 0).flatMap((b, j) => (j % 2 ? [-0.66, 0, 0.66] : [-0.34, 0.34]).map((g) => { const r = b.w * 0.3, x = b.x + b.nx * b.w * g, y = b.y + b.ny * b.w * g; return `M${n1(x + b.nx * r)} ${n1(y + b.ny * r)}Q${n1(x + b.ny * r * 1.700)} ${n1(y - b.nx * r * 1.700)} ${n1(x - b.nx * r)} ${n1(y - b.ny * r)}` })).join(''),
    guelras: ambos((s) => `M${em(12, -1, s * W(12) * 0.3)}Q${em(15, 0.6 * e, s * W(14) * 0.6)} ${em(12, 0, s * W(12) * 0.94)}`),
    bigodes: ambos((s) => `M${em(1, 0, s * W(1) * 0.8)}Q${em(0, -2 * e, s * 2.600 * e)} ${em(0, -1 * e, s * 4.200 * e)}`),
    olhos: [em(5, 0, W(5) * 0.8), em(5, 0, -W(5) * 0.8)], narinas: `M${em(2, 0, W(2) * 0.36)}h.1M${em(2, 0, -W(2) * 0.36)}h.1`,
  }
}
const KOHAKU = { c: '#fff6e9', s: '#dcc3a4', m: '#e5341b', b: '#e8d3b6' }, SHOWA = { c: '#22242e', s: '#4a4e5e', m: '#f6efe1', m2: '#e8481c', b: '#14151c' }, OGON = { c: '#ffab26', s: '#d97a0b', m: '#ffd577', b: '#e88c12' }, BEKKO = { c: '#fff6e9', s: '#dcc3a4', m: '#262833', b: '#e8d3b6' }
const CARPAS = [
  { ...carpa(41, -2.550, 47, 7.400), ...SHOWA, ms: [[2, 11, 0.1, 0.45], [21, 33, 0.5, 0.42], [42, 52, -0.4, 0.5]], ms2: [[13, 25, -0.35, 0.5], [32, 43, 0.15, 0.62]] },
  { ...carpa(41, -0.45, 48, 7.500, -1), ...KOHAKU, ms: [[3, 12, 0, 0.62], [17, 31, -0.2, 0.72], [37, 48, 0.25, 0.65]] },
  { ...carpa(42, 1.600, 46, 7.200), ...OGON, ms: [[3, 13, 0, 0.42]] },
  { ...carpa(76, -0.1, 50, 8, 1), ...BEKKO, ms: [[14, 23, 0.4, 0.42], [27, 38, -0.4, 0.45], [43, 51, 0.2, 0.5]] },
  { ...carpa(77, 3.050, 50, 8, -1), ...OGON, ms: [[3, 13, 0, 0.42]] },
  { ...carpa(82, 1.200, 48, 7.600), ...KOHAKU, ms: [[3, 11, 0, 0.6], [20, 34, 0.1, 0.7]] }, { ...carpa(82, -1.900, 48, 7.600), ...SHOWA, ms: [[2, 11, 0.1, 0.45], [28, 40, 0.3, 0.5]], ms2: [[14, 26, -0.2, 0.6]] },
]
const Carpa = ({ q, k }) => <g strokeLinejoin="round">
  <path d={q.corpo + q.cauda + q.peito} transform="translate(2.500 4)" fill="#031214" opacity=".42" />
  <path d={q.peito + q.ventre} fill={q.c} stroke={NANQUIM} strokeWidth="1" /><path d={q.raiosPeito} {...fio(q.s, 0.6)} />
  <g {...mexe('balanca', 1.100 + (k % 3) * 0.15, { '--o': q.fim, '--a': '9deg' })}><path d={q.cauda} fill={q.c} stroke={NANQUIM} strokeWidth="1" /><path d={q.raiosCauda} {...fio(q.s, 0.7)} /></g>
  <path d={q.bigodes} {...fio(NANQUIM, 0.9)} /><path d={q.corpo} fill={q.c} stroke={NANQUIM} strokeWidth="1.300" /><path d={q.ms.map((m) => q.mancha(...m)).join('')} fill={q.m} stroke={q.m} strokeWidth="1.200" />{q.m2 && <path d={q.ms2.map((m) => q.mancha(...m)).join('')} fill={q.m2} stroke={q.m2} strokeWidth="1.200" />}
  <path d={q.escamas} {...fio(q.s, 0.6)} opacity=".75" /><path d={q.sombra} fill={q.b} opacity=".4" /><path d={q.dorso} fill={q.b} stroke={q.s} strokeWidth=".9" /><path d={q.guelras} {...fio(q.s, 0.9)} /><path d={q.narinas} {...fio(NANQUIM, 0.7)} />
  <path d={`M${q.olhos[0]}h.1M${q.olhos[1]}h.1`} {...fio(q.c === '#22242e' ? '#ffb02e' : NANQUIM, 2)} /><path d={`M${q.olhos[0]}h.1M${q.olhos[1]}h.1`} {...fio(q.c === '#22242e' ? NANQUIM : '#fff', 0.8)} />
</g>
const Vitoria = ({ x, y, r, g }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${r / 10})`}><path d="M1.500 2.500L10 1.500A10 10 0 1 1 4-9.200z" transform="translate(1.500 2)" fill="#021012" opacity=".5" /><path d="M0 0L9.900-1.500A10 10 0 1 1 4-9.200z" fill="#2f8f4e" stroke={NANQUIM} strokeWidth=".9" strokeLinejoin="round" /><path d="M0 0L-9 2M0 0L-6-7M0 0L-5 8M0 0L3 9M0 0L8 5M0 0L-1-9M0 0L-9-3" {...fio('#7cc96a', 0.6)} /></g>
const Lotus = ({ x, y, e }) => <g transform={`translate(${x} ${y}) scale(${e})`} stroke="#7a1640" strokeWidth=".6">{[[9, 0, '#f58ab0', 10], [8, 20, '#ffc1d5', 7.500], [6, 0, '#ffe9ee', 5]].map(([n, o, c, l]) => vezes(n, (k) => <path key={c + k} transform={`rotate(${o + (k * 360) / n})`} d={`M0 0C${-l * 0.42} ${-l * 0.4} ${-l * 0.3} ${-l * 0.85} 0 ${-l} ${l * 0.3} ${-l * 0.85} ${l * 0.42} ${-l * 0.4} 0 0z`} fill={c} />))}<circle r="1.900" fill="#ffc933" stroke="none" /></g>

// ---- fundo do mar: só a lanterna do peixe-lanterna acesa no escuro, e todo mundo indo na direção dela
const ABISMO = '#0a0713', LUZ = [118, 41]
const neve = vezes(70, (k) => `M${n1(sorte(k, 1) * 160)} ${n1(sorte(k, 2) * 100)}h.1`).join(''), neveNaLuz = vezes(26, (k) => { const a = sorte(k, 3) * 6.28, r = 11 + sorte(k, 4) * 20; return `M${n1(LUZ[0] + Math.cos(a) * r)} ${n1(LUZ[1] + Math.sin(a) * r)}h.1` }).join('')
/** Peixinho que olha para a luz: o giro sai da posição dele. */
const Isca = ({ x, y, e, c = '#125a70', d = '#062b3a' }) => { const v = x > LUZ[0] ? -1 : 1, g = n1((Math.atan2(LUZ[1] - y, Math.abs(LUZ[0] - x)) * 57.3) * 0.7); return <g transform={`translate(${x} ${y}) scale(${v * e} ${e}) rotate(${g})`}><path d="M-1-4.500c1-2.500 3-3.500 5-3.500-.5 1.500-.5 2.700 0 4z" fill={c} stroke={d} strokeWidth=".9" strokeLinejoin="round" /><path d="M9 0C6-6-3-8-10-2L-16-6-14 0l-2 6 6-4C-3 7 6 6 9 0z" fill={c} stroke={d} strokeWidth=".9" strokeLinejoin="round" /><path d="M9 0C6-6-3-8-10-2c7-3 13-2 19 2z" fill="#8ff3ff" /><path d="M1.500-3c-1.200 2-1.200 4.500 0 6.500M-14-3.500l2.500 2M-14 3.500l2.500-2" {...fio(d, 0.8)} /><circle cx="4.700" cy="-1" r="1.700" fill="#eaffff" /><circle cx="5.300" cy="-1" r=".8" fill="#02121c" /></g> }

// ---- tubarão: de lado, abocanhando
const FUNDO_MAR = '#0b1d29'
const GENGIVA_CIMA = [[27, 38.500], [42, 37.800], [58, 40], [78, 44], [96, 51], [111, 60]], GENGIVA_BAIXO = [[33, 74], [44, 77], [58, 77], [76, 73.500], [96, 66.500], [111, 60]]
const DENTE_CIMA = dentes(GENGIVA_CIMA, 11, (t) => 13.500 * (1 - t) ** 0.55 + 1.500 - (t < 0.06 ? 4 : 0), (t) => 8.600 - t * 4, 1, 0.14), DENTE_CIMA2 = dentes(GENGIVA_CIMA, 11, (t) => 9 * (1 - t) ** 0.55 + 1, () => 6, 1, 0.1)
const DENTE_BAIXO = dentes(GENGIVA_BAIXO, 12, (t) => 11 * (1 - t) ** 0.6 + 1.500 - (t < 0.06 ? 3 : 0), (t) => 6.400 - t * 2.600, -1, 0.14), DENTE_BAIXO2 = dentes(GENGIVA_BAIXO, 11, (t) => 7 * (1 - t) ** 0.6 + 1, () => 5, -1, 0.1)
const linha = (p) => 'M' + fita(p, () => 1, 40).map((q) => `${n1(q.x)} ${n1(q.y)}`).join('L')
const DORSO_T = 'M172-26C128-21 84-10 54 5 38 13 25 20 17.500 28 14 32.500 16.500 37.500 23 38.500 34 40 44 37 57 39.200 77 42.500 97 49 112 60 128 64 148 66 172 64z'
const BARRIGA_T = 'M112 60C98 69 74 76.500 56 78 45 78.800 37 77.200 32 73 27 75.500 27 84 33 89.500 52 106 100 118 172 122V64C148 66 128 64 112 60z'

// ---- capivaras
const PELO = '#2c1608'
const Capivara = ({ x, y, e = 1, vira, children }) => <g transform={`translate(${x} ${y}) scale(${vira ? -e : e} ${e})`} strokeLinejoin="round">
  <path d="M-15.500-14.500c-1.500-5 2-8.500 5.500-6.500 2.500 1.500 2.500 4 1.500 6.500z" fill="#6b3f1a" stroke={PELO} strokeWidth="1.300" />
  <path d="M-33 36C-37 14-32-5-18-13-9-17.500 4-17 14-14.800c4 .8 8 1.500 11 3.300 4.500 2.700 6 7 5.500 11.500-.5 6-3.500 9.800-9 10.500-4.500.6-9.500 0-14 2.500-3.500 4-2 14 .5 23z" fill="#b87d43" stroke={PELO} strokeWidth="1.700" />
  <path d="M-33 36c-1.500-9-1.500-16 .5-22C-27 22-14 24-3 19c4.500-2 7-4 10.500-6C4 17 5.500 27 8 36z" fill="#93602d" /><path d="M16-14.300c3.500.6 6.500 1.300 9 2.800 4.500 2.700 6 7 5.500 11.500-.5 6-3.500 9.800-9 10.500-2 .3-4 .3-6 .4 5-6 6-17.500.5-25.200z" fill="#7a4a20" />
  <path d="M-8.500-13.500c-2-5.500 1.500-9.500 5.500-7.800 3 1.300 3.300 4.300 2 7.300z" fill="#93602d" stroke={PELO} strokeWidth="1.300" /><path d="M-6-14.500c-.7-3 .8-5 3-4.300" {...fio('#5a3414', 1.300)} />
  <path d="M27.300-7.500c-1.800-.6-3.300.3-3.300 1.900 1.200.7 2.500.6 3.500-.1z" fill={PELO} /><path d="M29.500 3.500c-3 .4-5.500-.4-7-2-1.500 2.600-4.500 3.800-8.500 3" {...fio(PELO, 1.300)} /><path d="M19-3.500h.1M20.500-.8h.1M17.500-.8h.1" {...fio('#4a2a10', 1)} />
  <path d="M-3.500-6.500c2.800-1.800 6.800-1.800 9.500 0" {...fio(PELO, 1.700)} /><path d="M-2-6.200c.8 3.400 5.700 3.400 6.500 0z" fill={PELO} /><path d="M2.300-5.200h.1" {...fio('#fff', 1)} /><path d="M-2.500-2c2 1.200 4.500 1.200 6.500.2" {...fio('#8a5426', 0.9)} />
  <path d="M-22-4c-2 1.600-3.400 3.400-4.200 5.400M-18-1c-2 1.500-3.300 3.200-4 5M-25 4c-1.500 1.700-2.500 3.700-3 5.700M-13 6c-1.700 1.200-2.900 2.600-3.600 4.200M-9 8.500c-1.500 1-2.600 2.300-3.300 3.700M-5 14c-1.500 1-2.500 2.200-3.200 3.500M-24 18c-1 1.700-1.600 3.500-1.700 5.300M-20 20c-1 1.700-1.500 3.400-1.600 5.200" {...fio('#7f4f22', 1)} />{children}
</g>
const VAPOR = area(fita([[0, 16], [-3, 9], [2.500, 2], [-2.500, -6], [1.500, -14], [-0.5, -20]], (t) => 2.300 * Math.sin(Math.PI * t) ** 0.8, 40), -1, 1)
const Fumaca = ({ x, y, e = 1, d }) => <g transform={`translate(${x} ${y}) scale(${e})`} opacity=".32"><path d={VAPOR} fill="#e6f7f0" {...mexe('sobe', 6, { '--y': '-22px', '--x': '3px', '--d': `${d}s` })} /></g>
const Ondinha = ({ x, y, l }) => <path d={`M${x - l} ${y}c${l * 0.4} ${l * 0.16} ${l * 1.600} ${l * 0.16} ${l * 2} 0M${x - l * 0.72} ${y + 3.400}c${l * 0.4} ${l * 0.1} ${l * 1.040} ${l * 0.1} ${l * 1.440} 0`} {...fio('#e6fbf4', 1.300)} />

export const agua = {
  carpas: () => <>
    <rect width="160" height="100" fill="#0c3a3b" /><g fill="none" stroke="#17575a" strokeWidth="1.600">{[14, 27, 55, 68, 82].map((r) => <circle key={r} cx={CX} cy={CY} r={r} />)}</g><circle cx={CX} cy={CY} r="29" fill="#092e30" />
    <g {...mexe('gira', 80, { '--o': '80px 46px' })}>{CARPAS.map((q, k) => <Carpa key={k} q={q} k={k} />)}</g>
    <Vitoria x={6} y={9} r={16} g={-40} /><Vitoria x={29} y={-3} r={9} g={90} /><Vitoria x={154} y={93} r={17} g={150} /><Vitoria x={133} y={102} r={9} g={210} /><Vitoria x={156} y={6} r={9} g={60} /><Vitoria x={3} y={91} r={8} g={0} /><Lotus x={11} y={12} e={0.9} /><Lotus x={148} y={89} e={1} />
  </>,

  oceano: (i) => <>
    <defs><radialGradient id={i} gradientUnits="userSpaceOnUse" cx={LUZ[0]} cy={LUZ[1]} r="112"><stop offset="0" stopColor="#2aa3ae" /><stop offset=".14" stopColor="#126a7d" /><stop offset=".4" stopColor="#073044" /><stop offset=".72" stopColor="#03141f" /><stop offset="1" stopColor="#01070d" /></radialGradient><radialGradient id={i + 'l'}><stop offset="0" stopColor="#f6ffe2" /><stop offset=".22" stopColor="#c8ffd8" stopOpacity=".8" /><stop offset=".5" stopColor="#7ff0d8" stopOpacity=".28" /><stop offset="1" stopColor="#4fe0d0" stopOpacity="0" /></radialGradient>
      {/* a haste some no escuro */}<linearGradient id={i + 'h'} gradientUnits="userSpaceOnUse" x1="126" y1="0" x2="157" y2="0"><stop offset="0" stopColor="#0f4c57" /><stop offset=".45" stopColor="#0b3a45" /><stop offset="1" stopColor="#0b3a45" stopOpacity="0" /></linearGradient><linearGradient id={i + 'n'} gradientUnits="userSpaceOnUse" x1="126" y1="0" x2="152" y2="0"><stop offset="0" stopColor={ABISMO} /><stop offset="1" stopColor={ABISMO} stopOpacity="0" /></linearGradient></defs>
    <rect width="160" height="100" fill={`url(#${i})`} /><path d={neve} {...fio('#9fdcd8', 0.8)} opacity=".4" />
    <path d="M0 86c12-6 22-1 34-4s28-5 46 0 34-6 48-3 22 5 32 1v20H0z" fill="#04202c" /><path d="M92 81.500c12-3.200 25-4.700 36-2.500 9 1.800 17 3.300 25 2.200-9 2.400-17 1.200-26-.4-11-2-23-1-35 .7z" fill="#2f8c94" />
    <path d="M12 90c-3-10 3-14-1-25M19 90c4-8-1-12 3-21M40 90c-4-7 1-11-2-18M146 90c4-9-2-13 2-23M153 91c-3-8 2-11-1-19" {...fio('#031a25', 3.2)} /><path d="M0 93c14-7 26-1 40-4s30-5 50 0 44 1 70-4v20H0z" fill="#010a11" />
    <g {...mexe('vai', 5, { '--x': '5px', '--y': '-1.5px' })}><Isca x={41} y={42} e={1} /><Isca x={24} y={53} e={0.78} /><Isca x={42} y={60} e={0.68} /><Isca x={15} y={35} e={0.6} /><Isca x={36} y={27} e={0.6} /><Isca x={22} y={72} e={0.55} /></g><g {...mexe('vai', 4.200, { '--x': '-3px', '--y': '-2px' })}><Isca x={148} y={59} e={0.8} c="#07384a" /><Isca x={134} y={72} e={0.66} c="#07384a" /></g>
    <g {...mexe('balanca', 3.600, { '--o': '158px 30px', '--a': '2.5deg' })}><circle cx={LUZ[0]} cy={LUZ[1]} r="34" fill={`url(#${i}l)`} {...mexe('respira', 1.800, { '--o': `${LUZ[0]}px ${LUZ[1]}px`, '--e': '1.15' })} /><path d={neveNaLuz} {...fio('#eafff0', 1)} opacity=".7" />
      <g transform="translate(-3)"><path d="M121 32C120.500 20 131 14.500 141 18 149 21 154 28 157 38" {...fio(`url(#${i}n)`, 4.6)} /><path d="M121 32C120.500 20 131 14.500 141 18 149 21 154 28 157 38" {...fio(`url(#${i}h)`, 2.6)} /><path d="M122.600 23.500l-2.600-1.300M128 18.200l-1.400-2.600M135.500 16.700l.3-2.900" {...fio('#0d434e', 1.1)} />
      <path d="M116.500 49.500c-1.500 4-4.500 5-4 9.500M120 51.500c-.5 4 1 5.500-.3 10M123.500 51c1.300 3.500 3 4.500 2.500 9M126.500 48.500c2 2.500 4 3 4.500 6.500" {...fio('#a8f5cc', 1.2)} /><path d="M112.500 59h.1M119.700 61.500h.1M126 60h.1M131 55h.1" {...fio('#f6ffe2', 2.2)} />
      <path d="M121 30.500c7.500 2.500 10.500 10 7 16.300-3.200 5.700-10.800 5.700-14 0-3.500-6.300-.5-13.800 7-16.300z" fill="#fbffe8" /><path d="M128.600 40c1 6-2.500 10.500-7.600 10.800-3 .2-5.600-1.200-7-3.700 5.500 1.500 11.500-1 14.600-7.100z" fill="#c9f7c0" /><path d="M121 30.500c7.500 2.500 10.500 10 7 16.300-3.200 5.700-10.800 5.700-14 0-3.500-6.300-.5-13.800 7-16.300z" fill="none" stroke="#8be8b8" strokeWidth="1.500" /><path d="M116 41c.2-2.800 1.500-5 3.700-6.300" {...fio('#fff', 1.6)} /><path d="M118.300 31.500c1.700-1.300 3.700-1.300 5.400 0" {...fio('#0d434e', 2.4)} /></g></g>
  </>,

  tubarao: () => <>
    <rect width="160" height="100" fill="#0d7ea3" /><path d="M0 0h160v14C120 20 60 10 0 22z" fill="#35b3c9" /><path d="M8 0h16L4 60h-14zM38 0h10L30 70H16zM66 0h8L62 40h-8z" fill="#5fd0dc" opacity=".35" /><path d="M0 74c30-8 60 4 90 0s50-4 70 0v28H0z" fill="#0a5a80" />
    <g {...mexe('vai', 0.9, { '--x': '-3px', '--y': '1px' })} stroke={FUNDO_MAR} strokeWidth=".9" strokeLinejoin="round">{[[12, 50, 1], [5, 61, 0.8], [19, 64, 0.75], [7, 42, 0.65]].map(([x, y, e]) => <g key={y} transform={`translate(${x} ${y}) scale(${e})`}><path d="M-7 0C-4-5 3-5 6-1l5-4-1.500 5L11 4.500 6 1.200C3 5-4 5-7 0z" fill="#ffb52e" /><path d="M-1-3.500c1.500 2 1.500 5 0 7" fill="none" /><circle cx="-3.800" cy="-.8" r="1" fill={FUNDO_MAR} stroke="none" /></g>)}</g>
    {/* céu da boca, garganta e língua */}<path d="M28 37C50 46 52 64 33 75 56 82 96 74 114 60 98 46 58 34 28 37z" fill="#8a1428" /><path d="M54 42c16 6 34 11 58 18-22 9-40 14-58 15 6-11 6-22 0-33z" fill="#4d0815" /><path d="M46 76c10-8 30-14 62-15-18 12-40 18-62 15z" fill="#d8475d" />
    <g transform="translate(5 1)"><path d={junta(DENTE_CIMA2, 'd') + junta(DENTE_BAIXO2, 'd')} fill="#b9aaa4" stroke={FUNDO_MAR} strokeWidth=".7" /></g>
    {/* queixo e barriga */}<g {...mexe('balanca', 2.200, { '--o': '112px 60px', '--a': '1.8deg' })}><path d={linha(GENGIVA_BAIXO)} {...fio(FUNDO_MAR, 7.500)} /><path d={linha(GENGIVA_BAIXO)} {...fio('#f07f8e', 5)} /><path d={junta(DENTE_BAIXO, 'd')} fill="#fffdf5" stroke={FUNDO_MAR} strokeWidth="1" strokeLinejoin="round" /><path d={junta(DENTE_BAIXO, 'luz')} fill="#cfd8d6" />
      <path d={BARRIGA_T} fill="#eef3f0" stroke={FUNDO_MAR} strokeWidth="2" strokeLinejoin="round" /><path d="M30 80c0 4 1 7 3 9.500 19 16.500 67 28.500 139 32.500v-22C110 104 60 98 30 80z" fill="#b7c9cf" /><path d="M36 82c4 3 8 5 13 7M44 81.500c4 2.500 8 4 13 5" {...fio('#8fa6af', 1.200)} /></g>
    {/* cabeça */}<g {...mexe('balanca', 2.200, { '--o': '172px 62px', '--a': '-.9deg' })}><path d={linha(GENGIVA_CIMA)} {...fio(FUNDO_MAR, 7.500)} /><path d={linha(GENGIVA_CIMA)} {...fio('#f07f8e', 5)} /><path d={junta(DENTE_CIMA, 'd')} fill="#fffdf5" stroke={FUNDO_MAR} strokeWidth="1" strokeLinejoin="round" /><path d={junta(DENTE_CIMA, 'luz')} fill="#cfd8d6" />
      <path d={DORSO_T} fill="#53707f" stroke={FUNDO_MAR} strokeWidth="2" strokeLinejoin="round" /><path d="M172-26C128-21 84-10 54 5 38 13 25 20 17.500 28c10-4 24-8 40-13C90 5 130 0 172 0z" fill="#7f9dab" /><path d="M17 35c13-3.500 31-5 45-3 20 3 38 8 51 15l7-3.500 3 7.500 9-5 4 7.500 9.500-4.500 5 7 18-3.500V64c-20 2-44 0-60-4C97 49 77 42.500 57 39.200 44 37 34 40 23 38.500 20 38 18 37 17 35z" fill="#eef3f0" />
      <path d="M31 27.500c2.500-1.200 5-1 6.500.6M27 32.500h.1M33 32.800h.1M40 31.300h.1M46 28.500h.1M41 26h.1M52 31.200h.1M49 25h.1M58 28h.1M36 23.500h.1" {...fio(FUNDO_MAR, 1.500)} /><path d="M62 11l9 9M67 9l8 9M73 7.500l6 8" {...fio('#3b5463', 1.500)} />
      <path d="M109 27c3-6 14-8 21-2 2 6-3 11-10 11-6 0-10-4-11-9z" fill="#3b5463" /><circle cx="119.500" cy="28.500" r="5.600" fill="#070d12" stroke={FUNDO_MAR} strokeWidth="1" /><circle cx="117.700" cy="26.800" r="1.700" fill="#fff" /><path d="M121.500 32.500c1.700-.8 2.700-2 3-3.600" {...fio('#5d7c8c', 1)} /><path d="M108 25.500c5-6 15-8 23-1" {...fio(FUNDO_MAR, 2.600)} /></g>
    <path d="M115.500 58.500L124 56h48v17c-20 1-40-1-55-10z" fill="#eef3f0" /><path d="M172 40v24c-6-1-12-6-14-12z" fill="#53707f" /><path d="M112 60c4 1.500 7 4 9 7" {...fio(FUNDO_MAR, 2)} /><path d="M134 45c5 8 5 20-1 31M141 43c5 9 5 23-1 35M148 42c5 9 5 25-1 37M155 42c5 9 5 25-1 38" {...fio(FUNDO_MAR, 2)} />
    {[[48, 30, 0], [52, 60, -2], [22, 84, -1], [40, 56, -3.200], [10, 78, -2.600]].map(([x, y, d]) => <circle key={x} cx={x} cy={y} r={1.200 + (x % 3) * 0.5} fill="#dff8fb" fillOpacity=".4" stroke="#eafcff" strokeWidth=".8" {...mexe('sobe', 4, { '--y': '-40px', '--d': `${d}s` })} />)}
  </>,

  capivaras: () => <>
    <rect width="160" height="100" fill="#173a35" /><path d="M0 44L10 18l8 14L30 6l12 26 8-12 12 22zM100 44l10-22 8 10L132 4l12 26 8-12 12 26z" fill="#0f2b28" /><path d="M0 44L10 18l3 5-8 21zM30 6l4 8-10 30H14zM132 4l4 8-8 32h-10z" fill="#23524a" />
    {camadas(2, 36, 60).map(({ c, ks, copias }) => <g key={c} fill="#eef8f4" {...mexe('passa', 9 + c * 4, { '--y': '60px' })}>{copias.map((dy) => ks.map((k) => <circle key={`${dy}${k}`} cx={n1(sorte(k, 5) * 160)} cy={n1(sorte(k, 6) * 60 + dy)} r={n1(0.5 + sorte(k, 7) * 0.8)} />))}</g>)}
    <g stroke="#1a211f" strokeWidth="1.500" strokeLinejoin="round"><path d="M-4 56c-1-13 12-19 24-13 6-7 18-6 22 4 8-4 16 0 18 9z" fill="#7b8580" /><path d="M100 56c1-11 11-14 18-8 6-8 20-8 24 0 8-6 22-2 22 8z" fill="#7b8580" /><path d="M56 56c1-9 11-12 17-6 6-6 16-4 18 1 6-3 12-1 14 5z" fill="#66706b" /></g><path d="M3 46c3-4 8-6 13-4.500M28 43.500c3-2.500 7-1.500 9 1.500M122 46.500c4-3.500 9-4 13-.5M105 49c2-2 5-2.500 7-1.500M61 49c2-1.500 4.500-1.500 6 0M80 47.500c2-1.300 4.500-1 6 .5" {...fio('#c9d2cc', 1.500)} />
    <path d="M0 52h160v50H0z" fill="#7cc9c0" />
    <Capivara x={104} y={40} e={0.44} vira /><path d="M84 53h38v7H84z" fill="#7cc9c0" /><path d="M0 52c20 5 34-1 54 2s40-2 58 0 30 2 48-2" {...fio('#e6fbf4', 1.700)} /><Ondinha x={106} y={54} l={16} />
    <Capivara x={33} y={54} e={0.9}><g transform="translate(-13 -20.500)" strokeLinejoin="round"><circle r="6.500" fill="#ff9a1c" stroke={PELO} strokeWidth="1.300" /><path d="M-5.200 3.500C-3 6 2 6.500 5 3.500 3 5.300-2 5.500-5.200 3.500z" fill="#d96f08" /><path d="M-3.500-2.500c.6-1.500 1.800-2.300 3.300-2.500" {...fio('#ffe0a0', 1.400)} /><path d="M2.500 1h.1M0 2.800h.1M4 -1.500h.1" {...fio('#d96f08', 0.9)} /><path d="M0-6.200c.8-3 3.700-4.500 6.700-3.500-.8 3-3.500 4.500-6.700 3.500zM0-6.200c1.500-1 3-1.800 4.500-2.200" fill="#3f9a3c" stroke={PELO} strokeWidth=".9" /></g></Capivara>
    <Capivara x={128} y={59} e={0.96} vira><g transform="translate(-12 -19.500) scale(.6)" strokeLinejoin="round"><path d="M-2 4.500V9M3.500 4.500V9M-4.500 9h4M1 9h4" {...fio('#d9701a', 1.600)} /><path d="M-19-5l8 1C-9-9-4-11 1-11.500c1-5 5-7.500 9-6.500 4 1 5.500 4.500 5 8C14.500-1 8 6 0 6c-6 0-10-3-11.500-7z" fill="#ffd23a" stroke={PELO} strokeWidth="2" /><path d="M-9-5C-7-8 0-9 4-6 3 0-4 2-9-1.500z" fill="#e9a91c" stroke={PELO} strokeWidth="1.500" /><path d="M15-12.500l6 1.800-6 2.200z" fill="#f07a1a" stroke={PELO} strokeWidth="1.500" /><path d="M10.500-12.800h.1" {...fio(PELO, 2.700)} /></g></Capivara>
    <path d="M-2 84c22 5 40 4 78 0s60 6 86 2v18H-2z" fill="#57ada8" /><path d="M-2 84c22 5 40 4 78 0s60 6 86 2" {...fio('#e6fbf4', 1.500)} /><Ondinha x={20} y={82} l={21} /><Ondinha x={143} y={87} l={22} /><path d="M30 93c10 2 20 2 30 0M108 95c9 2 18 2 27 0" {...fio('#e6fbf4', 1.300)} />
    {[[60, 50, 0.9, 0], [72, 60, 1.1, -2.4], [90, 56, 1, -1.2], [101, 72, 0.9, -3.6], [64, 76, 1, -4.8]].map(([x, y, e, d]) => <Fumaca key={x} x={x} y={y} e={e} d={d} />)}
  </>,
}
