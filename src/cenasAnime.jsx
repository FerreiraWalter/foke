import { mexe, n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const CHAMA = 'M0 9c-6 0-9-5-6-10 2-3 5-4 4-9 6 3 11 8 9 14-1 3-3 5-7 5z'
/** Cúmulo: bolas de nuvem com base reta, em duas luzes. */
const Cumulo = ({ x, y, e = 1, luz = '#fff', sombra = '#c4e2f7' }) => <g transform={`translate(${x} ${y}) scale(${e})`}><path d="M-30 0c-7 0-8-9-1-10-1-8 9-11 13-6 1-11 17-14 22-4 6-5 15-1 14 6 8-2 12 5 9 9 4 1 3 5 0 5z" fill={luz} /><path d="M-30 0c-4 0-6-3-5-6 6 3 11 1 14-2 4 4 11 4 15-1 5 5 13 4 16-1 4 3 9 3 13 0 4-1 5 0 4 5 4 1 3 5 0 5z" fill={sombra} /></g>
export const cenasAnime = (g, sorte) => ({
  navio: (i) => <>
    <defs>{g(i, '#0b5fd0', '#2f9df0', '#a5e2ff')}{g(i + 'm', '#16b1d6', '#0b4a9e')}{g(i + 'v', '#ffffff', '#e4d6ba')}</defs><rect width="160" height="100" fill={`url(#${i})`} />
    <circle cx="112" cy="26" r="26" fill="#fff" opacity=".14" /><circle cx="112" cy="26" r="16" fill="#fff" opacity=".2" /><circle cx="112" cy="26" r="9" fill="#fffbe0" />
    <Cumulo x={136} y={66} e={1.500} /><Cumulo x={84} y={67} e={0.9} /><Cumulo x={8} y={68} e={1.200} /><Cumulo x={74} y={24} e={0.5} sombra="#d8eefc" />
    <path d="M0 65h160v35H0z" fill={`url(#${i}m)`} /><path d="M104 67h16M98 70h28M106 73h14M96 77h34" {...fio('#dffaff', 1.100)} opacity=".85" />
    <g {...mexe('balanca', 3.200, { '--o': '38px 90px', '--a': '2deg' })}><g transform="translate(-1 5) scale(.97)">
      <path d="M36 72V8M17 70V24M54 70V22" stroke="#6b3a1a" strokeWidth="2.200" /><path d="M37 7c5-3 8 2 14-1v8c-6 3-9-2-14 1z" fill="#17141d" /><circle cx="43.500" cy="10.500" r="1.400" fill="#fff" />
      <path d="M8 29c6 2 12 2 18 0 3 9 3 19 0 27-6-2-12-2-18 0 3-9 3-18 0-27z" fill={`url(#${i}v)`} /><path d="M46 28c6 2 11 2 16 0 4 9 4 19 1 28-6-2-11-2-17 0 3-9 3-19 0-28z" fill={`url(#${i}v)`} />
      <path d="M20 18c11 4 22 4 33 0 6 13 6 27 1 40-12-4-23-4-35 0 5-13 5-27 1-40z" fill="#fffdf6" /><path d="M46 20l7-2c6 13 6 27 1 40l-7-2c4-12 4-24-1-36z" fill="#d9cdb3" /><path d="M20 18c11 4 22 4 33 0M19 58c12-4 23-4 35 0" {...fio('#8c5a2e', 1.600)} />
      <g transform="translate(37 38) scale(.86)"><path d="M-11 9L11-5M-11-5L11 9" {...fio('#17141d', 3)} /><path d="M-8 0c0-11 16-11 16 0 0 4-2 5-3 6v4H-5V6c-1-1-3-2-3-6z" fill="#17141d" /><circle cx="-3.300" cy="1" r="2.200" fill="#fffdf6" /><circle cx="3.300" cy="1" r="2.200" fill="#fffdf6" /><path d="M-1.800 10V7.500M1.800 10V7.500" stroke="#fffdf6" strokeWidth="1" /><path transform="translate(-.3 -10) scale(.62)" d={CHAMA} fill="#ff5a1f" /></g>
      <path d="M4 60c3 4 7 6 12 6h38c8 0 13-3 18-9 1 12-5 22-13 29H16C8 80 4 71 4 60z" fill="#a85c28" /><path d="M72 57c1 12-5 22-13 29H44c12-5 20-13 21-24 3-1 5-3 7-5z" fill="#6f3512" /><path d="M4 60c3 4 7 6 12 6h38c8 0 13-3 18-9l.2 4c-5 6-10 9-18 9H16C10 70 6 68 4 64z" fill="#f2bd3c" /><path d="M8 75c18 3 40 3 58-1" {...fio('#6f3512', 1.200)} />{[20, 32, 44].map((x) => <circle key={x} cx={x} cy="75.500" r="2.300" fill="#2a1207" stroke="#f2bd3c" strokeWidth=".9" />)}
      <path d="M72 57c5-1 8-5 14-6" {...fio('#8c5a2e', 2.200)} />
    </g></g>
    <path d="M118 40c3-3 6-3 8 0 2-3 5-3 8 0M136 50c2-2 4-2 5.500 0 1.500-2 3.500-2 5.500 0M88 38c2-2 4-2 5.500 0 1.500-2 3.500-2 5.500 0" {...fio('#fff', 1.500)} />
    <path d="M-4 84c9-6 17-6 25 0s17 6 25 0 17-6 25 0 17 6 25 0 17-6 25 0 17 6 25 0 13-5 20-1v18H-4z" fill="#0e74bd" /><path d="M-4 84c9-6 17-6 25 0s17 6 25 0 17-6 25 0 17 6 25 0 17-6 25 0 17 6 25 0 13-5 20-1" {...fio('#eafcff', 2.200)} /><path d="M8 92c6-3 11-3 16 0M58 93c6-3 11-3 16 0M112 92c6-3 11-3 16 0" {...fio('#7fdcf5', 1.500)} />
  </>,

  dominio: (i) => <>
    <defs><radialGradient id={i} cx=".5" cy=".44" r=".72"><stop offset="0" stopColor="#cfeaff" /><stop offset=".22" stopColor="#5b8dff" /><stop offset=".45" stopColor="#4328b8" /><stop offset=".75" stopColor="#160a48" /><stop offset="1" stopColor="#03010c" /></radialGradient><linearGradient id={i + 'd'}><stop offset="0" stopColor="#ff6fd8" stopOpacity="0" /><stop offset=".22" stopColor="#ff9be8" /><stop offset=".5" stopColor="#fff" /><stop offset=".78" stopColor="#7fe6ff" /><stop offset="1" stopColor="#3aa0ff" stopOpacity="0" /></linearGradient><radialGradient id={i + 'b'}><stop offset=".72" stopColor="#fff" /><stop offset=".8" stopColor="#a9dcff" stopOpacity=".8" /><stop offset="1" stopColor="#7a6bff" stopOpacity="0" /></radialGradient></defs>
    <rect width="160" height="100" fill={`url(#${i})`} />
    <g {...mexe('gira', 90, { '--o': '80px 44px' })}>{vezes(130, (k) => { const a = sorte(k, 1) * 6.283, r = 38 + sorte(k, 2) * 62, l = 1 + sorte(k, 3) ** 2 * 20; return <path key={k} d={`M${n1(80 + Math.cos(a) * r)} ${n1(44 + Math.sin(a) * r)}L${n1(80 + Math.cos(a) * (r + l))} ${n1(44 + Math.sin(a) * (r + l))}`} stroke={['#fff', '#8fe3ff', '#c79bff', '#ff9be0'][k % 4]} strokeWidth={n1(0.4 + sorte(k, 4) * 0.9)} strokeLinecap="round" opacity={n1(0.3 + sorte(k, 5) * 0.7)} /> })}</g>
    <circle cx="80" cy="44" r="40" fill={`url(#${i}b)`} /><circle cx="80" cy="44" r="28" fill="#04020d" />
    <g transform="rotate(-14 80 44)"><path d="M2 44c0-9 26-13 50-14-13 3-20 8-20 14s22 11 48 11 48-5 48-11-7-11-20-14c24 1 50 5 50 14 0 11-36 18-78 18S2 55 2 44z" fill={`url(#${i}d)`} opacity=".9" /><path d="M14 45c4 10 34 14 66 14s62-4 66-14" fill="none" stroke="#fff" strokeWidth="1.300" opacity=".9" /><path d="M-2 47c8 14 42 19 82 19s74-5 82-19" fill="none" stroke={`url(#${i}d)`} strokeWidth="1.200" /></g>
    {[[24, 22, 2.600], [136, 74, 3], [142, 20, 2], [18, 76, 2.200], [112, 10, 1.600]].map(([x, y, r]) => <path key={x} transform={`translate(${x} ${y}) scale(${r})`} d="M0-3C.3-.6.6-.3 3 0 .6.3.3.6 0 3-.3.6-.6.3-3 0-.6-.3-.3-.6 0-3z" fill="#fff" />)}
  </>,

})

