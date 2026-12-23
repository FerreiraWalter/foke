// Homenagens a animes. Onde haveria um símbolo da série, entra a chama do FOKE.
import { area, fita, lado, mecha, n1, vezes } from './traco.js'

const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const espelho = 'translate(120 0) scale(-1 1)'
const TRONCO = 'M60 83c-26 0-42 20-43 55h86c-1-35-17-55-43-55z'
const LADO = 'M84 91c12 9 18 25 19 47H86c3-18 1-34-2-47z'
const CHAMA = 'M0 9c-6 0-9-5-6-10 2-3 5-4 4-9 6 3 11 8 9 14-1 3-3 5-7 5z'
const Chama = ({ x, y, e = 1, cor }) => <path transform={`translate(${x} ${y}) scale(${e})`} d={CHAMA} fill={cor} />

const LOIRO = { base: '#ffd23a', sombra: '#f0a015', linha: '#a85f06', luz: '#fff7c4' }
const SUPER = { base: '#ffe14a', sombra: '#ffb01c', linha: '#b86c00', luz: '#fffbd6' }
const PRATA = { base: '#f3f6ff', sombra: '#b7c5e8', linha: '#8497c9', luz: '#ffffff' }
/** Cada mecha: raiz esquerda, raiz direita, ponta, curva, corpo. De trás para a frente. */
const Mechas = ({ cor, lista, solta }) => lista.map(([a, b, t, curva, corpo], i) => {
  const m = mecha(a, b, t, curva, corpo)
  return <g key={i}><path d={m.toda + 'z'} fill={cor.base} /><path d={solta ? m.sombraSolta : m.sombra} fill={cor.sombra} /><path d={solta ? m.solta : m.toda} {...fio(cor.linha, 1.1)} />{!solta && <path d={m.luz} {...fio(cor.luz, 2)} />}</g>
})

