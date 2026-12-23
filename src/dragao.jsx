// Shenlong de frente, atrás da cabeça do boneco, com as sete esferas no chão.
import { area, fita, lado, n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const TINTA = '#04211a'

/** Um trecho do corpo: escamas nas costas, placas na barriga (lado +1) e crista. */
const trecho = (pts, larg) => {
  const f = fita(pts, larg, 90)
  return {
    f,
    placas: f.filter((_, k) => k % 3 === 0).map((q) => `M${lado(q, 0.3)}L${lado(q, 1)}`).join(''),
    escamas: f.filter((_, k) => k % 3 === 1).flatMap((q, i) => (i % 2 ? [-0.6, -0.05] : [-0.33]).map((e) => { const x = q.x + q.nx * q.w * e, y = q.y + q.ny * q.w * e, r = q.w * 0.22; return `M${n1(x + q.nx * r)} ${n1(y + q.ny * r)}Q${n1(x + q.ny * r * 1.600)} ${n1(y - q.nx * r * 1.600)} ${n1(x - q.nx * r)} ${n1(y - q.ny * r)}` })).join(''),
    crista: f.slice(2, -2).filter((_, k) => k % 5 === 0).map((q) => { const p = (d, e) => `${n1(q.x + q.ny * d + q.nx * q.w * e)} ${n1(q.y - q.nx * d + q.ny * q.w * e)}`; return `M${p(2.800, -0.9)}L${p(-3, -1.600)}L${p(-2.200, -0.9)}z` }).join(''),
  }
}
const ESQ = trecho([[72, 62], [50, 76], [27, 68], [20, 46], [31, 25], [30, 4], [14, -14]], () => 10.500)
const DIR = trecho([[166, 84], [146, 70], [141, 48], [130, 27], [133, 6], [150, -14]], () => 10.500)
const Corpo = ({ t }) => <>
  <path d={t.crista} fill="#0b5c40" stroke={TINTA} strokeWidth=".8" strokeLinejoin="round" />
  <path d={area(t.f, -1, 1)} fill="#1fae66" stroke={TINTA} strokeWidth="2" strokeLinejoin="round" />
  <path d={area(t.f, -0.92, -0.55)} fill="#6ff0a0" opacity=".45" /><path d={t.escamas} {...fio('#0a6b40', 0.9)} />
  <path d={area(t.f, 0.26, 0.93)} fill="#ffe6a8" /><path d={area(t.f, 0.66, 0.93)} fill="#e3a95c" /><path d={t.placas} {...fio('#9c622a', 0.9)} /><path d={area(t.f, 0.24, 0.34)} fill="#0a6b40" />
</>

/** Metade direita do rosto; a outra é o espelho. */
const Meia = () => <>
  <path d="M0-20L9-23l7-9 3 10 14-7-3 11 17-2-9 10 15 5-13 6 11 11-15-1 6 13-15-5 1 13-12-7L0 34z" fill="#0b5c40" stroke={TINTA} strokeWidth="1.400" strokeLinejoin="round" />
  <path d="M15-23l2 8M31-20l-8 8M42-9l-14 5M46 7H30M41 20L28 13" {...fio('#23966a', 1.400)} />
  <path d="M8-13C12-23 21-30 34-32c-3 3-4 5-4.500 7 5-2 11-2 16 1-9 0-15 3-20 8-4 4-7 6-11 7z" fill="#d39b55" stroke="#3d2109" strokeWidth="1.300" strokeLinejoin="round" /><path d="M13-16c4-6 9-10 15-12M27-19c4-3 8-4.500 12-4.800" {...fio('#ffe0a3', 1.300)} />
  <path d="M22-2L41-9c1 7-4 14-15 16z" fill="#1fae66" stroke={TINTA} strokeWidth="1.200" strokeLinejoin="round" /><path d="M26 0l11-5c-1 5-4 8-10 9z" fill="#ffb18a" />
</>
const MeiaFrente = () => <>
  <path d="M0-19C11-20 21-15 25-6c3 7 1 14-4 20-2 5-1 11 0 17 1 8-6 12-13 12H0z" fill="#22b86c" /><path d="M25-6c3 7 1 14-4 20-2 5-1 11 0 17 1 8-6 12-13 12 6-5 8-11 6-19-1-6 3-9 6-13 3-5 5-10 5-17z" fill="#128a52" />
  <path d="M8 41c7 0 12-2 13-8 1 9-3 18-10 22-3 2-7 3-11 3V41z" fill="#ffe6a8" /><path d="M0 38h17c0 6-4 12-10 14H0z" fill="#5e0a16" /><path d="M0 47c4-2 8-1 10 1-2 3-6 4-10 4z" fill="#ff6b6b" />
  <path d="M4 51.500l2-4.500 2 4zM10 49.500l1.700-4.500 1.900 2.500z" fill="#fff" stroke={TINTA} strokeWidth=".7" strokeLinejoin="round" />
  <path d="M0-3C5-3 7 4 8 11c5 2 12 7 13 15 1 9-5 14-12 13-3 0-6-1-9-1z" fill="#3bd584" /><path d="M21 26c1 9-5 14-12 13-3 0-6-1-9-1v-3c9 2 17 0 21-9z" fill="#128a52" />
  <path d="M5 37.500l1.700 5.500 2.500-5zM11.500 38.500l1.800 6.500 3.200-8.300z" fill="#fff" stroke={TINTA} strokeWidth=".7" strokeLinejoin="round" />
  <path d="M7 27c1-4 6-5 8-2 1 3-1 5-4 5" {...fio('#8df5b6', 1.300)} /><ellipse cx="10.500" cy="28" rx="3.200" ry="2" transform="rotate(-24 10.500 28)" fill={TINTA} />
  <path d="M0 6h4M0 11h5M0 16h5.500" {...fio('#128a52', 1.200)} /><path d="M5-14c5 0 9 2 12 5" {...fio('#8df5b6', 1.500)} />
  <path d="M5 4.500C8-3 16-6 24-3.500 21 4 13 8 5 4.500z" fill="#ff1f1f" stroke={TINTA} strokeWidth="1.200" strokeLinejoin="round" /><path d="M10 1.500c2-2.500 5-3.500 8.500-3.300" {...fio('#ffc9b0', 1.400)} />
  <path d="M2 3.500C6-7 15-14 28-11c-2 2-3 4-3 6.500C16-7 9-3 5.500 4.500 4 5 3 4.500 2 3.500z" fill="#0b5c40" stroke={TINTA} strokeWidth="1.200" strokeLinejoin="round" />
  <path d="M22 12l12 3-10 3 7 7-10-1" fill="#1fae66" stroke={TINTA} strokeWidth="1.100" strokeLinejoin="round" />
  <path d="M0 58c4 0 8-1 11-3-1 5-3 9-5 11-1-2-2-3-3-3s-2 2-3 5z" fill="#0b5c40" stroke={TINTA} strokeWidth="1.100" strokeLinejoin="round" />
</>
const Bigode = () => <>{[[TINTA, 3.600], ['#ffe6a8', 2]].map(([c, w]) => <path key={c} d="M17 27c10-7 20-3 20 7 0 9 8 13 17 7" {...fio(c, w)} />)}</>
const espelhar = (Peca) => <><Peca /><g transform="scale(-1 1)"><Peca /></g></>

const Rosto = () => (
  <g transform="translate(80 24) scale(.94)">
    {espelhar(Meia)}
    <path d="M0-19C11-20 21-15 25-6c3 7 1 14-4 20-2 5-1 11 0 17 1 9-1 18-10 24-7 4-15 4-22 0-9-6-11-15-10-24 1-6 2-12 0-17-5-6-7-13-4-20 4-9 14-14 25-13z" fill={TINTA} stroke={TINTA} strokeWidth="2.800" strokeLinejoin="round" />
    {espelhar(MeiaFrente)}{espelhar(Bigode)}
  </g>
)

// ---- esferas: vidro laranja com estrelas vermelhas de cinco pontas
const roda = (n, r, giro = -90) => vezes(n, (k) => { const a = ((giro + (k * 360) / n) * Math.PI) / 180; return [Math.cos(a) * r, Math.sin(a) * r] })
const LUGAR = { 1: [[0, 0]], 2: [[-0.25, -0.19], [0.25, 0.19]], 3: roda(3, 0.33), 4: roda(4, 0.37, -72), 5: roda(5, 0.41), 6: [[0, 0], ...roda(5, 0.480)], 7: [[0, 0], ...roda(6, 0.5)] }
const TAM = { 1: 0.4, 2: 0.29, 3: 0.27, 4: 0.25, 5: 0.22, 6: 0.2, 7: 0.19 }
const ESTRELA = 'M' + vezes(10, (k) => { const a = (k * 36 - 90) * (Math.PI / 180), r = k % 2 ? 0.4 : 1; return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}` }).join('L') + 'z'
const Esfera = ({ x, y, r, n, id }) => (
  <g transform={`translate(${x} ${y}) scale(${r})`}>
    <circle r="1.900" fill={`url(#${id}h)`} /><circle r="1" fill={`url(#${id}e)`} stroke="#9c3a00" strokeWidth=".09" />
    <path d="M-.62.62A.88.88 0 0 0 .84.28" {...fio('#ffe58f', 0.11)} opacity=".85" />
    {LUGAR[n].map(([a, b], k) => <path key={k} transform={`translate(${a.toFixed(2)} ${(b + 0.04).toFixed(2)}) scale(${TAM[n]})`} d={ESTRELA} fill="#d4140c" stroke="#8f0d08" strokeWidth=".12" strokeLinejoin="round" />)}
    <path d="M-.8-.2C-.74-.6-.42-.82-.06-.85-.3-.72-.55-.5-.8-.2z" fill="#fff" opacity=".95" /><circle cx=".3" cy="-.7" r=".075" fill="#fff" opacity=".9" />
  </g>
)
const ESFERAS = [[18, 65, 7.500, 1], [142, 65, 7.500, 7], [56, 82, 7.500, 3], [104, 82, 7.500, 6], [30, 82, 7.500, 2], [42, 65, 9.500, 4], [118, 65, 9.500, 5]]

export function dragao(i) {
  return <>
    <defs>
      <linearGradient id={i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04050f" /><stop offset=".5" stopColor="#141a3d" /><stop offset="1" stopColor="#5a3a1c" /></linearGradient>
      <radialGradient id={i + 'g'} cx=".5" cy=".62" r=".6"><stop offset="0" stopColor="#ffe48a" stopOpacity=".95" /><stop offset=".4" stopColor="#ffb02e" stopOpacity=".5" /><stop offset="1" stopColor="#ff9a1c" stopOpacity="0" /></radialGradient>
      <radialGradient id={i + 'e'} cx=".4" cy=".34" r=".72"><stop offset="0" stopColor="#ffe071" /><stop offset=".35" stopColor="#ffb52b" /><stop offset=".75" stopColor="#fb8a12" /><stop offset="1" stopColor="#d95c04" /></radialGradient>
      <radialGradient id={i + 'h'}><stop offset=".45" stopColor="#ffd45a" stopOpacity=".75" /><stop offset="1" stopColor="#ffb13d" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="160" height="100" fill={`url(#${i})`} />
    <path d="M-4 14c10-10 26-8 32-2 8-9 24-8 30 0 8-7 22-6 28 1 9-9 26-8 32 0 9-7 26-7 32 1 5-3 10-3 14-1V-4H-4z" fill="#20264f" /><path d="M-4 5c12-7 26-5 32 0 9-6 24-5 30 0 9-5 21-4 28 1 9-6 26-6 32 0 9-5 26-5 32 1l14-1V-4H-4z" fill="#0d1130" />
    <ellipse cx="80" cy="62" rx="96" ry="56" fill={`url(#${i}g)`} />
    <path d="M8 12l6 13-7 1 9 17-5 0 7 15M152 10l-7 14 7 1-8 15 5 1-6 14" {...fio('#ffe98a', 1.600)} />
    <Corpo t={ESQ} /><Corpo t={DIR} />
    <Rosto />
    <path d="M-4 84c14-5 40-7 84-7s70 2 84 7v20H-4z" fill="#3a2413" /><path d="M-4 84c14-5 40-7 84-7s70 2 84 7" {...fio('#ffcf6a', 1.300)} /><path d="M10 92h16M60 95h22M110 92h18M138 96h14" {...fio('#6b4522', 1.300)} />
    {ESFERAS.map(([x, y, r, n]) => <Esfera key={n} x={x} y={y} r={r} n={n} id={i} />)}
  </>
}
