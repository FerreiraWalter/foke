// Fundos de bicho. O boneco faz parte da cena: é o corpo da mariposa, está na boca do tubarão,
// na frente da cara da onça. A cabeça dele fica em (80, 46) e tapa uns 45 de largura.
import { area, fio, fita, lado, mexe, n1, sorte, vezes } from './traco.js'

const TINTA = '#140a08'
const Espelhado = ({ children }) => <>{children}<g transform="translate(160) scale(-1 1)">{children}</g></>
const polar = (x, y, r, a) => `${n1(x + Math.cos(a) * r)} ${n1(y + Math.sin(a) * r)}`

// ---- onça: a cara inteira atrás do boneco, com um olho de cada lado
const CARA = 'M80-10h26c5-10 26-10 33 8 3 8 2 14 6 24 6 18 4 40-6 56l-14 26H80z'
const malhas = [[], [], []]
{
  const postas = []
  for (let k = 0; k < 900 && postas.length < 62; k++) {
    const x = 80 + sorte(k, 1) * 66, y = -8 + sorte(k, 2) * 108, d = Math.hypot(x - 80, (y - 40) * 0.8)
    const r = 1.300 + d * 0.052
    const noOlho = ((x - 117) / 20) ** 2 + ((y - 36) / 14) ** 2 < 1, noFocinho = x < 106 && y > 46
    if (noOlho || noFocinho || postas.some((o) => Math.hypot(o[0] - x, o[1] - y) < (o[2] + r) * 1.420)) continue
    postas.push([x, y, r])
    const g = r < 2.700 ? 0 : r < 4 ? 1 : 2
    if (!g) malhas[0].push(`M${n1(x)} ${n1(y)}l${n1(0.8 + r * 0.5)} ${n1(-0.6 - r * 0.3)}`)
    else {
      const n = g + 2
      vezes(n, (j) => { const a = (j / n) * 6.283 + sorte(k, 3) * 6, b = a + (6.283 / n) * (0.5 + sorte(k, j + 4) * 0.22), R = r * (0.72 + sorte(k, j + 9) * 0.16); malhas[g].push(`M${polar(x, y, R, a)}A${n1(R)} ${n1(R)} 0 0 1 ${polar(x, y, R, b)}`) })
      if (g === 2 && sorte(k, 20) > 0.35) malhas[1].push(`M${n1(x)} ${n1(y)}l.7 .5`)
    }
  }
}
const OLHO = 'M-15 6C-9-5 2-12 16-8 14 2 6 9-3 9-8 9-12 8-15 6z'
const OlhoDeOnca = ({ d }) => <g transform="translate(117 35)">
  <path d="M-15 6c-6 5-9 12-11 20 6-5 10-10 15-17z" fill={TINTA} /><path d={OLHO} fill={TINTA} stroke={TINTA} strokeWidth="5" strokeLinejoin="round" />
  <g {...mexe('pisca', 5.500, { '--d': d })}><path d={OLHO} fill="#e9f06a" /><path d="M-15 6C-9-5 2-12 16-8 6-6-4-1-15 6z" fill="#7d8f1a" />
    <g {...mexe('vai', 3.200, { '--x': '-3px' })}><circle cx="1.500" cy="-.5" r="5.200" fill={TINTA} /><circle cx="3.500" cy="-3" r="1.500" fill="#fff" /></g></g>