export const CABELOS = {
  ninja: <>
    <Mechas cor={LOIRO} lista={[
      [[24, 36], [38, 14], [3, 22], -3], [[82, 14], [96, 36], [117, 20], 3],
      [[28, 28], [48, 10], [10, 0], -3], [[74, 10], [93, 28], [111, -3], 3],
      [[36, 18], [60, 6], [29, -19], -3], [[62, 6], [86, 18], [94, -20], 3],
      [[46, 14], [74, 12], [61, -31], 2],
      [[30, 30], [50, 16], [19, 10], -2], [[72, 16], [92, 30], [102, 9], 2],
      [[40, 28], [62, 16], [42, -6], -2], [[58, 16], [82, 28], [79, -7], 2],
    ]} />
    <path d="M25 37C25 6 95 6 95 37l-8-3H33z" fill={LOIRO.base} /><path d="M78 22c10 3 16 8 17 15l-8-3h-9z" fill={LOIRO.sombra} />
    <path d="M94 34l15 5-4 3 7 5-17-4z" fill="#142a66" />
    <path d="M23 38C31 21 89 21 97 38l-2 7C84 32 36 32 25 45z" fill="#2350b0" /><path d="M97 38l-2 7c-4-5-10-8-17-9.600l1-9c8 2 15 6 18 11.600z" fill="#16357c" /><path d="M27 37c8-9 20-11.500 33-11.500" {...fio('#6b95ee', 1.4)} />
    <path d="M38 22.500c14-3.500 30-3.500 44 0 1.500.5 2 1.500 1.800 3l-1 9c-.3 1.600-1.300 2.200-2.800 1.900-13-2.600-27-2.600-40 0-1.500.3-2.500-.3-2.800-1.900l-1-9c-.2-1.500.3-2.500 1.800-3z" fill="#d5dce5" /><path d="M68 20.300c5 .4 9.500 1.100 14 2.200 1.500.5 2 1.500 1.800 3l-1 9c-.3 1.600-1.300 2.200-2.800 1.900-5-1-10-1.600-15-1.800z" fill="#9aa6b5" /><path d="M39 24.500c10-2.300 20-2.800 29-2.300" {...fio('#fff', 1.6)} />
    <Chama x={60} y={27.500} e={0.66} cor="#46536a" /><path d="M43 27h.1M43.500 32h.1M77 27h.1M76.500 32h.1" {...fio('#5a677c', 2.4)} />
  </>,

  palha: <g transform="translate(3.600 1.500) scale(.94)">
    <path d="M27 39c14-8 52-8 66 0-3 5-10 3-33 3s-30 2-33-3z" fill="#000" opacity=".2" />
    <path d="M30 30C27-13 93-13 90 30z" fill="#f6cf6b" /><path d="M72-1c14 5 19 17 18 31H72c5-10 5-21 0-31z" fill="#d9a03c" /><path d="M38 12c2-7 7-11 13-13" {...fio('#fff0b8', 4)} />
    <path d="M33 12c17-6 37-6 54 0M38 5c14-5 30-5 44 0" {...fio('#c58d2f', 1.1)} /><path d="M46 2c-3 4-5 9-6 14M60-2v17M74 2c3 4 5 9 6 14M53-1c-2 5-3 10-3 16M67-1c2 5 3 10 3 16" {...fio('#c58d2f', 0.9)} />
    <path d="M30.500 17c17 6 42 6 59 0l.6 13H30z" fill="#e02b34" /><path d="M73 20.300c6-.6 11-1.700 16.500-3.300l.6 13H73z" fill="#a3161f" /><path d="M35 21.500c8 2 16 2.600 24 2.500" {...fio('#ff8086', 1.800)} />
    <path d="M3 33c4-10 25-7 57-7s53-3 57 7c2 8-24 10-57 10S1 41 3 33z" fill="#f6cf6b" /><path d="M117 33c2 8-24 10-57 10-21 0-39-.8-49-3 30 1 84 2 106-7z" fill="#d9a03c" />
    <path d="M10 32.500c10-5 90-5 100 0M17 36c16 3.500 70 3.500 86 0" {...fio('#c58d2f', 1.1)} /><path d="M9 31c8-3 18-3.600 28-3.600" {...fio('#fff0b8', 2)} />
    <path d="M24 29l-6 9M38 28l-4 12M52 28l-1.500 13M68 28l1.500 13M82 28l4 12M96 29l6 9" {...fio('#c58d2f', 0.9)} />
  </g>,

  platinado: <>
    <path d="M24.500 43C22 24 36 12 60 12s38 12 35.500 31c-3-5-8-8-14-8h-43c-6 0-11 3-14 8z" fill="#93a3d0" />
    <Mechas cor={PRATA} lista={[
      [[26, 34], [42, 16], [6, 9], -5, 0.14], [[78, 16], [95, 34], [115, 1], 6, 0.14],
      [[30, 24], [52, 8], [19, -13], -6, 0.15], [[70, 8], [91, 26], [102, -19], 7, 0.15],
      [[42, 16], [64, 6], [39, -29], -7, 0.16], [[64, 6], [86, 20], [85, -27], 7, 0.16], [[49, 14], [75, 12], [64, -34], 6, 0.15],
      [[24.500, 41], [41, 27], [13, 25], -3, 0.16], [[80, 27], [95.500, 41], [108, 20], 3, 0.16],
      [[30, 37], [54, 24], [27, -3], -6, 0.18], [[68, 24], [91, 38], [95, 0], 6, 0.18],
      [[56, 34], [80, 30], [77, -8], 6, 0.18], [[42, 36], [70, 35], [51, -13], -7, 0.16],
      [[72, 30], [60, 32], [72, 47], 2, 0.1], [[60, 32], [50, 31], [51, 44], -2, 0.1],
    ]} />
  </>,

  dourado: <>
    <Mechas cor={SUPER} lista={[
      [[25, 40], [40, 16], [5, 24], -6, 0.12], [[80, 16], [95, 40], [116, 18], 6, 0.12],
      [[28, 28], [52, 8], [12, -10], -6, 0.14], [[68, 8], [93, 28], [109, -13], 6, 0.14],
      [[62, 6], [90, 20], [94, -30], 8, 0.16], [[36, 16], [62, 6], [32, -28], -8, 0.16],
      [[44, 14], [78, 12], [59, -34], -6, 0.14],
      [[29, 28], [52, 16], [22, 3], -3, 0.18], [[69, 16], [91, 29], [101, 2], 3, 0.18],
      [[42, 22], [63, 14], [47, -13], -4, 0.18], [[58, 14], [81, 22], [77, -14], 4, 0.18],
    ]} />
    <path d="M24 42C22 20 38 11 60 11s38 9 36 31c-3-8-7-12-13-15-14-5-32-5-46 0-6 3-10 7-13 15z" fill={SUPER.base} /><path d="M80 14.500c11 4 17 13 16 27.500-3-8-7-12-13-15l-7-2c4-3 6-6 4-10.500z" fill={SUPER.sombra} />
    <Mechas solta cor={SUPER} lista={[
      [[34, 20], [24, 33], [25, 53], -1, 0.1], [[86, 20], [96, 33], [95, 53], 1, 0.1],
      [[68, 14], [84, 20], [85, 37], 2, 0.1], [[36, 20], [52, 14], [37, 38], -2, 0.1], [[48, 14], [66, 14], [53, 41], -4, 0.1], [[60, 14], [74, 15], [70, 34], 1, 0.1],
    ]} />
  </>,
}

