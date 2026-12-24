// Chapéus e outras coisas de pôr na cabeça. Os cabelos ficam em cabelos.jsx.
import { Brilho, fio, Sombra } from './moldes.jsx'
import { n1 } from './traco.js'

const roda = (n, f) => Array.from({ length: n }, (_, i) => f(i, (i / n) * Math.PI * 2))

export const CHAPEUS = {
  touca: <>
    <g fill="#f7ead6"><circle cx="60" cy="-6" r="11" />{roda(9, (i, a) => <circle key={i} cx={n1(60 + Math.cos(a) * 10)} cy={n1(-6 + Math.sin(a) * 10)} r="4.5" />)}</g>
    <path d="M27 34C25 1 95 1 93 34z" fill="#cf2f3a" />
    <path d="M30 24l7.500-7 7.500 7 7.500-7 7.500 7 7.500-7 7.500 7 7.500-7 7.500 7" {...fio('#f7ead6', 3.5)} />
    <Sombra d="M76 8c13 5 17 14 17 26H80c2-9 1-18-4-26z" />
    <rect x="23" y="28" width="74" height="15" rx="7.5" fill="#f7ead6" />
    <path d="M32 31v9M40 31v9M48 31v9M56 31v9M64 31v9M72 31v9M80 31v9M88 31v9" {...fio('#d8c3a3', 2.5)} />
  </>,
  // todo preto: a chama é bordada no mesmo tom
  bone: <g strokeLinejoin="round">
    <path d="M26 35C22-3 98-3 94 35z" fill="#1d1d21" stroke="#050506" strokeWidth="1.500" /><path d="M76 9c14 5 19 15 18 26H80c2-9 1-18-4-26z" fill="#0f0f12" />
    <path d="M60 6.500C49 12 43 21 42.500 34M60 6.500c11 5.500 17 14.500 17.500 27.500" {...fio('#050506', 1.500)} /><path d="M58 9.500C49.500 15 45 23 44.500 32M62 9.500C70.500 15 75 23 75.500 32" {...fio('#3b3b42', 0.900)} strokeDasharray="2 2" />
    <path d="M61 30.500c-7.500 0-10.500-5.500-6.700-11 2-3 4.700-4 4.700-8.500 5.700 3 10.500 7.500 9.500 13.300-1 3.700-3.700 6.200-7.500 6.200z" fill="#2b2b31" stroke="#47474f" strokeWidth="1.100" /><path d="M61 29c-3 0-4-3-2-5s2-2 2-4c4 2 5 9 0 9z" fill="#141417" />
    <path d="M33 21h.1M87 21h.1" {...fio('#050506', 3.400)} /><path d="M32.500 20.500h.1M86.500 20.500h.1" {...fio('#47474f', 1.200)} />
    <path d="M55.500 6.500c0-4.500 9-4.500 9 0 0 1.700-9 1.700-9 0z" fill="#2b2b31" stroke="#050506" strokeWidth="1.200" /><path d="M30.500 27C31 18 36 11.500 43 8.500" {...fio('#6d6d78', 2.300)} />
    <path d="M23.500 36c10.500-9.500 62.500-9.500 73 0 5.500 5.500 3 11-3.500 8.700-20-7.200-46-7.200-66 0-6.500 2.300-9-3.200-3.500-8.700z" fill="#17171a" stroke="#050506" strokeWidth="1.500" /><path d="M73 30.500c11 .9 20 2.800 23.500 5.500 5.500 5.500 3 11-3.500 8.700-5-1.800-10.500-3.200-16-4 1.500-3.500-.5-7.500-4-10.200z" fill="#0c0c0e" />
    <path d="M28.500 38.200c15-6.200 48-6.200 63 0" {...fio('#3b3b42', 1)} strokeDasharray="2.500 2.500" /><path d="M26.500 36.500c4.500-3 11-4.600 18.500-5.300" {...fio('#6d6d78', 1.800)} />
  </g>,
  fone: <>
    <path d="M22 46C18-4 102-4 98 46" {...fio('#33333f', 9)} /><path d="M29 25C36 6 84 6 91 25" {...fio('#5b5b6a', 3)} />
    <rect x="11" y="32" width="20" height="33" rx="9" fill="#33333f" /><rect x="89" y="32" width="20" height="33" rx="9" fill="#33333f" />
    <rect x="8" y="37" width="12" height="23" rx="6" fill="#19d3a2" /><rect x="100" y="37" width="12" height="23" rx="6" fill="#0fa57e" />
    <Brilho d="M12 43v8" /><path d="M14 64c0 12 10 16 26 14" {...fio('#33333f', 3)} /><circle cx="42" cy="77" r="4" fill="#33333f" />
  </>,
  quepe: <>
    <path d="M17 17C20-6 100-6 103 17c1 6-7 11-13 13H30c-6-2-14-7-13-13z" fill="#fbfaf5" />
    <Sombra d="M88 1c14 5 17 13 15 18-2 5-8 9-13 11H78c12-7 15-18 10-29z" o={0.12} />
    <path d="M31 23h58l2 14H29z" fill="#1c2a5e" /><path d="M30 34h60" {...fio('#f0b429', 3)} strokeDasharray="5 3" />
    <path d="M28 37c18-5 46-5 64 0 1 9-14 11-32 11S27 46 28 37z" fill="#0d1019" /><Brilho d="M37 41c7-2 14-3 21-3" w={2.5} o={0.6} />
    <path d="M60 7v17M53 12h14M50 18c1 8 19 8 20 0" {...fio('#f0b429', 3)} /><circle cx="60" cy="6" r="3" {...fio('#f0b429', 2.5)} />
  </>,
  chifres: <>
    {[1, -1].map((s) => (
      <g key={s} transform={s < 0 ? 'translate(120 0) scale(-1 1)' : undefined}>
        <path d="M43 21C31 15 24 8 26-4c1-7 5-13 12-17C24-25 9-15 8 1 7 17 17 31 32 36z" fill="#e9d9b8" />
        <path d="M32 36C17 31 7 17 8 1c0-4 1-7 3-10-1 18 8 32 25 38z" fill="#b99f70" />
        <path d="M14-11l12 6M9 0l17 1M11 13l18-5M18 25l17-9" {...fio('#8f774c', 2)} />
      </g>
    ))}
    <path d="M29 34c3-6 8-11 14-14l4 7c-6 2-10 5-13 9zM91 34c-3-6-8-11-14-14l-4 7c6 2 10 5 13 9z" fill="#5b3a22" />
  </>,
  bruxa: <g transform="translate(1.500 -2.500) scale(.975)" strokeLinejoin="round">
    <path d="M3 33c3 7 27 9 57 9s53-3 57-9c1 8-20 12.500-57 12.500S2 41 3 33z" fill="#261447" stroke="#170a30" strokeWidth="1.300" />
    <path d="M30 34C41 20 43 4 47-8 51-20 64-32 80-31c11 .7 17 7 19 15-6-4-13-4-18 0 3 5 4 10 5 16 1.500 11 3 22 6 34z" fill="#6441ad" stroke="#170a30" strokeWidth="1.400" />
    <path d="M81-16c3 5 4 10 5 16 1.500 11 3 22 6 34H73c3-14 2-33-3-45 2-3 6-5 11-5zM98.500-16.500c-6-3.500-12.500-3.500-17.500.5-5-3-9-3.500-14-2.500 9-6.500 23-8 31.500 2z" fill="#432780" />
    <path d="M49.500-9c7 5.500 15 6.500 22 3M46 4c5 3.500 11 4.500 17 3.500M43.500 14c3 2 6 3 9 3" {...fio('#381f6e', 1.8)} /><path d="M41 19c4-9 5.500-18 8.500-26 3-8 9-13.500 16-16" {...fio('#ae90ea', 2.4)} />
    <path d="M60 4.500a6.200 6.200 0 1 0 5.500 9.300A7.500 7.500 0 0 1 60 4.500z" fill="#ffd257" stroke="#7a4b05" strokeWidth=".9" />
    <path d="M75-3.500l8-1.500 1.500 8-8 1.500z" fill="#f0822f" stroke="#170a30" strokeWidth="1" /><path d="M73.500-1.500h2.500M74.500 3h2.500M82.500-3.500h2.500M83.500 1h2.500" {...fio('#ffe3b0', 1.1)} />
    <path d="M35.500 23c15 5.500 38 5.500 53 0l2.500 10c-19 6-42 6-60 0z" fill="#f0822f" stroke="#170a30" strokeWidth="1.300" /><path d="M76 25.500c4.500-.6 8.500-1.500 12.500-2.500l2.500 10c-4.500 1.300-9.500 2.500-15 3.200z" fill="#b5500e" /><path d="M37.500 26.500c4.500 1.300 9 2 13 2.300" {...fio('#ffc48c', 1.500)} />
    <rect x="54" y="23.500" width="14" height="13" rx="2.500" {...fio('#7a4b05', 4.6)} /><rect x="54" y="23.500" width="14" height="13" rx="2.500" {...fio('#ffd257', 2.8)} /><path d="M61 30h6" {...fio('#ffd257', 2)} />
    <path d="M3 33c14-8 24-4.500 30-1.500 17 5.500 38 5.500 55 0 8-3.500 19-5.500 29 1.500-4 6.500-26 9.500-57 9.500S7 40 3 33z" fill="#6441ad" stroke="#170a30" strokeWidth="1.300" /><path d="M117 33c-4 6.500-26 9.500-57 9.500-9 0-18-.3-26-.8 28-.5 52-3.200 62-10.700 7-2 14-2 21 2z" fill="#432780" /><path d="M9 32.500c7-3.500 13-3.800 19-2" {...fio('#ae90ea', 1.800)} />
    <path d="M99-16v7" {...fio('#ffd257', 1)} /><path d="M99-10l1.900 3.700 4.100.6-3 2.900.7 4.100-3.700-1.900-3.700 1.900.7-4.100-3-2.900 4.100-.6z" fill="#ffd257" stroke="#7a4b05" strokeWidth=".9" />
    <path d="M105 38.500V55" {...fio('#cfc4e8', 0.9)} /><path d="M102 57c-3-2-5-2-6 0M102 59.500c-3 0-5 1-6 3M108 57c3-2 5-2 6 0M108 59.500c3 0 5 1 6 3" {...fio('#170a30', 1.300)} /><circle cx="105" cy="59" r="4.200" fill="#2c1f3a" stroke="#170a30" strokeWidth="1" /><path d="M103.600 60h.1M106.400 60h.1" {...fio('#ff9d3c', 1.700)} />
  </g>,
  cartola: <>
    <path d="M35 32l-5-50c8-7 52-7 60 0l-5 50z" fill="#3a3645" /><ellipse cx="60" cy="-18" rx="30" ry="5" fill="#524d61" />
    <Sombra d="M74-14l16-4-5 50H72c4-14 4-32 2-46z" o={0.3} /><Brilho d="M39-8l2 22" o={0.25} w={4} />
    <path d="M33 16c16 5 38 5 54 0l-2 16H35z" fill="#b52546" />
    <g transform="rotate(16 78 8)"><rect x="70" y="-8" width="17" height="25" rx="2.5" fill="#fffdf5" /><path d="M78.500 0c-3-4-7 0-5 3l5 6 5-6c2-3-2-7-5-3z" fill="#e02c3e" /></g>
    <path d="M14 34c8-7 84-7 92 0 3 7-14 9-46 9s-49-2-46-9z" fill="#3a3645" /><path d="M18 36c18 5 66 5 84 0" {...fio('#625c74', 2)} />
  </>,
  coroa: <g transform="rotate(-7 60 30)">
    <path d="M34 26C36 4 84 4 86 26z" fill="#8c1230" />
    <path d="M29 38L24 5l17 14L60-6l19 25L96 5l-5 33c-18 5-44 5-62 0z" fill="#ffbe1a" />
    <path d="M76 14l3 5L96 5l-5 33c-5 1-10 2-15 3z" fill="#d18a06" />
    <circle cx="24" cy="3" r="4.5" fill="#ffd75c" /><circle cx="60" cy="-8" r="5" fill="#ffd75c" /><circle cx="96" cy="3" r="4.5" fill="#d18a06" />
    <path d="M29 31c18 5 44 5 62 0" {...fio('#fff0b0', 2)} />
    <path d="M60 13l6 8-6 9-6-9z" fill="#e01f4f" /><path d="M60 13l-6 8h6z" fill="#ff7c9a" /><circle cx="42" cy="26" r="3.5" fill="#1e8fe6" /><circle cx="78" cy="26" r="3.5" fill="#19b577" />
  </g>,
  panela: <>
    <path d="M88 8h26c6 0 6 9 0 9H88z" fill="#3a3a40" /><circle cx="111" cy="12.5" r="2" fill="#8c8c95" />
    <path d="M25 36V6C25-6 32-12 42-12h36c10 0 17 6 17 18v30z" fill="#c9ced4" />
    <Sombra d="M78-12c10 0 17 6 17 18v30H80C84 20 84 2 78-12z" o={0.22} /><Brilho d="M34 24V8c0-6 2-9 6-10" w={5} o={0.8} />
    <path d="M22 33h76c4 0 4 8 0 8H22c-4 0-4-8 0-8z" fill="#9aa1a9" /><path d="M24 35h70" {...fio('#eef1f4', 2)} />
    <path d="M58-2l5 6-4 5" {...fio('#8a9199', 2)} />
  </>,
  cone: <>
    <path d="M52-26c2-4 14-4 16 0l19 58H33z" fill="#ff6a1a" /><path d="M46-8h28l5 14H41zM38 16h44l4 12H34z" fill="#fbfaf5" />
    <Sombra d="M64-28c2 0 3 1 4 2l19 58H72C73 12 70-10 64-28z" /><Brilho d="M55-19l-3 8" />
    <path d="M22 30h76l6 8c1 3 0 5-3 5H19c-3 0-4-2-3-5z" fill="#e2540b" /><path d="M23 33h72" {...fio('#ff9a5c', 2)} />
  </>,
  abajur: <>
    <path d="M57-25h6v9h-6z" fill="#a37a35" /><circle cx="60" cy="-26" r="4" fill="#d6a64d" />
    <path d="M42-16h36l24 50c-26 7-58 7-84 0z" fill="#e8b45a" /><path d="M54-16h12l6 54c-8 1-16 1-24 0z" fill="#ffe3a0" /><Sombra d="M70-16h8l24 50c-6 2-12 3-19 4z" />
    <path d="M42-14h36" {...fio('#8d2f3c', 4)} /><path d="M19 33c26 7 56 7 82 0" {...fio('#8d2f3c', 4)} />
    <path d="M22 37v5M30 39v5M38 40v5M46 41v5M54 41.500v5M62 41.500v5M70 41v5M78 40.500v5M86 39.500v5M94 38v5" {...fio('#c8505f', 2.5)} />
  </>,
  ninho: <>
    <ellipse cx="45" cy="13" rx="9" ry="12" fill="#a9dcd6" transform="rotate(-12 45 13)" /><ellipse cx="79" cy="14" rx="9" ry="11" fill="#8fc9c4" transform="rotate(14 79 14)" /><path d="M41 8h.1M47 14h.1M77 9h.1M83 13h.1" {...fio('#5d8c86', 2.5)} />
    <path d="M50 16c-2-16 4-26 13-26s13 9 10 26z" fill="#2f6fd6" /><path d="M54 16c0-9 4-13 9-13s7 5 6 13z" fill="#f5a04a" /><circle cx="59" cy="-3" r="2" fill="#0b0b0b" /><path d="M54-2l-9 2 9 3z" fill="#f2c230" /><path d="M63-10c1-5 4-7 7-7" {...fio('#2f6fd6', 3)} />
    <path d="M24 20c14 6 58 6 72 0 5 14-8 22-36 22s-41-8-36-22z" fill="#6f4a2a" />
    <path d="M20 24l34 12M28 17l40 20M50 20l46 12M100 22L62 38M92 17L46 39M30 36l52-14M16 30l24 2M104 31l-22 2M40 21l12-4" {...fio('#a87846', 2.6)} /><path d="M24 30l30-6M66 26l30 2M44 38l30-6" {...fio('#4b2f18', 2.4)} />
  </>,
}