</g>
const FolhaMato = ({ x, y, g, e = 1, c }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><path d="M0 0c-14-10-16-30 0-48C16-30 14-10 0 0z" fill={c} /><path d="M0-2v-40M0-10l-7-7M0-10l7-7M0-20l-8-8M0-20l8-8M0-30l-6-6M0-30l6-6" {...fio('#0a2414', 1.200)} /></g>

// ---- mariposa: o boneco é o corpo, as asas saem das costas
const ASA = 'M0 45C8 22 30 0 64-5c9-1 15 3 13 9-3 5 0 9-4 15 0 6-5 8-6 14-6 14-26 24-44 25C12 58 4 54 0 52z'
const ASA2 = 'M0 50c20 3 42 4 54 14 8 7 7 16 3 22-1 8-8 10-13 14C28 106 8 92 0 72z'
const nervuras = vezes(11, (k) => { const a = -0.98 + k * 0.215; return `M0 50L${polar(0, 50, 96, a)}` }).join('')
const Camadas = ({ d, id, cores, py }) => <><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={cores[0]} stroke={TINTA} strokeWidth="1.600" strokeLinejoin="round" /><g clipPath={`url(#${id})`}>{cores.slice(1).map((c, k) => { const e = [0.94, 0.86, 0.82, 0.6, 0.55][k]; return <path key={k} d={d} transform={`translate(0 ${py * (1 - e)}) scale(${e})`} fill={c} /> })}<path d={nervuras} stroke={TINTA} strokeWidth=".7" opacity=".55" /></g></>
const Ocelo = ({ x, y, e }) => <g transform={`translate(${x} ${y}) scale(${e})`}><circle r="11" fill={TINTA} /><circle r="9.500" fill="#f4dfae" /><circle r="7.600" fill="#c23a1a" /><circle r="6" fill={TINTA} /><circle cx=".6" cy=".6" r="3.600" fill="#2f7f8c" /><path d="M-4-2.500A4.600 4.600 0 0 1 1-4.500" {...fio('#fff', 1.400)} /></g>
const pentes = vezes(13, (k) => { const t = k / 12, x = 3 + t * 27, y = 27 - Math.sin(t * 1.800) * 22; return `M${n1(x)} ${n1(y)}l${n1(-3.500 + t)} ${n1(-4.500 + t * 3)}M${n1(x)} ${n1(y)}l${n1(4.200 - t * 2)} ${n1(-0.6 + t * 1.600)}` }).join('')
const Asa = ({ id }) => <g {...mexe('respira', 2.400, { '--e': '.8 1' })}>
  <Camadas d={ASA2} id={id + 'b'} py={60} cores={['#2b1410', '#e8b64a', '#8a2f17', '#d9622b', '#f0c98a', '#a83c1c']} /><Ocelo x={35} y={78} e={0.8} />
  <Camadas d={ASA} id={id + 'a'} py={50} cores={['#2b1410', '#f1dcae', '#7a2814', '#b9481f', '#e9a03a', '#8f3015']} />
  <path d="M10 46c12-14 30-28 60-34M8 52c18 4 36-2 54-18" {...fio('#f1dcae', 1.500)} strokeDasharray="1 3.200" /><Ocelo x={43} y={27} e={1.050} />
</g>

// ---- pavão: o leque inteiro abre atrás do boneco
const leque = [98, 80, 62, 45, 30].flatMap((r, f) => { const e = 0.72 + r / 150, n = Math.round((r * 4.100) / (12.500 * e)); return vezes(n, (k) => ({ r, f, e: n1(e * 10) / 10, a: n1(-116 + (232 * (k + (f % 2) * 0.5)) / (n - 0.5)) })) })
const Pena = ({ id }) => <g id={id}><path d="M0 14C-10 4-11-9 0-17 11-9 10 4 0 14z" fill="#0d6b45" stroke="#04211c" strokeWidth="1" /><path d="M0 12V-15M0 6l-6-5M0 6l6-5M0 1l-7.500-6M0 1l7.500-6M-3-11l-4-1M3-11l4-1" {...fio('#38b56b', 0.9)} /><ellipse cy="-5" rx="6.800" ry="7.800" fill="#e2b13a" /><ellipse cy="-4.700" rx="5.500" ry="6.300" fill="#8a4a16" /><ellipse cy="-4.200" rx="4.500" ry="5" fill="#1cc2cf" /><path d="M0 .6C-4-1-3.900-6.500-1.700-6.500-.7-6.500 0-5.600 0-4.900 0-5.600.7-6.500 1.700-6.500 3.900-6.500 4-1 0 .6z" fill="#1a1470" /></g>

// ---- gatos: um monte de olhos no escuro. [x, y, tamanho, cor, giro], de trás para a frente, com espaço para nenhuma orelha tapar um olho
const GATO = 'M-13.5 13.5C-19.5 6-19-4-17-10L-19-25-7-16.5Q0-19 7-16.5L19-25 17-10C19-4 19.5 6 13.5 13.5 8.5 18.5-8.5 18.5-13.5 13.5z', PEITO = 'M-12 8C-21 19-25 32-27 54V170H27V54C25 32 21 19 12 8z'
const GATOS = [
  [12, 5, 0.5, '#8ec63f', -4], [38, 3, 0.52, '#ffc21a', 5], [65, 6, 0.5, '#7fd0d8', 0], [95, 4, 0.52, '#ffc21a', -6], [122, 5, 0.52, '#f08a24', 4], [148, 4, 0.5, '#8ec63f', 0],
  [-3, 23, 0.7, '#f08a24', 6], [25, 20, 0.7, '#ffd84a', -5], [54, 21, 0.68, '#a4d65e', 4], [80, 18, 0.62, '#f08a24', 0], [107, 21, 0.68, '#ffd84a', 5], [135, 20, 0.7, '#7fd0d8', -4], [163, 23, 0.7, '#ffc21a', 0],
  [7, 49, 0.95, '#a4d65e', -6], [40, 47, 0.92, '#ffb01f', 5], [120, 47, 0.92, '#a4d65e', -5], [153, 49, 0.95, '#ffb01f', 6],
  [24, 81, 1.14, '#7fd0d8', -3], [136, 81, 1.14, '#ffd84a', 3],
]
const fila = (k) => (k < 6 ? 0 : k < 13 ? 1 : k < 17 ? 2 : 3)
const Olho = ({ s, c, larg }) => <g transform={`translate(${s * 7.8})`}><g transform={`scale(${s} 1)`}><path d="M-6.200 2.800C-5-3.200.4-6.600 6-4.600 7.800.6 4.600 5.800-.6 5.600-3.200 5.500-5.300 4.600-6.200 2.800z" fill={c} stroke="#000" strokeWidth="1.200" strokeLinejoin="round" /><path d="M-6.200 2.800C-5-3.200.4-6.600 6-4.600c.4 1 .6 2 .5 3C2.500-3.600-2.700-2.200-6.200 2.800z" fill="#000" opacity=".28" /><path d="M-3.700 4.200C-1.500 5.200 2.500 5 4.700 1.800" {...fio('#fff', 0.8)} opacity=".45" /></g><path d={`M0-5C${larg}-2 ${larg} 2 0 5 ${-larg} 2 ${-larg}-2 0-5z`} transform={`translate(${s * 0.4})`} fill="#050507" /><circle cx={s * 0.4 - 1.700} cy="-2.200" r="1.050" fill="#fff" /></g>

// ---- polvo: vermelhão no papel, como gravura
const NANQUIM = '#16243f'
const braco = (pts, w) => { const f = fita(pts, (t) => w * (1 - t) ** 0.75 + 0.9, 80); return { f, vent: f.filter((_, k) => k > 6 && k < 74 && k % (k < 40 ? 6 : 5) === 0).map((q) => [...lado(q, 0.5).split(' '), n1(q.w * 0.36)]) } }
const BRACOS = [
  [[[88, 40], [108, 44], [128, 34], [136, 16], [124, 4], [112, 11], [118, 20]], 8, '5s', '88px 40px'],
  [[[72, 40], [50, 48], [30, 40], [20, 22], [30, 6], [44, 8], [44, 20], [36, 21]], 8, '6s', '72px 40px'],
  [[[92, 56], [112, 66], [136, 62], [150, 44], [146, 28], [134, 32], [138, 41]], 9.500, '7s', '92px 56px'],
  [[[68, 58], [46, 72], [22, 68], [8, 52], [12, 36], [23, 40], [19, 49]], 9.500, '5.600s', '68px 58px'],
  [[[88, 74], [108, 88], [132, 90], [150, 78], [146, 66], [136, 71]], 10, '6.400s', '88px 74px'],
  [[[70, 76], [52, 92], [30, 96], [10, 86], [6, 74], [17, 74]], 10, '5.200s', '70px 76px'],
].map(([p, w, t, o]) => ({ ...braco(p, w), t: parseFloat(t), o }))
const escama = (() => { let d = ''; for (let l = 0; l < 6; l++) for (let c = -1; c < 11; c++) { const x = c * 16 + (l % 2) * 8, y = 62 + l * 8; for (const r of [8, 5.400, 2.800]) d += `M${x - r} ${y}a${r} ${r} 0 0 1 ${r * 2} 0` } return d })()

export const bichos = {
  onca: (i) => <>
    <defs><linearGradient id={i} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7b23c" /><stop offset=".55" stopColor="#ee9422" /><stop offset="1" stopColor="#b9570f" /></linearGradient></defs>
    <rect width="160" height="100" fill="#06180e" />{[[4, 60, -30, 1.200, '#14512c'], [22, 30, -50, 1, '#1d6b38'], [2, 104, 20, 1.100, '#1d6b38'], [156, 60, 30, 1.200, '#14512c'], [138, 30, 50, 1, '#1d6b38'], [158, 104, -20, 1.100, '#1d6b38']].map((f, k) => <FolhaMato key={k} x={f[0]} y={f[1]} g={f[2]} e={f[3]} c={f[4]} />)}
    <Espelhado><path d={CARA} fill={`url(#${i})`} stroke={TINTA} strokeWidth="2" /><path d="M113-6c5-6 16-4 20 7-2 6-6 8-9 9-5-6-9-11-11-16z" fill={TINTA} /><path d="M100 24c8-10 22-12 32-4-10 0-22 2-32 10zM106 50c10 4 22 3 30-6-2 16-14 26-30 26z" fill="#ffe6ae" /></Espelhado>
    <path d="M80 44c22 0 34 12 34 30s-14 34-34 34-34-16-34-34 12-30 34-30z" fill="#fff0cd" />
    <Espelhado><path d={malhas[0].join('')} {...fio(TINTA, 2.600)} /><path d={malhas[1].join('')} {...fio(TINTA, 2.200)} /><path d={malhas[2].join('')} {...fio(TINTA, 3.400)} />
      <path d="M104 66h.1M109 72h.1M103 76h.1M110 80h.1" {...fio(TINTA, 2)} /></Espelhado>
    <OlhoDeOnca d="0s" /><g transform="translate(160) scale(-1 1)"><OlhoDeOnca d="0s" /></g>
    <Espelhado><path d="M106 66c14-2 30-4 48-12M107 72c16 1 32 2 50 0M106 78c14 4 26 8 40 16" {...fio('#fffaf0', 1.100)} /></Espelhado>
  </>,

  mariposa: (i) => <>
    <rect width="160" height="100" fill="#0e1a1c" /><circle cx="80" cy="40" r="64" fill="#14282a" /><circle cx="80" cy="40" r="47" fill="#1c3a3a" /><circle cx="80" cy="40" r="31" fill="#d8e3c4" />
    <g transform="translate(80)"><Asa id={i + 'd'} /><g transform="scale(-1 1)"><Asa id={i + 'e'} /></g>
      {[1, -1].map((s) => <g key={s} transform={`scale(${s} 1)`}><g {...mexe('balanca', 2.400, { '--o': '3px 27px', '--a': '2deg' })}><path d="M3 28C6 14 16 4 31 6" {...fio(TINTA, 2.200)} /><path d={pentes} {...fio(TINTA, 1.100)} /></g></g>)}</g>
  </>,

  pavao: (i) => <>
    <defs><Pena id={i + 'p'} /></defs><rect width="160" height="100" fill="#04211c" />
    {[0, 1, 2, 3, 4].map((f) => <g key={f} {...mexe('balanca', 3.500 + f * 0.6, { '--o': '80px 66px', '--a': `${1.200 + f * 0.5}deg`, '--d': `${-f}s` })}>{leque.filter((q) => q.f === f).map((q) => <use key={q.a} href={`#${i}p`} transform={`translate(80 66) rotate(${q.a}) translate(0 ${-q.r}) scale(${q.e})`} />)}</g>)}
    <circle cx="80" cy="60" r="27" fill="#1430a8" />
    <g {...mexe('balanca', 1.800, { '--o': '80px 32px', '--a': '3deg' })}>{[-34, -17, 0, 17, 34].map((a) => <g key={a} transform={`translate(80 32) rotate(${a})`}><path d="M0 0v-20" {...fio('#0a1a6b', 1.300)} /><path d="M0-17c-4-3-4-8 0-12 4 4 4 9 0 12z" fill="#2f6bff" stroke="#0a1a6b" strokeWidth="1" /><circle cy="-22" r="1.500" fill="#1cc2cf" /></g>)}</g>
  </>,

  gatos: () => <>
    <rect width="160" height="100" fill="#050507" />
    {GATOS.map(([x, y, e, c, g], k) => { const f = fila(k); return <g key={k} transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`} strokeLinejoin="round"><path d={PEITO} fill={['#0c0c11', '#111117', '#17171d', '#1e1e27'][f]} stroke={['#17171e', '#1f1f27', '#292933', '#3b3b49'][f]} strokeWidth=".8" /><path d={GATO} fill={['#0f0f14', '#15151b', '#1b1b22', '#24242e'][f]} stroke={['#1c1c24', '#26262f', '#30303b', '#444455'][f]} strokeWidth=".8" /><path d="M-17.500-21.500l2.800 9 5-3.600zM17.500-21.500l-2.800 9-5-3.600z" fill="#3a262b" />
      <path d="M-2 7.800h4L0 10z" fill="#8a525c" /><path d="M0 10v1.400c-.8 1.400-2.600 1.500-3.700.5M0 11.400c.8 1.400 2.600 1.500 3.700.5" {...fio('#4a4a58', 0.7)} /><path d="M-7.500 9.500L-20 7.500M-7.500 11L-20 12.500M7.500 9.500L20 7.500M7.500 11L20 12.500" {...fio('#5c5c6c', 0.6)} />
      <g {...mexe('pisca', n1(3.5 + sorte(k, 3) * 5), { '--d': `${n1(-sorte(k, 4) * 8)}s` })}>{[-1, 1].map((s) => k === 13 && s > 0 ? <path key={s} d="M2.600 1.500c3 2.600 7 2.300 10-1.500" {...fio(c, 1.700)} /> : <Olho key={s} s={s} c={k === 8 && s > 0 ? '#7fd0d8' : c} larg={k % 3 ? 2 : 3.4} />)}</g></g> })}
  </>,

  polvo: () => <>
    <rect width="160" height="100" fill="#efdcb4" /><circle cx="128" cy="26" r="17" fill="#f6b48a" opacity=".7" /><path d="M0 62h160v38H0z" fill="#2c5a86" /><path d={escama} fill="none" stroke="#efdcb4" strokeWidth=".8" opacity=".75" />
    <path d="M0 62c6-7 13-7 17 0 5-8 14-8 19 0 5-6 12-6 16 0 6-9 15-9 21 0 5-6 12-6 17 0 5-8 14-8 19 0 5-6 12-6 16 0 6-8 14-8 19 0 5-6 12-6 16-1" {...fio('#16243f', 1.600)} fill="#efdcb4" />
    {BRACOS.slice(4).concat(BRACOS.slice(0, 4)).map((b, k) => <g key={k} {...mexe('balanca', b.t, { '--o': b.o, '--a': '3deg' })}><path d={area(b.f, -1, 1)} fill="#e0402a" stroke={NANQUIM} strokeWidth="1.800" strokeLinejoin="round" /><path d={area(b.f, 0.12, 0.92)} fill="#f7a98a" /><path d={area(b.f, -0.85, -0.5)} fill="#f56b4c" />{b.vent.map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} fill="#fff1d6" stroke={NANQUIM} strokeWidth=".7" />)}</g>)}
    <path d="M80-16c25 0 37 16 34 34-1 10-7 14-7 24 0 12-54 12-54 0 0-10-6-14-7-24C43 0 55-16 80-16z" fill="#e0402a" stroke={NANQUIM} strokeWidth="1.800" /><path d="M51 4c4-10 13-15 24-16-8 5-15 11-18 20z" fill="#f56b4c" /><path d="M96 0h.1M102 6h.1M92 8h.1M100 14h.1M68 6h.1M88-4h.1" {...fio('#a8241a', 3)} />
    {[58, 102].map((x) => <g key={x} transform={`translate(${x} 22)`}><ellipse rx="8" ry="7" fill="#fff1d6" stroke={NANQUIM} strokeWidth="1.500" /><path d="M-5-.5h10v2.600H-5z" fill={NANQUIM} {...mexe('pisca', 4)} /><path d="M-8-3c4-6 12-6 16 0" {...fio(NANQUIM, 1.600)} /></g>)}
  </>,
}