// Nove caudas em leque: cada uma é uma fita que engorda e termina em ponta.
const caudas = [0, 8, 1, 7, 2, 6, 3, 5, 4].map((i) => {
  const k = (i - 4) / 4, s = Math.sign(k) || 0.6
  const a = k * 1.42, px = 60 + Math.sin(a) * 50, py = 58 - Math.cos(a) * 82
  const f = fita([[60, 112], [60 + Math.sin(a * 1.15) * 26, 92 - Math.cos(a) * 34], [60 + Math.sin(a * 1.12) * 45, 74 - Math.cos(a) * 60], [px - s * 7, py]], (t) => (4 + 10 * Math.sin(Math.PI * Math.min(1, t * 0.95)) ** 1.1) * (1 - t ** 4), 26)
  return { i, toda: area(f, -1, 1), linha: 'M' + f.slice(7).map((q) => lado(q, -1)).join('L') + 'L' + f.slice(7).reverse().map((q) => lado(q, 1)).join('L'), sombra: area(f, 0.25, 1), luz: 'M' + f.slice(9, 18).map((q) => lado(q, -0.5)).join('L'), ponta: area(f.slice(20), -1, 1), pontaS: area(f.slice(20), 0.25, 1) }
})
const bigodes = <path d="M27.500 56c4 .2 7 1.200 10.500 3M28.500 62.500c4-.4 7 0 10.500 1M32 69.500c3-1.400 6-2 9.500-2" {...fio('#26160f', 2.3)} />

