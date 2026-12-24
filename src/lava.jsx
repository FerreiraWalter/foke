// Luminárias de lava, uma de cada lado do boneco, e duas menores na ponta da prateleira.
import { mexe, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const TINTA = '#14041d'
const VIDRO = 'M-8.500-73h17L15-24h-30z'
const LUZES = {
  a: { liquido: ['#ffb52b', '#ff6a1c', '#ff3d1c'], cera: ['#ff2f55', '#c2083f'], brilho: '#ffb3a8', luz: '#ff7a2b' },
  b: { liquido: ['#5b2bff', '#2f6bff', '#18c8ff'], cera: ['#ff6ad5', '#e01d94'], brilho: '#ffd3f3', luz: '#3f8cff' },
  c: { liquido: ['#0f9c5a', '#2fd36b', '#a8ff5a'], cera: ['#fff04a', '#ffb81c'], brilho: '#fffdd0', luz: '#4be36b' },
  d: { liquido: ['#a01dc9', '#e02fa8', '#ff6a8c'], cera: ['#ffd23f', '#ff8a1c'], brilho: '#fff3b8', luz: '#f03fb0' },
}
/** Duas formações de cera: [subindo, soltas]. Cada bolha solta é [x, y, rx, ry, giro]. */
const CERA = [
  ['M-16-22v-9c3-5 8-3 9.500-9 1-4-2-7 1-11 3-3.500 8.500-2 9 2.500.5 4-2.500 6-1.500 10 1.300 5 8 4.500 13 9.500v7z', [[2, -61, 4.300, 5.300, 14], [-4.500, -69, 2, 2.300, 0], [8, -44, 2.200, 2.700, 0]]],
  ['M-16-22v-7c4-3.500 9-1.500 13-3.500 3.500-2 2.500-6 6-7.500 4-1.500 7 1.500 6.500 5.500-.3 3 2.500 3.500 6.500 5.500v7z', [[-3.500, -47, 5.400, 6.300, -16], [3.500, -62, 3.800, 4.600, 10], [-2, -70, 2, 1.700, 0], [7.500, -52, 1.700, 2, 0]]],
]
const Lampada = ({ x, y = 90, e = 1, tipo, forma, id }) => {
  const c = LUZES[tipo], u = (n) => `url(#${id}${tipo}${n})`, [sobe, soltas] = CERA[forma]
  return <g transform={`translate(${x} ${y}) scale(${e})`} strokeLinejoin="round">
    <ellipse cy=".5" rx="17" ry="2.600" fill={TINTA} opacity=".6" />
    <path d={VIDRO} fill={u('l')} />
    <g clipPath={`url(#${id}v)`}>
      <path d="M-16-22h32v-16h-32z" fill={u('b')} />
      <path d={sobe} fill={u('c')} />{soltas.map(([a, b, rx, ry, g]) => <g key={b} {...mexe('vai', 5 + rx, { '--y': `${b < -55 ? 16 : -14}px`, '--x': `${-a / 2}px` })}><g transform={`translate(${a} ${b}) rotate(${g})`}><ellipse rx={rx} ry={ry} fill={u('c')} /><ellipse cx={-rx * 0.35} cy={-ry * 0.4} rx={rx * 0.28} ry={ry * 0.2} fill={c.brilho} opacity=".9" /></g></g>)}
      <path d="M4-74h6l7 52h-7z" fill="#000" opacity=".16" /><path d="M-6.500-70L-11-28" {...fio('#fff', 2)} opacity=".6" /><path d="M8.500-68l2.400 18" {...fio('#fff', 1)} opacity=".45" />
    </g>
    <path d={VIDRO} fill="none" stroke={TINTA} strokeWidth="1.300" />
    <path d="M-5.500-86c0-2 11-2 11 0l3.300 13.500H-8.800z" fill={`url(#${id}p)`} stroke={TINTA} strokeWidth="1.300" /><path d="M-9.300-74.500H9.300v3H-9.300z" fill={`url(#${id}p)`} stroke={TINTA} strokeWidth="1.100" />
    <path d="M-15.500-25h31L8.500-10.500 14.500 0h-29l6-10.500z" fill={`url(#${id}p)`} stroke={TINTA} strokeWidth="1.300" /><path d="M-15.900-26.500h31.800v3.500h-31.800z" fill={`url(#${id}p)`} stroke={TINTA} strokeWidth="1.100" /><path d="M-8.500-10.500h17" {...fio(TINTA, 1)} opacity=".6" />
  </g>
}

export function lava(i) {
  const lamp = { id: i }
  return <>
    <defs>
      <linearGradient id={i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22083a" /><stop offset="1" stopColor="#4a1150" /></linearGradient>
      <linearGradient id={i + 'p'}><stop offset="0" stopColor="#8b8fa3" /><stop offset=".22" stopColor="#f7f8ff" /><stop offset=".5" stopColor="#b9bccd" /><stop offset="1" stopColor="#565a70" /></linearGradient>
      <linearGradient id={i + 'm'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9743a" /><stop offset=".16" stopColor="#9c4420" /><stop offset="1" stopColor="#5a1f16" /></linearGradient>
      <clipPath id={i + 'v'}><path d={VIDRO} /></clipPath>
      {Object.entries(LUZES).map(([k, c]) => <g key={k}>
        <linearGradient id={i + k + 'l'} x1="0" y1="0" x2="0" y2="1">{c.liquido.map((cor, n) => <stop key={n} offset={n / 2} stopColor={cor} />)}</linearGradient>
        <linearGradient id={i + k + 'c'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.cera[0]} /><stop offset="1" stopColor={c.cera[1]} /></linearGradient>
        <linearGradient id={i + k + 'b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".6" /></linearGradient>
        <radialGradient id={i + k + 'h'}><stop offset="0" stopColor={c.luz} stopOpacity=".85" /><stop offset=".5" stopColor={c.luz} stopOpacity=".3" /><stop offset="1" stopColor={c.luz} stopOpacity="0" /></radialGradient>
      </g>)}
    </defs>
    <rect width="160" height="100" fill={`url(#${i})`} />
    {/* papel de parede dos anos 70 */}
    {vezes(5, (l) => vezes(9, (c) => { const x = c * 20 + (l % 2 ? 0 : 10) - 10, y = l * 20 + 2; return <g key={`${l}${c}`} fill="none" stroke="#7a2470" opacity=".5"><rect x={x - 8} y={y - 8} width="16" height="16" rx="7" strokeWidth="2.400" /><rect x={x - 3.300} y={y - 3.300} width="6.600" height="6.600" rx="3" strokeWidth="1.700" /></g> }))}
    <ellipse cx="42" cy="44" rx="46" ry="54" fill={`url(#${i}ah)`} /><ellipse cx="118" cy="44" rx="46" ry="54" fill={`url(#${i}bh)`} /><ellipse cx="11" cy="62" rx="26" ry="32" fill={`url(#${i}ch)`} /><ellipse cx="149" cy="62" rx="26" ry="32" fill={`url(#${i}dh)`} />
    {/* prateleira */}
    <rect y="88" width="160" height="12" fill={`url(#${i}m)`} /><path d="M0 88h160" stroke={TINTA} strokeWidth="1.200" /><path d="M10 95h30M58 97h26M106 94.500h34" {...fio('#7a3018', 1)} />
    <ellipse cx="42" cy="91" rx="24" ry="2.200" fill="#ffb05a" opacity=".45" /><ellipse cx="118" cy="91" rx="24" ry="2.200" fill="#6ab4ff" opacity=".4" />
    <Lampada {...lamp} x={11} e={0.62} tipo="c" forma={1} /><Lampada {...lamp} x={149} e={0.62} tipo="d" forma={0} />
    <Lampada {...lamp} x={42} y={91} tipo="a" forma={0} /><Lampada {...lamp} x={118} y={91} tipo="b" forma={1} />
  </>
}