const VENDA = 'M23.500 44C31 33.500 89 33.500 96.500 44l-1.300 11.500C86 62.500 34 62.500 24.800 55.500z'
export const MASCARAS = {
  raposa: {
    tras: caudas.map((c) => <g key={c.i}><path d={c.toda} fill="#ff8a2a" /><path d={c.sombra} fill="#e2590f" /><path d={c.ponta} fill="#fff1d6" /><path d={c.pontaS} fill="#f3c99a" /><path d={c.luz} {...fio('#ffc27a', 1.800)} /><path d={c.linha} {...fio('#8a2f06', 1.100)} /></g>),
    frente: <>{bigodes}<g transform={espelho}>{bigodes}</g></>,
  },

  katana: { frente: <g transform="rotate(-6 60 66)">
    <path d="M52 61.500C34 61.500 17 58 3 49c9 13 27 20 49 20z" fill="#f4f7fb" /><path d="M52 65.500c-10 0-19-1.500-27-4.500s-15-7-22-12c9 13 27 20 49 20z" fill="#a9b6c6" /><path d="M50 65c-5 .4-7-1-11-.8s-7-1.600-11-2.400-7-3-10-4.400" {...fio('#fff', 1.300)} /><path d="M52 61.500C34 61.500 17 58 3 49c9 13 27 20 49 20" {...fio('#4d5a6d', 1.200)} />
    <path d="M55 60.500h45c3 0 3 10 0 10H55z" fill="#f6efe0" /><path d="M55 67h46.500c-.2 2-.7 3.500-1.500 3.500H55z" fill="#cbbd9f" />
    {vezes(6, (k) => <path key={k} d={`M${61 + k * 7} 61.500l2.700 4-2.700 4-2.700-4z`} fill="#27324a" />)}<path d="M55 60.500h45M55 70.500h45" {...fio('#27324a', 1.200)} />
    <rect x="49.500" y="56" width="6" height="19" rx="3" fill="#f0bb3a" /><path d="M53 56.300c1.500.4 2.500 1.400 2.500 2.700v13c0 1.300-1 2.300-2.500 2.700z" fill="#a9720c" /><path d="M99.500 59.500h3c2.500 0 2.500 12 0 12h-3z" fill="#f0bb3a" />
  </g> },

  // com a venda os olhos somem de vez, nada escapa por cima
  venda: { semOlhos: true, frente: <>
    <path d={VENDA} fill="#23242f" /><path d="M80 37.400c8 1.400 14 3.600 16.500 6.600l-1.300 11.500c-3 2.400-8.500 4-15.200 5 4-7 4.500-15.500 0-23.100z" fill="#12121a" />
    <path d="M24.600 54c16 5.500 55 5.500 70.800 0l-.2 1.500C86 62.500 34 62.500 24.800 55.500z" fill="#0c0c12" />
    <path d="M27 43.500C38 37 58 36 74 37.500 58 38.500 40 40 27 46z" fill="#454859" />
    <path d="M25 49c11-4 24-5 37-4.500C49 46 36 48 25 51.500zM25 53.500c12-2 22-2 33-.5-12 .1-22 .8-33 2z" fill="#363848" /><path d="M95.500 48c-6-1.500-11-2-17-2 6 1 11 2 17 4zM95 54c-5-.8-9-1-14-.6 5 .6 9 1.200 14 2.300z" fill="#2b2d3b" />
  </> },

  maldicao: { frente: <>
    <path d="M60 31l-3.500-7-5-5.500c-1-1 0-1.600 1-1.200l7.500 4 7.500-4c1-.4 2 .2 1 1.200l-5 5.500z" fill="#1c1013" />
    {[0, 1].map((k) => <g key={k} transform={k ? espelho : undefined}>
      <path d="M36 25c-1 6-4 10-10.500 13 1-1.600 1.600-3 2-4.400 3.500-2 6-5 8.500-8.600zM24.500 50c4 0 7.500 1.600 9.500 5-3-1.500-6-2-9-1.600zM35 71.500c5-1.700 9-.7 12 2.500-3.500-1-7-1-9.600 0z" fill="#1c1013" />
      <g transform="translate(-5.500 -1)"><path d="M35.500 61.500c3.500-4.300 11-4 14.500.5-4 2.800-10.500 2.800-14.500-.5z" fill="#fff" /><circle cx="43" cy="61.300" r="2.500" fill="#e0142a" /><circle cx="43" cy="61.300" r="1" fill="#1c1013" /><path d="M34.500 62c3.500-5 12-4.800 16 .2" {...fio('#1c1013', 2)} /></g>
    </g>)}
  </> },

  rastreador: { frente: <>
    <path d="M61 41c0-3 1.500-5 4.500-5.500 8-1.300 16-1.300 23 0 2.500.4 3.500 2 3.500 4.500v10c0 2-.6 3.500-2 5l-3 3c-1.300 1.200-2.500 1.600-4.500 1.600H70c-2 0-3.500-.6-4.700-2L62.500 54c-1-1.300-1.500-2.600-1.500-4.500z" fill="#37e58a" fillOpacity=".55" /><path d="M61 41c0-3 1.500-5 4.500-5.500 8-1.300 16-1.300 23 0 2.500.4 3.500 2 3.500 4.500v10c0 2-.6 3.500-2 5l-3 3c-1.300 1.200-2.500 1.600-4.500 1.600H70c-2 0-3.500-.6-4.700-2L62.500 54c-1-1.300-1.500-2.600-1.500-4.500z" {...fio('#12a45c', 1.800)} />
    <path d="M65 40.500c.2-1.200 1-1.800 2-2l9-.7-10 13c-.8-3-1.200-7-1-10.300zM79 37.800l3.500.1-12.500 17-2.500-2.500z" fill="#fff" opacity=".6" />
    <path d="M80 43h7M82 46.500h5M80 50h7" {...fio('#065a30', 1.400)} />
    <path d="M89 37.500h7c5.500 0 8.500 4.500 8.500 11S101.500 60 96 60h-6l-3-3c3-5 4-12 2-19.500z" fill="#f1f3f8" /><path d="M97 37.600c5 .5 7.500 5 7.500 10.900S101.500 60 96 60h-3c5-5 6.500-14 4-22.400z" fill="#a5adc0" /><circle cx="96" cy="48.500" r="5" fill="#7b849a" /><circle cx="96" cy="48.500" r="3.200" fill="#ff3b3b" /><circle cx="95" cy="47.500" r="1" fill="#fff" />
    <path d="M99 38l2.500-15" {...fio('#a5adc0', 2.200)} /><circle cx="101.700" cy="21.500" r="2.400" fill="#ff3b3b" />
  </> },
}

const NUVEM = 'M-12 6c-5 0-6.500-6-1.500-7.500C-13-6-7-7.500-4.500-4.500-3-10 5-10.500 7-5c4.500-1.500 8 2.500 6 6 3 1 2 5-1 5z'
const Nuvenzinha = ({ x, y, e = 1 }) => <g transform={`translate(${x} ${y}) scale(${e})`}><path d={NUVEM} fill="#e01b2b" stroke="#fff" strokeWidth="2.200" strokeLinejoin="round" /><path d="M-8 1.500c0-3 4.500-3 4.500 0M1 0c0-4 6-4 6 0" {...fio('#8e0a16', 1.200)} /></g>
export const ROUPAS = {
  nuvem: <>
    <path d={TRONCO} fill="#23212c" /><path d={LADO} fill="#12111a" />
    <path d="M35 107c-3 9-5 20-5 31M87 107c3 9 4 20 4 31" {...fio('#0c0b12', 1.600)} />
    <Nuvenzinha x={41} y={123} /><Nuvenzinha x={83} y={118} e={0.8} />
    <path d="M26 71c-4 11-4 20 0 28 11 5 24 7 34 15 10-8 23-10 34-15 4-8 4-17 0-28-7 14-61 14-68 0z" fill="#2d2a38" /><path d="M94 71c4 11 4 20 0 28-11 5-24 7-34 15v-6c12-7 26-12 34-37z" fill="#191722" />
    <path d="M31 78c-1.500 5-1 10 2 14 10 3 20 5 27 12 7-7 17-9 27-12 3-4 3.500-9 2-14-12 11-46 11-58 0z" fill="#c01626" /><path d="M87 92c3-4 3.500-9 2-14-6 5.500-17 8-29 8v18c7-7 17-9 27-12z" fill="#7d0a16" />
    <path d="M27 74c-2.500 9-2.300 17 .6 23.600" {...fio('#565268', 1.500)} /><path d="M60 114v24" {...fio('#0c0b12', 1.600)} />
  </>,

  pirata: <>
    <path d="M47 101c8 7 16 14 25 24M73 101c-8 7-16 14-25 24" {...fio('#e9a29a', 5)} /><path d="M47 101c8 7 16 14 25 24M73 101c-8 7-16 14-25 24" {...fio('#b85c57', 1.300)} />
    <path d="M40 89c-14 6-22 23-23 49h31c4-15 3-32-1-46z" fill="#e5303a" /><path d="M80 89c14 6 22 23 23 49H72c-4-15-3-32 1-46z" fill="#e5303a" /><path d="M84 91c12 8 18 24 19 47H88c3-18 1-33-4-47z" fill="#a8141f" />
    <path d="M40 89l7 3c4 14 5 31 1 46h-5c4-15 3-31-3-49zM80 89l-7 3c-4 14-5 31-1 46h5c-4-15-3-31 3-49z" fill="#a8141f" /><path d="M31 99c-5 6-8 14-9 23" {...fio('#ff8a8a', 2)} />
    {[104, 114, 124].map((y) => <g key={y}><circle cx={39.500 + (y - 104) * 0.09} cy={y} r="2.700" fill="#ffd34d" /><circle cx={39 + (y - 104) * 0.09} cy={y - 0.700} r=".9" fill="#fff7cf" /></g>)}
    <path d="M17.500 129c24 6.500 61 6.500 85 0l.5 9H17z" fill="#ffc933" /><path d="M86 132c6-.7 11-1.700 16.500-3l.5 9H86zM22 134.500c24 4 50 4 74 0l.4 1.500c-26 4-50 4-74.700 0z" fill="#d98f12" /><path d="M68 129c5-2 9 0 9 4s-4 6-9 4z" fill="#ffd95e" stroke="#d98f12" strokeWidth="1.200" />
  </>,

  capuz: <>
    <path d={TRONCO} fill="#1f2750" /><path d="M84 91c12 9 18 25 19 47H88c2-18 0-34-4-47z" fill="#111736" />
    <path d="M60 104c7 8 9 20 8 34" {...fio('#0c1029', 2.4)} /><circle cx="52" cy="116" r="4.500" fill="#e8b22a" /><path d="M52 116c0-2 3-1 2 1s-5 1-4-2 5-3 6 0" {...fio('#8a5f05', 1.2)} />
    <path d="M24 82c-2-14 74-14 72 0 7 15-15 28-36 28S17 97 24 82z" fill="#cf2230" /><path d="M96 82c7 15-15 28-36 28 14-5 25-14 26-32 6 1 10 2 10 4z" fill="#8f111d" />
    <path d="M31 82c8 13 50 13 58 0 1 9-13 17-29 17S30 91 31 82z" fill="#5f0a13" /><path d="M29 91c5 8 14 13 24 14" {...fio('#f0626c', 2.200)} /><path d="M50 106l-2 14M70 106l2 12" {...fio('#f4f1e8', 2.600)} />
  </>,

  kimono: <>
    <path d={TRONCO} fill="#ff8126" /><path d={LADO} fill="#d2540b" />
    <path d="M38 86c1 16 10 28 22 36 12-8 21-20 22-36-12-5-32-5-44 0z" fill="#2f62d9" /><path d="M82 86c-1 16-10 28-22 36v-6c8-8 13-18 14-33z" fill="#1b3f9c" /><path d="M46 88c3 9 8 15 14 19 6-4 11-10 14-19-8-3-20-3-28 0z" fill="#f6f4ef" /><path d="M46 88c3 9 8 15 14 19 6-4 11-10 14-19" {...fio('#1b3f9c', 2)} />
    <path d="M34 88l5-2c2 15 10 27 23 36l-3 5c-15-9-24-22-25-39z" fill="#ffa052" /><path d="M86 88l-5-2c-2 15-10 27-23 36l3 5c15-9 24-22 25-39z" fill="#e8650f" />
    <path d="M34 88c1 17 10 30 25 39M86 88c-1 17-10 30-25 39" {...fio('#a83e04', 1.300)} />
    <path d="M30 104c-3 7-5 14-6 22M37 115c-2 4-3 8-3 12M90 107c2 6 3 12 3 19M80 120c1 3 1.500 5 1.500 8" {...fio('#b84a08', 1.500)} />
    <path d="M17.700 128c24 6 60 6 84.600 0l.7 10H17z" fill="#2f62d9" /><path d="M84 131c6-.7 12-1.700 18.300-3l.7 10H84z" fill="#1b3f9c" /><path d="M21 132c20 4 40 5 58 3.500" {...fio('#7ea4ff', 1.300)} />
    <circle cx="81" cy="110.500" r="7.500" fill="#fffaf0" stroke="#1a1210" strokeWidth="1.400" /><Chama x={80.500} y={111} e={0.56} cor="#1a1210" />
  </>,
}

// vírgula: uma bolinha com rabinho que segue o anel
const virgula = 'M-1.500-5.300a1.600 1.600 0 1 1 2.900.9C3-4.100 4-3 4.300-1.500 3-2.800 1.500-3.300.2-3.700-.9-3.900-1.500-4.600-1.500-5.300z'
/** Olho de anime: cílio grosso no canto de fora, branco em amêndoa e íris com anel. O esquerdo é o direito espelhado. */
const Olho = ({ children, reflexo = true }) => [0, 1].map((k) => (
  <g key={k} transform={k ? undefined : espelho}>
    <path d="M65 47.500C67 39 78 36 88.500 42c.5 8-4.500 14.500-12.500 14.500-5.500 0-9.500-3.500-11-9z" fill="#fff" />
    <g transform={`translate(76 46.800)${k ? '' : ' scale(-1 1)'}`}>{children}{reflexo && <circle cx="-3.300" cy="-3.800" r="1.800" fill="#fff" />}</g>
    <path d="M64 49.500C65.500 40 77 35.500 90.500 43l4-8.500c-2 1.500-4 2-6 1.700C76 30 64 35 64 49.500z" fill="#0b0b0b" /><path d="M69.500 54.500c4 3 10 3.200 14.500.3" {...fio('#0b0b0b', 1.500)} />
  </g>
))
export const OLHARES = {
  girinos: <Olho><circle r="8.800" fill="#6d0310" /><circle r="7.800" fill="#ee1c2e" /><path d="M-7.700 1a7.800 7.800 0 0 0 15.400 0c-4 3.400-11.400 3.400-15.400 0z" fill="#ff6a58" /><circle r="4.600" fill="none" stroke="#6d0310" strokeWidth=".6" opacity=".7" /><circle r="1.700" fill="#0b0b0b" />{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d={virgula} fill="#0b0b0b" />)}</Olho>,
  infinito: <Olho><circle r="8.800" fill="#0a3f9e" /><circle r="7.800" fill="#279dff" /><path d="M-7.700 1a7.800 7.800 0 0 0 15.400 0c-4 3.400-11.400 3.400-15.400 0z" fill="#a4f1ff" />{vezes(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d="M0-3.600v-3" stroke="#dff8ff" strokeWidth=".8" strokeLinecap="round" />)}<circle r="2.700" fill="#051c47" /><circle cx="3.200" cy="3.400" r="1" fill="#fff" /></Olho>,
}
