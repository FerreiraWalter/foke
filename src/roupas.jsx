// Roupas: cobrem o tronco e combinam com qualquer coisa do pescoço, por isso nenhuma já vem com gravata ou colar.
// As de anime ficam em anime.jsx, o casco em tartarugas.jsx, o vestido e a jaqueta em femininas.jsx.
import { useId } from 'react'
import { Chama, Dentro, fio, LADO, Pano, Par, Sombra, TRONCO } from './moldes.jsx'
import { n1, vezes } from './traco.js'

const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }
/** Tronco com a gola aberta: o pescoço aparece. */
const CAMISA = 'M42 86.500c-15 6-24 25-25 51.500h86c-1-26.500-10-45.500-25-51.500-4 9-32 9-36 0z'
const GOLA = 'M42 86.500c4 9 32 9 36 0'
const Gola = ({ cor, linha, w = 3.4 }) => <><path d={GOLA} {...fio(linha, w + 2.2)} /><path d={GOLA} {...fio(cor, w)} /></>
/** Costura entre a manga e o corpo. */
const Mangas = ({ cor, w = 1.5 }) => <path d="M34 106c-3 10-5 21-5 32M86 106c3 10 5 21 5 32" {...fio(cor, w)} />
const Botao = ({ x, y, cor = '#fff', linha, r = 2.2 }) => <><circle cx={x} cy={y} r={r} fill={cor} stroke={linha} strokeWidth="1" /><path d={`M${n1(x - 0.6)} ${y}h.1M${n1(x + 0.6)} ${y}h.1`} {...fio(linha, 0.8)} /></>
/** Colarinho de camisa: duas abas que se encontram no meio. */
const Colarinho = ({ cor, sombra, linha }) => <Par><path d="M60 95L43.500 83.500c-5 2-8.500 4.700-10.500 8.500L46.500 106z" fill={cor} stroke={linha} strokeWidth="1.300" strokeLinejoin="round" /><path d="M46.500 106L60 95l-3-2-11.500 9.500-11-11.500-1.500 1z" fill={sombra} /></Par>
/** Peito aberto em V, com o que aparece por baixo. */
const DECOTE = 'M42 86c1 14 9 26 18 34 9-8 17-20 18-34-6 7-30 7-36 0z'

const Lua = ({ x, y, e = 1, r = 0 }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${e})`} d="M-1-6a6 6 0 1 0 6 7 7 7 0 0 1-6-7z" fill="#ffe48a" />
const Estrela = ({ x, y, e = 1 }) => <path transform={`translate(${x} ${y}) scale(${e})`} d="M0-4l1.200 2.600 2.800.3-2.100 1.900.6 2.800L0 2.200l-2.500 1.400.6-2.800L-4-1.100l2.800-.3z" fill="#fff" />
const Hibisco = ({ x, y, e = 1, g = 0, c }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}>{vezes(5, (k) => <path key={k} transform={`rotate(${k * 72})`} d="M0 0C-5-3-6-8-2-10 0-11 1-10 2-10 6-8 5-3 0 0z" fill={c} />)}<path d="M0 0l5-6" {...fio('#ffe27a', 1.600)} /><circle r="1.600" fill="#8d1238" /></g>
const Palmeira = ({ x, y, g }) => <path transform={`translate(${x} ${y}) rotate(${g})`} d="M0 0c-2-6-1-12 2-17 3 5 3 11 0 17M0 0c-6-3-9-8-10-14 6 2 10 7 11 13M0 0c5-3 9-7 10-13-5 1-9 6-10 13" {...fio('#0d8f7f', 2.200)} />

// ---- plástico-bolha
const BOLHAS = vezes(9, (l) => vezes(11, (c) => [14 + c * 9 + (l % 2) * 4.5, 90 + l * 6.6])).flat()
/** Fita vermelha de embalagem dando a volta no corpo. A palavra acompanha a curva. */
function Fragil() {
  const id = useId()
  return <Dentro d={TRONCO}>
    <path d="M8 104Q60 114 112 104V121Q60 131 8 121z" fill="#1d5878" opacity=".35" transform="translate(0 1.600)" />
    <path d="M8 104Q60 114 112 104V120Q60 130 8 120z" fill="#df2431" /><path d="M88 107.300Q100 106 112 104V120Q100 122.500 90 123.700C90.500 118 90 112.500 88 107.300z" fill="#7a0a16" opacity=".35" />
    <path d="M8 106.200Q60 116.200 112 106.200M8 117.800Q60 127.800 112 117.800" {...fio('#fff', 1.200)} />
    <path id={id} d="M8 115.600Q60 125.600 112 115.600" fill="none" /><text fill="#fff" fontSize="9.600" fontWeight="900" letterSpacing=".7" textAnchor="middle" style={{ userSelect: 'none' }}><textPath href={'#' + id} startOffset="50%">FRÁGIL</textPath></text>
    {[[31, 114.600, 6], [89, 114.600, -6]].map(([x, y, g]) => <g key={x} transform={`translate(${x} ${y}) rotate(${g})`}><path d="M-2.700-4.600h5.400C2.700-1 1.700.5 0 .5S-2.700-1-2.700-4.600z" fill="#fff" /><path d="M0 0v3.500M-2 4h4" {...fio('#fff', 1.200)} /><path d="M.3-4.600l-.9 1.600 1.200.9-.7 1.500" {...fio('#df2431', 0.700)} /></g>)}
    <path d="M22 107c-1 4-1.700 8-2 12" {...fio('#fff', 1.500)} opacity=".45" />
  </Dentro>
}
// ---- boia do pato
// O anel inteiro é uma elipse. A metade da frente vai da borda de fora até a linha onde a boia encosta no corpo:
// `e` anda de uma (1) até a outra (0). Nos lados a linha cai em cima do contorno do corpo, por isso não sobra degrau.
const boia = (nivel, de = 0, ate = 40, some) => vezes(ate - de + 1, (k) => {
  const a = (Math.PI * (k + de)) / 40, x = Math.cos(a), y = Math.sin(a), e = some ? 1 - (1 - nivel) * y ** 0.6 : nivel
  return `${n1(60 - x * (38.500 + 12.500 * e))} ${n1(109 + 1.500 * e + y * (8 + 12.500 * e))}`
})
const faixa = (a) => 'M' + boia(a, 0, 40, a > 0).join('L') + 'L' + boia(1).reverse().join('L') + 'z'
const risco = (...v) => 'M' + boia(...v).join('L')
const PATO = 'M20.500 120.500C16 115.500 16.500 110 21.500 105.500 16 101.500 14.800 94 18.500 88 23 80.500 36 79.500 41.500 87c4.500 6.500 3.500 14-1.500 18.700C42.500 110.500 46.500 114.500 54 116.900L54 121C42 122 30 122 20.500 120.500z'
// ---- paetês em escama
const PAETES = vezes(8, (l) => vezes(17, (c) => [13 + c * 5.6 + (l % 2) * 2.8, 104 + l * 4.8, sorte(l * 17 + c, 3)])).flat()
const SUETER = ['..x...x...x...x...x...x..', '.x.x.x.x.x.x.x.x.x.x.x.x.', 'x...x...x...x...x...x...x']
const PINHEIRO = ['...x...', '..xxx..', '.xxxxx.', '..xxx..', '.xxxxx.', 'xxxxxxx', '...x...']
/** Desenho de tricô: cada x é um ponto em V. */
const Trico = ({ linhas, x, y, cor, e = 3.4 }) => linhas.map((l, i) => [...l].map((c, k) => (c === 'x' ? <path key={`${i}-${k}`} d={`M${n1(x + k * e)} ${n1(y + i * e)}l${n1(e / 2)} ${n1(e * 0.7)} ${n1(e / 2)}-${n1(e * 0.7)}v${n1(e * 0.55)}l-${n1(e / 2)} ${n1(e * 0.7)}-${n1(e / 2)}-${n1(e * 0.7)}z`} fill={cor} /> : null)))

const Osso = ({ d, w = 4.4 }) => <><path d={d} {...fio('#8a8573', w + 1.8)} /><path d={d} {...fio('#f7f2e2', w)} /></>
const ACO = { base: '#c6d0de', sombra: '#8390a6', linha: '#232a38', luz: '#ffffff', ouro: '#ffc93d', ouroS: '#b57a10' }

export const ROUPAS = {
  // ---- do dia a dia
  regata: <g strokeLinejoin="round">
    <path d="M44 85c-3 9-6 14-13 19-6 7-9 20-9.500 34h77c-.5-14-3.500-27-9.500-34-7-5-10-10-13-19-4 12-28 12-32 0z" fill="#17b3a3" stroke="#04453f" strokeWidth="1.500" /><Dentro d="M44 85c-3 9-6 14-13 19-6 7-9 20-9.500 34h77c-.5-14-3.500-27-9.500-34-7-5-10-10-13-19-4 12-28 12-32 0z"><path d="M21 100l12 40H18zM99 100l-12 40h15z" fill="#0a7469" /><Sombra d={LADO} o={0.2} /></Dentro>
    <path d="M44 85c-3 9-6 14-13 19M76 85c3 9 6 14 13 19M44 85c4 12 28 12 32 0" {...fio('#04453f', 5.400)} /><path d="M44 85c-3 9-6 14-13 19M76 85c3 9 6 14 13 19M44 85c4 12 28 12 32 0" {...fio('#fff', 3)} />
    <g transform="translate(60 118) rotate(-14)"><path d="M-13 0h26" {...fio('#04453f', 6)} /><path d="M-11-6v12M11-6v12" {...fio('#04453f', 8)} /><path d="M-16.500-3.500v7M16.500-3.500v7" {...fio('#04453f', 6)} /><path d="M-13 0h26" {...fio('#fff', 3)} /><path d="M-11-6v12M11-6v12" {...fio('#fff', 5)} /><path d="M-16.500-3.500v7M16.500-3.500v7" {...fio('#ffd23e', 3.200)} /></g><path d="M34 109c-3 5-5 11-6 18" {...fio('#8ff2e6', 1.900)} />
  </g>,

  camiseta: <>
    <Pano d={CAMISA} cor="#2a2730" linha="#08070a" o={0.35}><path d="M30 127l4 11M42 131l1 7M80 129l-2 9" {...fio('#15131a', 2)} /><g transform="translate(60 117)"><Chama x={0} y={3} e={1.750} cor="#ff4a1c" /><Chama x={0.500} y={7} e={1.180} cor="#ffa02e" /><Chama x={0.500} y={11} e={0.640} cor="#ffe99a" /></g></Pano>
    <Mangas cor="#08070a" /><Gola cor="#45414f" linha="#08070a" /><path d="M30.500 101c-3 5-5 11-6.500 18" {...fio('#7c7690', 2)} />
  </>,

  flanela: <>
    <path d="M42 86c-3 16-2 36 2 52h32c4-16 5-36 2-52-6 9-30 9-36 0z" fill="#fdfcf7" stroke="#8d8a80" strokeWidth="1.200" /><path d="M42 86.500c5 9.500 31 9.500 36 0" {...fio('#cfcabb', 2.600)} />
    <Pano d="M42 86.500c-15 6-24 25-25 51.500h30c-4-15-6-33-5-51.500zM78 86.500c15 6 24 25 25 51.500H73c4-15 6-33 5-51.500z" cor="#c8272f" linha="#3a0509"><g stroke="#3a0509" strokeWidth="5.500" opacity=".55" fill="none"><path d="M22 84v56M35 84v56M86 84v56M99 84v56M10 101h40M10 116h40M10 131h40M72 101h40M72 116h40M72 131h40" /></g><path d="M28.500 84v56M42 84v56M79.500 84v56M92.500 84v56M10 108.500h40M10 123.500h40M72 108.500h40M72 123.500h40" stroke="#ffd98a" strokeWidth="1.100" fill="none" opacity=".85" /></Pano>
    <Par><path d="M42 85c-6 2.500-9.500 5.500-11.500 10l11 9 6-7c-3-3.500-4.800-7.300-5.500-12z" fill="#dd3a42" stroke="#3a0509" strokeWidth="1.300" strokeLinejoin="round" /></Par>{[108, 120, 132].map((y) => <Botao key={y} x={76} y={y} linha="#3a0509" />)}
  </>,

  camisa10: <>
    <Pano d={CAMISA} cor="#ffd42b" linha="#6b4a00" sombra="#b06e00" o={0.45}><path d="M17 121l15-3-1 20H14zM103 121l-15-3 1 20h17z" fill="#ffd42b" /><path d="M15 129.500l17-2.500M105 129.500L88 127" {...fio('#0f8f45', 4.500)} strokeLinecap="butt" /><path d="M45 88l-6 50M75 88l6 50" {...fio('#fff1a8', 1.200)} opacity=".8" /></Pano>
    <Mangas cor="#b98500" /><path d={GOLA} {...fio('#053f1d', 6.500)} /><path d={GOLA} {...fio('#0f9b4b', 4.300)} /><path d="M54 92.500L60 101l6-8.500" fill="#0f9b4b" stroke="#053f1d" strokeWidth="1.300" strokeLinejoin="round" />
    <path d="M45.500 113l6-4.500V134M61 113.500c0-7 14-7 14 0v14c0 7-14 7-14 0z" {...fio('#053f1d', 7.500)} /><path d="M45.500 113l6-4.500V134M61 113.500c0-7 14-7 14 0v14c0 7-14 7-14 0z" {...fio('#12a552', 4.600)} /><path d="M80 98l4-1.500 4 1.500v4.500c0 2.500-2 4-4 5-2-1-4-2.500-4-5z" fill="#2353c7" stroke="#0b1f57" strokeWidth="1.100" strokeLinejoin="round" /><Chama x={84} y={103} e={0.300} cor="#fff" />
  </>,

  pijama: <>
    <Pano d={CAMISA} cor="#6f8fe8" linha="#1d2c66"><Lua x={29} y={112} e={1.100} r={-15} /><Lua x={76} y={106} e={0.900} r={20} /><Lua x={88} y={130} e={1} /><Lua x={46} y={130} e={1} r={30} /><Estrela x={40} y={107} /><Estrela x={27} y={129} e={0.800} /><Estrela x={90} y={114} e={0.900} /><Estrela x={74} y={124} /><Estrela x={49} y={115} e={0.700} /><path d="M35 120c0-3 4-3.500 5-1.200 2-1 4 .5 3.500 2.700H36c-1.700 0-2-1.300-1-1.500zM70 134c0-3 4-3.500 5-1.200 2-1 4 .5 3.500 2.700H71c-1.700 0-2-1.300-1-1.500z" fill="#dfe8ff" /></Pano>
    <Mangas cor="#3d58ac" /><path d="M60 98v40" {...fio('#1d2c66', 4)} strokeLinecap="butt" /><path d="M60 98v40" {...fio('#dfe8ff', 1.700)} strokeLinecap="butt" />
    <Par><path d="M60 100c-8-4-13-9-16.500-16-6 2.500-9.500 6-11 10.500 5 7 13 12 22.500 14z" fill="#8facf5" stroke="#1d2c66" strokeWidth="1.300" strokeLinejoin="round" /><path d="M35.500 95.500c4.500 5 11 9 18.500 10.500" {...fio('#fff', 1.500)} /></Par>{[113, 124.500, 135].map((y) => <Botao key={y} x={60} y={y} linha="#1d2c66" r={2.500} />)}
  </>,

  moletom: <>
    <Pano cor="#f0b13a" linha="#5e3903" sombra="#a85e00" o={0.5}><path d="M10 80h100v26c-32 7-68 7-100 0z" fill="#3a3350" /><path d="M10 107c32 7 68 7 100 0" {...fio('#fff6df', 3.500)} /></Pano>
    <path d="M36 138l5-15h38l5 15z" fill="#e29a1c" stroke="#5e3903" strokeWidth="1.400" strokeLinejoin="round" /><path d="M41 123l-4 13M79 123l4 13" {...fio('#fff1c4', 1.200)} strokeDasharray="2 2" /><path d="M34 112c-3 9-4.500 18-4.700 26M86 112c3 9 4.500 18 4.700 26" {...fio('#a86c08', 1.500)} />
    <path d="M25 83c-3-13 73-13 70 0 6 13-11 23-35 23S19 96 25 83z" fill="#4a4266" stroke="#15112a" strokeWidth="1.500" /><path d="M95 83c6 13-11 23-35 23-3 0-6-.2-9-.5 18-3 32-12 35.500-28.500 5 1.500 8 3.500 8.500 6z" fill="#2b2542" /><path d="M31 82c8 13 50 13 58 0 1 9-12 17-29 17S30 91 31 82z" fill="#1c1730" /><path d="M29 91c4 6 10 10 18 12" {...fio('#9a8fc8', 2)} />
    <path d="M50 103c-2 6-2 12-1 17M70 103c2 5 2 10 1 14" {...fio('#15112a', 3.800)} /><path d="M50 103c-2 6-2 12-1 17M70 103c2 5 2 10 1 14" {...fio('#fff6df', 2)} /><path d="M49 118.500v3M71 115.500v3" {...fio('#c9cede', 2.800)} />
  </>,

  florida: <>
    <Pano d="M42 86.500c-15 6-24 25-25 51.500h86c-1-26.500-10-45.500-25-51.500-1 8-8 19-18 27-10-8-17-19-18-27z" cor="#19c0b4" linha="#04403c">
      {[[26, 108, 30], [44, 122, -20], [82, 134, 10], [97, 112, -40], [73, 118, 60], [22, 132, 80]].map(([x, y, g]) => <Palmeira key={x} x={x} y={y} g={g} />)}<Hibisco x={34} y={116} e={0.950} c="#ff4f7d" /><Hibisco x={25} y={98} e={0.700} g={40} c="#ffd23e" /><Hibisco x={47} y={134} e={0.900} g={20} c="#ffd23e" /><Hibisco x={85} y={104} e={0.850} g={-20} c="#ff4f7d" /><Hibisco x={77} y={128} e={0.950} g={50} c="#fff" /><Hibisco x={97} y={124} e={0.850} g={10} c="#ffd23e" /><Hibisco x={29} y={137} e={0.700} g={70} c="#fff" />
    </Pano>
    <Mangas cor="#0a7a72" /><path d="M60 113.500V138" {...fio('#04403c', 1.500)} /><Par><path d="M42 85c-6 2.500-10 6-12 10.500 5 6 11 10 19 12l3.500-5.500c-5-5-9-11-10.500-17z" fill="#2fdccf" stroke="#04403c" strokeWidth="1.300" strokeLinejoin="round" /></Par>{[119, 131].map((y) => <Botao key={y} x={63.500} y={y} cor="#fff3cf" linha="#04403c" />)}
  </>,

  jardineira: <>
    <Pano d={CAMISA} cor="#fdfaf0" linha="#6d6453">{[94, 103, 112, 121, 130].map((y) => <path key={y} d={`M10 ${y}q50 7 100 0`} {...fio('#e23d4a', 4.200)} />)}</Pano><Mangas cor="#a89d85" /><Gola cor="#e23d4a" linha="#5a0a14" w={2.800} />
    <g strokeLinejoin="round"><Par><path d="M44 112l-9.500-22 6.500-3.500 9.500 22z" fill="#3e6fbf" stroke="#0f2450" strokeWidth="1.400" /></Par><path d="M41 109h38l2 17c6 1 11 2 16 4l3 8H20l3-8c5-2 10-3 16-4z" fill="#4a7fd4" stroke="#0f2450" strokeWidth="1.500" /><path d="M73 109h6l2 17c6 1 11 2 16 4l3 8H77c0-10-1.500-19-4-29z" fill="#2c549c" /><path d="M43.500 111.500h33M25 132c5-1.700 9-2.700 14-3.300M81 128.700c5 .6 9 1.600 14 3.300" {...fio('#ffd98a', 1.100)} strokeDasharray="2 1.800" />
      <path d="M50 116h20v10c0 3-20 3-20 0z" fill="#3e6fbf" stroke="#0f2450" strokeWidth="1.300" /><path d="M51.500 118.500h17" {...fio('#ffd98a', 1)} strokeDasharray="2 1.800" /><path d="M64 116c0-5-.5-8-2-11" {...fio('#2c8f3f', 1.700)} />{vezes(6, (k) => <ellipse key={k} transform={`rotate(${k * 60} 61.500 103)`} cx="61.500" cy="99" rx="1.900" ry="3.200" fill="#fff" stroke="#7c7f92" strokeWidth=".7" />)}<circle cx="61.500" cy="103" r="2" fill="#ffc526" stroke="#8a5b00" strokeWidth=".7" />
      {[45.500, 74.500].map((x) => <g key={x}><circle cx={x} cy="113" r="3.200" fill="#ffc93d" stroke="#5f3a02" strokeWidth="1.200" /><path d={`M${x - 1.300} 112h1`} {...fio('#fff', 1.200)} /></g>)}</g>
  </>,

  jaleco: <g strokeLinejoin="round">
    <path d={DECOTE} fill="#7fb2ea" stroke="#1d3c66" strokeWidth="1.200" /><path d="M60 95v24" {...fio('#1d3c66', 1.300)} /><Colarinho cor="#a5cdf7" sombra="#5f93cc" linha="#1d3c66" />
    <path d="M42 86c-15 6-24 25.500-25 52h41V118c-9-8-15-20-16-32zM78 86c15 6 24 25.500 25 52H62V118c9-8 15-20 16-32z" fill="#fbfcfe" stroke="#56627a" strokeWidth="1.500" /><path d="M84 91c12 9 18 25 19 47H87c2-18 0-34-3-47z" fill="#c3ccdb" /><Mangas cor="#93a0b8" />
    <Par><path d="M42 85c-5 2-8 5-9.500 9l6 6-4 3L58 122v-5C49 109 43 98 42 85z" fill="#fff" stroke="#56627a" strokeWidth="1.300" /></Par><path d="M60 119v19" {...fio('#56627a', 1.300)} />
    <path d="M69 118h18l-1 15H70z" fill="#eef2f8" stroke="#56627a" strokeWidth="1.300" /><path d="M72.500 120V110M76.500 120v-8" {...fio('#1a2438', 3.400)} strokeLinecap="butt" /><path d="M72.500 120V110M76.500 120v-8" {...fio('#e8344a', 1.700)} strokeLinecap="butt" /><path d="M80 120v-10.500h5V120z" fill="#d9fbe0" stroke="#1a2438" strokeWidth="1.100" /><path d="M80.600 114.500h3.800v5h-3.800z" fill="#36d86a" /><path d="M82 112.500h.1M83.500 107h.1M81.500 104h.1" {...fio('#36d86a', 1.900)} /><path d="M69 120h18" {...fio('#56627a', 1.300)} /><path d="M66 126h.1M66 135h.1" {...fio('#56627a', 2.600)} />
  </g>,

  roupao: <g strokeLinejoin="round">
    <Pano d="M42 86.500c-15 6-24 25-25 51.500h86c-1-26.500-10-45.500-25-51.500-1 12-8 24-18 32-10-8-17-20-18-32z" cor="#f29db6" linha="#6d1f3a" sombra="#a33d62" o={0.5}>{vezes(70, (i) => <path key={i} d={`M${n1(16 + sorte(i, 1) * 88)} ${n1(92 + sorte(i, 2) * 46)}h.1`} {...fio('#ffd3e0', 1.700)} />)}</Pano><Mangas cor="#c4597c" />
    <path d="M78 86c-1 16-14 32-30 42l6 6c17-10 32-28 34-44-3-2-6-3-10-4z" fill="#fff4f7" stroke="#6d1f3a" strokeWidth="1.400" /><path d="M42 86c1 16 14 32 32 43l-5 7C50 126 34 107 32 90c3-2 6-3 10-4z" fill="#fff4f7" stroke="#6d1f3a" strokeWidth="1.400" /><path d="M34.500 91c3 16 16 32 34 42l3-3.500C54 118 42 103 40 87z" fill="#f3d3dd" />
    <path d="M18 125.500c26 6 58 6 84 0l1 9c-27 6-59 6-86 0z" fill="#fff4f7" stroke="#6d1f3a" strokeWidth="1.400" /><path d="M54 128c-7-6-14-4-14 1s8 6 14 2M58 128c5-7 13-6 13-1s-7 6-13 3" fill="#fff4f7" stroke="#6d1f3a" strokeWidth="1.400" /><path d="M54 133l-5 6M59 133l4 6" {...fio('#6d1f3a', 5)} /><path d="M54 133l-5 6M59 133l4 6" {...fio('#fff4f7', 2.600)} /><rect x="51.500" y="126" width="9" height="8" rx="3" fill="#f3d3dd" stroke="#6d1f3a" strokeWidth="1.300" />
    <path d="M79 112c-4 0-6 2-6 5h16c0-4-2-6-5-6 2-5-6-6-5 1z" fill="#ffd42b" stroke="#6b4a00" strokeWidth="1.200" /><path d="M76.500 110l-3.500 1.300 3.500 1z" fill="#ff7a1a" stroke="#6b4a00" strokeWidth=".8" /><path d="M80 109.500h.1" {...fio('#1a1410', 1.500)} /><path d="M72 116.500h18l-1 8H73z" fill="#f29db6" stroke="#6d1f3a" strokeWidth="1.300" />
  </g>,

  sueter: <>
    <Pano d={CAMISA} cor="#c9253a" linha="#3f0610"><Trico linhas={SUETER} x={17.500} y={97} cor="#fff5e6" /><path d="M10 110h100v28H10z" fill="#1d6b45" /><path d="M10 110h100" {...fio('#fff5e6', 1.800)} strokeDasharray="2 1.500" />{[14, 38, 62, 86].map((x) => <Trico key={x} linhas={PINHEIRO} x={x} y={112} cor="#fff5e6" e={2.900} />)}<path d="M36.500 117h.1M60.500 117h.1M84.500 117h.1M36.500 128h.1M60.500 128h.1M84.500 128h.1" {...fio('#ffd23e', 3)} /><path d="M10 135.500h100" {...fio('#c9253a', 5)} strokeLinecap="butt" /></Pano>
    <Mangas cor="#3f0610" /><path d={GOLA} {...fio('#3f0610', 9)} /><path d={GOLA} {...fio('#c9253a', 6.500)} /><path d="M44 86.500l-1.500 5M49.500 90l-1 5M56 91.800l-.3 5M64 91.800l.3 5M70.500 90l1 5M76 86.500l1.500 5" {...fio('#7e1020', 1.500)} />
  </>,

  puffer: <g strokeLinejoin="round">
    <path d="M36 88c-12 3-20 11-21 21-3 2-4 6-2.500 9-2.500 3-2.500 7-.5 9.500-1.500 3-2 7-1.500 10.500h99c.5-3.500 0-7.500-1.500-10.500 2-2.500 2-6.500-.5-9.500 1.500-3 .5-7-2.500-9-1-10-9-18-21-21z" fill="#8f5cf5" stroke="#26104f" strokeWidth="1.600" /><path d="M84 88c12 3 20 11 21 21 3 2 4 6 2.500 9 2.500 3 2.500 7 .5 9.500 1.500 3 2 7 1.500 10.500H88c4-18 3-36-4-50z" fill="#5f31b8" />
    <path d="M15 109c14 6 30 7 45 6 15 1 31 0 45-6M12.500 118c14 6 31 7 47.500 6 16.500 1 33.500 0 47.500-6M12 127.500c14 6 31 7 48 6 17 1 34 0 48-6" {...fio('#26104f', 1.700)} /><path d="M15.500 111.500c5 2 11 3.300 17 4M13.500 120.500c5 2 11 3.300 17 4M13 130c5 2 10 3.200 16 4" {...fio('#5f31b8', 2)} /><path d="M21 104.500c2-5 6-8.500 12-10.500M18 114.500c4 1.800 9 3 14 3.500M17.500 123.500c4 1.800 8 3 13 3.500M42 109c5 .8 10 1 14 .9" {...fio('#dcc4ff', 2.700)} /><path d="M36 111c-1 9-1.500 18-1.500 27M85 111c1 9 1.500 18 1.500 27" {...fio('#26104f', 1.200)} opacity=".5" />
    <path d="M60 98v40" {...fio('#26104f', 5)} strokeLinecap="butt" /><path d="M60 98v40" {...fio('#ffd23e', 2.600)} strokeLinecap="butt" strokeDasharray="1.600 1.200" /><path d="M29 84c-2-10 64-10 62 0 3 10-8 18-31 18S26 94 29 84z" fill="#a175ff" stroke="#26104f" strokeWidth="1.600" /><path d="M91 84c3 10-8 18-31 18-2.500 0-5 0-7-.3 17-2 29-9 31.500-22 4 1 6 2.300 6.500 4.300z" fill="#6f3fd0" /><path d="M33 84c8 10 46 10 54 0 0 7-10 12-27 12s-27-5-27-12z" fill="#2c1560" /><path d="M31 90c4 5 9 8 16 9.500" {...fio('#dcc4ff', 2.400)} /><path d="M58 101h4.500l-.7 9h-3z" fill="#ffd23e" stroke="#5f3a02" strokeWidth="1.100" />
  </g>,

  terno: <g strokeLinejoin="round">
    <path d={DECOTE} fill="#fdfdfb" stroke="#7b8096" strokeWidth="1.200" /><path d="M60 95v24" {...fio('#b9bdca', 1.400)} /><path d="M60 102h.1M60 110h.1" {...fio('#7b8096', 2.300)} /><Colarinho cor="#fff" sombra="#ccd0dc" linha="#7b8096" />
    <path d="M42 86c-15 6-24 25.500-25 52h43v-19C50 111 43 99 42 86zM78 86c15 6 24 25.500 25 52H60v-19c10-8 17-20 18-33z" fill="#2c3e66" stroke="#0a1226" strokeWidth="1.500" /><path d="M84 91c12 9 18 25 19 47H87c2-18 0-34-3-47z" fill="#18233f" /><path d="M24 110v28M29 102v36M34 97v41M39 112v26M44 116v22M49 119v19M71 119v19M76 116v22M81 112v26M86 97v41M91 102v36M96 110v28" {...fio('#5d74a8', 0.700)} opacity=".7" /><Mangas cor="#0a1226" />
    <path d="M42 85c-5 2-9 5-11 9l7 7-5 4 27 24v-10C50 111 43 99 42 85z" fill="#38507f" stroke="#0a1226" strokeWidth="1.400" /><path d="M78 85c5 2 9 5 11 9l-7 7 5 4-27 24v-10c10-8 17-20 18-34z" fill="#223257" stroke="#0a1226" strokeWidth="1.400" /><path d="M36 94c1.500-2 3.300-3.500 5.500-4.800M37 107.500l12 11" {...fio('#8fa8dc', 1.600)} />
    <path d="M60 129v9" {...fio('#0a1226', 1.400)} /><Botao x={56.500} y={133.500} cor="#ffc93d" linha="#5f3a02" r={2.500} /><path d="M79 116l3-6 3.500 3.500L89 109l1 7z" fill="#e8344a" stroke="#4d0612" strokeWidth="1.100" /><path d="M78 116.500h13" {...fio('#0a1226', 2)} />
  </g>,

  blazer: <g strokeLinejoin="round">
    <path d="M43 87c0 16 7 28 17 36 10-8 17-20 17-36-6 8-28 8-34 0z" fill="#fff8f2" stroke="#8d7a86" strokeWidth="1.200" /><path d="M46 103c9 5 19 5 28 0M49 109c7 4 15 4 22 0" {...fio('#dccbd4', 1.400)} />
    <path d="M42 86C24 88 12 94 11 104c-1 11 1 23 4 34h45v-16C50 113 43 101 42 86zM78 86c18 2 30 8 31 18 1 11-1 23-4 34H60v-16c10-9 17-21 18-36z" fill="#f3559c" stroke="#560a33" strokeWidth="1.600" /><path d="M89 88.500c12 3 19.500 8 20 15.500 1 11-1 23-4 34H87c4-17 5-34 2-49.500z" fill="#b82a6c" /><path d="M31 106c-2 10-2.500 21-1.500 32M89 106c2 10 2.500 21 1.500 32" {...fio('#560a33', 1.500)} />
    <path d="M42 85c-6 .7-11 2.500-14 5l7 10-6 4 31 28v-10C50 113 43 101 42 85z" fill="#ff86bd" stroke="#560a33" strokeWidth="1.400" /><path d="M78 85c6 .7 11 2.500 14 5l-7 10 6 4-31 28v-10c10-9 17-21 18-37z" fill="#d93d83" stroke="#560a33" strokeWidth="1.400" /><path d="M15 103c1-5 6-8.500 13-10.500M33 105.500l14 13" {...fio('#ffd3e6', 2.200)} />
    <Botao x={55.500} y={133} cor="#ffc93d" linha="#5f3a02" r={2.700} /><Botao x={66.500} y={133} cor="#ffc93d" linha="#5f3a02" r={2.700} /><g transform="translate(84 97)">{vezes(6, (k) => <circle key={k} cx={n1(Math.cos(k * 1.047) * 3.600)} cy={n1(Math.sin(k * 1.047) * 3.600)} r="2" fill="#e9fbff" stroke="#4d7f99" strokeWidth=".8" />)}<circle r="2.500" fill="#ffc93d" stroke="#5f3a02" strokeWidth=".9" /></g>
  </g>,

  paete: <g strokeLinejoin="round">
    <Dentro d="M26 105c11-5 24-2 34 6 10-8 23-11 34-6 6 10 9 21 10 33H16c1-12 4-23 10-33z"><path d="M10 95h100v45H10z" fill="#8f1d63" />{PAETES.map(([x, y, s], k) => <circle key={k} cx={n1(x)} cy={n1(y)} r="3.100" fill={s > 0.86 ? '#fff' : s > 0.6 ? '#ffb3dc' : s > 0.28 ? '#ee4fa6' : '#c22c84'} stroke="#6b1048" strokeWidth=".7" />)}<path d="M88 100h20v40H80c6-12 9-26 8-40z" fill="#3d0428" opacity=".38" /></Dentro>
    <path d="M26 105c11-5 24-2 34 6 10-8 23-11 34-6 6 10 9 21 10 33H16c1-12 4-23 10-33z" {...fio('#4d0632', 1.600)} /><path d="M26 105c11-5 24-2 34 6 10-8 23-11 34-6" {...fio('#ffd3ec', 1.500)} transform="translate(0 2)" />
    <path d="M36 88c-4 5-6.500 10.500-7.500 16M84 88c4 5 6.500 10.500 7.500 16" {...fio('#4d0632', 3.800)} /><path d="M36 88c-4 5-6.500 10.500-7.500 16M84 88c4 5 6.500 10.500 7.500 16" {...fio('#ffd3ec', 1.800)} strokeDasharray=".1 2.600" />
    {[[34, 117, 1.100], [77, 124, 1.300], [51, 129, 0.900], [89, 110, 0.800]].map(([x, y, e]) => <path key={x} transform={`translate(${x} ${y}) scale(${e})`} d="M0-7C.7-2 2-.7 7 0 2 .7.7 2 0 7-.7 2-2 .7-7 0-2-.7-.7-2 0-7z" fill="#fff" />)}
  </g>,

  colete: <g strokeLinejoin="round">
    <path d="M42 86c-14 6-23 25-25 52h36c3-15 1-33-11-52zM78 86c14 6 23 25 25 52H67c-3-15-1-33 11-52z" fill="#ff6f1a" stroke="#5e2000" strokeWidth="1.500" /><path d="M84 90c12 9 18 25 19 48H88c2-18 1-34-4-48z" fill="#c74a00" />
    <path d="M18.800 121.500c11 2.500 23 2.500 35.700.5M65.500 122c12.700 2 24.700 2 35.700-.5M35 91c5 10 8 20 8.500 31M85 91c-5 10-8 20-8.500 31" {...fio('#5e2000', 8.500)} strokeLinecap="butt" /><path d="M18.800 121.500c11 2.500 23 2.500 35.700.5M65.500 122c12.700 2 24.700 2 35.700-.5M35 91c5 10 8 20 8.500 31M85 91c-5 10-8 20-8.500 31" {...fio('#e6ff4a', 6.500)} strokeLinecap="butt" /><path d="M18.800 121.500c11 2.500 23 2.500 35.700.5M65.500 122c12.700 2 24.700 2 35.700-.5M35 91c5 10 8 20 8.500 31M85 91c-5 10-8 20-8.500 31" {...fio('#f7fbff', 2.200)} strokeLinecap="butt" />
    <path d="M26 104c-3 5-4.500 10-5.500 15" {...fio('#ffc199', 2)} /><path d="M52 131h16" {...fio('#1a1c22', 6)} strokeLinecap="butt" /><rect x="55" y="126.500" width="10" height="9" rx="2" fill="#4a4e58" stroke="#1a1c22" strokeWidth="1.300" /><path d="M57 129.500h4" {...fio('#aab0bd', 1.400)} />
  </g>,

  // ---- fantasias
  esqueleto: <>
    <Pano cor="#1d1b25" linha="#060509" o={0.4}><path d="M36 98c-4 10-7 23-7.500 42M84 98c4 10 7 23 7.500 42" {...fio('#0c0a11', 1.600)} /></Pano>
    <Osso d="M60 96v42" w={5} /><path d="M56 102.500h8M56 110.500h8M56 118.500h8M56 126.500h8M56 134.500h8" {...fio('#8a8573', 1.500)} />
    <Osso d="M56 97c-8-4-15-4-21 1M64 97c8-4 15-4 21 1" w={3.600} /><Osso d="M57 106c-9-4-18-2-19 4 0 3 2 5 4 5M63 106c9-4 18-2 19 4 0 3-2 5-4 5M57 114c-7-2-14 0-14 5 0 3 2 4 4 4M63 114c7-2 14 0 14 5 0 3-2 4-4 4M57 122c-5-1-9 1-9 4.500 0 2 1 3 3 3M63 122c5-1 9 1 9 4.500 0 2-1 3-3 3" w={3.200} />
    <Osso d="M28 106c-3 9-4.500 18-5 27M92 106c3 9 4.500 18 5 27" w={4.200} /><path transform="translate(73.500 104.500) scale(.72) rotate(12)" d="M0 7C-9 1-9-6-4.500-7-2-7.500-.5-6 0-4.500.5-6 2-7.500 4.500-7 9-6 9 1 0 7z" fill="#f0304c" stroke="#5a0615" strokeWidth="1.700" />
  </>,

  dino: {
    tras: <g strokeLinejoin="round">{[[60, -7, 0], [40, -3, -24], [80, -3, 24], [23, 10, -48], [97, 10, 48], [13, 29, -72], [107, 29, 72]].map(([x, y, r]) => <path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M-9 14C-7 4-4-4 0-13 4-4 7 4 9 14z" fill="#ff9d2e" stroke="#5e2c00" strokeWidth="1.500" />)}<path d="M60 4C30 4 12 24 14 52c1 16 8 30 18 38h56c10-8 17-22 18-38C108 24 90 4 60 4z" fill="#5cc04a" stroke="#143f12" strokeWidth="1.600" /><path d="M94 16c9 9 13 21 12 36-1 16-8 30-18 38H76c16-20 22-46 18-74z" fill="#348a2c" /><path d="M20 40c2-10 7-18 15-23" {...fio('#c9f5a5', 2.800)} /><path d="M18 62h.1M22 72h.1M20 52h.1" {...fio('#348a2c', 3.600)} /></g>,
    frente: <><Pano cor="#5cc04a" linha="#143f12" sombra="#143f12" o={0.32}><path d="M28 104h.1M24 114h.1M31 113h.1M26 125h.1M90 112h.1M95 122h.1M32 97h.1" {...fio('#348a2c', 4)} /></Pano><Dentro><path d="M60 88c-17 0-24 18-24 34 0 8 1 16 3 22h42c2-6 3-14 3-22 0-16-7-34-24-34z" fill="#f4f0b8" stroke="#143f12" strokeWidth="1.500" /><path d="M74 94c7 7 10 18 10 28 0 8-1 16-3 22h-9c4-18 5-35 2-50z" fill="#cfc782" /><path d="M40 105c12 4 28 4 40 0M37 116c15 5 31 5 46 0M36.500 127c15 5 32 5 47 0" {...fio('#a39a55', 1.500)} /></Dentro>
      <Par><path d="M27 116c-5 2-7 7-5 12 1 3 4 4 7 3 5-1 9-5 9-10-1-5-6-7-11-5z" fill="#6fd45c" stroke="#143f12" strokeWidth="1.500" strokeLinejoin="round" /><path d="M23.500 130l-1 4M28 131.500l.5 4M32.500 130l2 3.500" {...fio('#143f12', 4)} /><path d="M23.500 130l-1 4M28 131.500l.5 4M32.500 130l2 3.500" {...fio('#fff', 2)} /></Par></>,
  },

  caixa: {
    tras: <g strokeLinejoin="round"><path d="M22 96l-9-14h28l5 14zM98 96l9-14H79l-5 14z" fill="#a87436" stroke="#432a0c" strokeWidth="1.500" /></g>,
    frente: <g strokeLinejoin="round">
      <path d="M17 97h80v43H17z" fill="#dba864" stroke="#432a0c" strokeWidth="1.600" /><path d="M97 97l9-6v49h-9z" fill="#94622b" stroke="#432a0c" strokeWidth="1.600" /><path d="M17 97l9-6h80l-9 6z" fill="#6b431b" stroke="#432a0c" strokeWidth="1.500" /><path d="M17 97L8 110h78l11-13z" fill="#edc386" stroke="#432a0c" strokeWidth="1.600" /><path d="M52 97l-4 13h13l3-13z" fill="#fff3cf" opacity=".85" /><path d="M20 100h28M14 107h20" {...fio('#fff0d0', 1.500)} />
      <path d="M17 113c22 2 50 2 80 0" {...fio('#000', 3)} opacity=".12" />
      <g transform="rotate(-2 40 124)"><rect x="23" y="115" width="27" height="19" rx="2" fill="#fffdf4" stroke="#232026" strokeWidth="1.700" /><path d="M27 130c0-12 19-12 19 0" {...fio('#232026', 1.500)} /><path d="M36.500 130l5-7" {...fio('#e8344a', 2)} /><path d="M29 125l1.500 1M36.500 119.500v2M44 125l-1.500 1" {...fio('#232026', 1.200)} /></g>
      <g stroke="#232026" strokeWidth="1.500"><circle cx="60" cy="119" r="3.700" fill="#ff4a3a" /><circle cx="71" cy="118.500" r="3.700" fill="#ffd23e" /><circle cx="82" cy="119" r="3.700" fill="#3fc95a" /></g><path d="M57 128h28M57 132.500c4-3 5 3 9 0s5 3 9 0 5 2 10-.5" {...fio('#232026', 1.600)} /><path d="M91 118v8M88.500 120.500L91 118l2.500 2.500" {...fio('#8a5a22', 1.600)} />
    </g>,
  },

  bolha: <>
    <Pano d={TRONCO} cor="#bfe0f2" linha="#4f7f99" sombra="#1d5878" o={0.3}>{BOLHAS.map(([x, y], k) => <g key={k}><circle cx={n1(x)} cy={n1(y)} r="3.700" fill="#dff2fc" stroke="#7db0ca" strokeWidth=".9" /><path d={`M${n1(x + 2.800)} ${n1(y - 0.500)}a2.900 2.900 0 0 1-3.300 3.200`} {...fio('#8bbdd6', 1.300)} /><circle cx={n1(x - 1.200)} cy={n1(y - 1.300)} r="1" fill="#fff" /></g>)}</Pano>
    <path d="M30 98c-2.500 4-4.500 8.500-5.700 13" {...fio('#fff', 2.200)} opacity=".9" />
    <Fragil />
  </>,

  // boia de piscina: a volta de trás passa por baixo do boneco, a da frente por cima. Pato e rabo nascem do próprio anel
  patinho: {
    tras: <g strokeLinejoin="round">
      <ellipse cx="60" cy="110.500" rx="51" ry="20.500" fill="#ffcf26" stroke="#5a3a00" strokeWidth="1.700" /><Dentro d="M10 110.500a50 19.500 0 0 1 100 0 50 19.500 0 0 1-100 0z"><path d={TRONCO} {...fio('#d99a00', 5)} /></Dentro>
      <path d="M97 100.500C101 96 103 90.500 102.500 84.500c3.500 1.700 5.700 4.200 6.700 7.300 1.200-.7 2.500-1 4-.8 1 6.500-.5 12.500-3.700 17.500-4 1-9-2-12.500-8z" fill="#ffcf26" /><path d="M97 100.500C101 96 103 90.500 102.500 84.500c3.500 1.700 5.700 4.200 6.700 7.300 1.200-.7 2.500-1 4-.8 1 6.300-.4 11.500-3 16" {...fio('#5a3a00', 1.700)} /><path d="M103 101c2.200-2.700 3.500-5.700 4-9M106.500 103.500c1.800-2.300 3-4.800 3.600-7.500" {...fio('#c98a00', 1.300)} />
    </g>,
    frente: <g strokeLinejoin="round">
      <Dentro><path d={risco(-0.140, 3, 37)} {...fio('#000', 5)} opacity=".2" /><path d={risco(1.120)} {...fio('#000', 5)} opacity=".2" /></Dentro>
      <path d={faixa(0)} fill="#ffcf26" /><path d={faixa(0.600)} fill="#efab08" /><path d={faixa(0.840)} fill="#cf8c00" />
      <path d={risco(0)} {...fio('#5a3a00', 1.700)} /><path d={risco(1)} {...fio('#5a3a00', 1.700)} />
      <path d={risco(0.480, 19, 37)} {...fio('#c98a00', 1)} strokeDasharray="2.300 2.200" /><path d={risco(0.220, 19, 24)} {...fio('#fff6c9', 2.400)} /><path d={risco(0.220, 26, 26.500) + 'h.1'} {...fio('#fff6c9', 2.400)} /><path d={risco(0.620, 1, 4)} {...fio('#fff6c9', 2)} />
      <path transform="translate(6.500 7.500) scale(.92)" d="M69.500 121.500c3.500-5.500 12-8 23-7.700-.6 2.500-1.800 4.300-3.500 5.500 1 .1 1.900.4 2.700.9-1.300 2.200-3.200 3.600-5.500 4.300.6.4 1 .9 1.300 1.500-6 3.500-14.500 2-18-4.500z" fill="#ffe06b" stroke="#5a3a00" strokeWidth="1.400" /><path d="M75.500 120.700c3.500-2 7.500-3.200 12-3.700M77 124c2.800-1.200 5.800-1.800 9-1.900" transform="translate(6.500 7.500) scale(.92)" {...fio('#c98a00', 1.200)} />
      <path d={PATO} fill="#ffcf26" /><Dentro d={PATO}><path d="M39 78c9 10 6 21-2.500 27 2 4.500 4.500 7.700 8 9.800 3 1.500 6 2.200 10 2.400L62 78z" fill="#efab08" /></Dentro><path d={PATO.slice(0, PATO.indexOf('L'))} {...fio('#5a3a00', 1.700)} /><path d="M23.500 107c4.500 2.300 9.500 2.500 14.500.700" {...fio('#c98a00', 1.300)} />
      <path d="M19.500 99.500c-2.500 2-6 2.700-9.700 2-.5 2 .4 3.500 2.700 4 4 .8 8-.5 10.500-3.500z" fill="#d9480a" stroke="#5a1c00" strokeWidth="1.300" /><path d="M21 93.300c-3.800-1-7.200 0-9.500 2.600-1.200 1.400-2.700 2.400-4.500 2.900 3.700 2.700 10.500 3.200 15.500.7 1.700-2 1.200-5-1.500-6.200z" fill="#ff7a1a" stroke="#5a1c00" strokeWidth="1.300" /><path d="M13 96.700c1.300-1.300 3-1.900 4.900-1.900" {...fio('#ffc08a', 1.400)} /><path d="M17.500 97.500h.1" {...fio('#5a1c00', 1.200)} />
      <circle cx="28.500" cy="94" r="4.300" fill="#fff" stroke="#5a3a00" strokeWidth="1.300" /><circle cx="27.300" cy="95.100" r="2.300" fill="#14100c" /><circle cx="26.500" cy="94.300" r=".8" fill="#fff" /><path d="M23.600 92.900a5 5 0 0 1 9.800 0c-3.100.9-6.700.9-9.800 0z" fill="#efab08" stroke="#5a3a00" strokeWidth="1.300" />
      <path d="M21.500 88.500c2.200-2.500 5-3.700 8.500-3.700M20.700 112.500c-.2 1.900.2 3.700 1.200 5.400" {...fio('#fff6c9', 2.200)} />
    </g>,
  },

  sushi: <g strokeLinejoin="round">
    <Pano cor="#fbfaf4" linha="#6d6a5c" sombra="#7d7a68" o={0.35}>{vezes(90, (i) => <ellipse key={i} transform={`translate(${n1(15 + sorte(i, 1) * 90)} ${n1(88 + sorte(i, 2) * 50)}) rotate(${n1(sorte(i, 3) * 180)})`} rx="3.400" ry="1.900" fill="#fff" stroke="#cbc7b4" strokeWidth=".8" />)}</Pano>
    <path d="M25 80c-9 6-14 15-15 25 0 6 6 8 12 6 6 4 13 3 17-1 7 4 15 4 21 0 6 4 14 4 21 0 4 4 11 5 17 1 6 2 12 0 12-6-1-10-6-19-15-25-14 8-56 8-70 0z" fill="#ff8450" stroke="#6b1f04" strokeWidth="1.700" /><path d="M95 80c9 6 14 15 15 25 0 6-6 8-12 6-6 4-13 3-17-1-3 1.700-6 2.700-9 3C84 104 90 92 88 83z" fill="#d9531f" /><path d="M20 90c0 7 2 13 6 18M32 87c-1 8 1 15 6 21M46 89c-1 7 0 13 3 19M60 90v19M74 89c1 7 0 13-3 19M88 87c1 8-1 15-6 21M100 90c0 7-2 13-6 18" {...fio('#ffd0b4', 2.400)} /><path d="M15 98c1-4 3-8 6-11" {...fio('#fff', 2.200)} opacity=".85" />
    <path d="M47 82h26l1 56H46z" fill="#1c3b2a" stroke="#06140c" strokeWidth="1.600" /><path d="M66 82h7l1 56h-9c1.500-18 2-38 1-56z" fill="#0f2418" />{vezes(26, (i) => <path key={i} d={`M${n1(48.500 + sorte(i, 6) * 22)} ${n1(90 + sorte(i, 7) * 46)}l${n1(2 + sorte(i, 8) * 2)}-1`} {...fio('#3f7355', 1)} />)}
  </g>,

  aquario: <g strokeLinejoin="round">
    <Pano cor="#d9f3fb" linha="#3d7f99" sombra="#063f66" o={0.28}>
      <path d="M10 103c8-3 16 3 25 0s16 3 25 0 16 3 25 0 16 3 25 0v40H10z" fill="#38b6e8" /><path d="M10 117h100v24H10z" fill="#1b8ac9" opacity=".6" />
      <path d="M10 131c12-3 25 1 50-1s38-1 50 1v10H10z" fill="#e8c47c" />{vezes(22, (i) => <circle key={i} cx={n1(17 + i * 4.100)} cy={n1(133.500 + sorte(i, 1) * 3)} r={n1(1.500 + sorte(i, 2))} fill={['#ff7d9d', '#fff3cf', '#7ddb8f', '#b98a3e'][i % 4]} />)}
      <path d="M30 133c-5-7 3-10-1-18M35 133c4-6-2-9 1-14M90 133c4-7-4-11 0-19" {...fio('#0b5c33', 5)} /><path d="M30 133c-5-7 3-10-1-18M35 133c4-6-2-9 1-14M90 133c4-7-4-11 0-19" {...fio('#35c76a', 2.900)} />
      <path d="M10 103c8-3 16 3 25 0s16 3 25 0 16 3 25 0 16 3 25 0" {...fio('#fff', 1.900)} opacity=".9" />
    </Pano>
    <path d="M73 118c5-7 11-8 13-6-2 3-2 9 0 12-3 1-9 0-13-6z" fill="#ff9d2e" stroke="#6b2a00" strokeWidth="1.400" /><path d="M46 118c4-9 21-11 29 0-8 11-25 9-29 0z" fill="#ff7a1a" stroke="#6b2a00" strokeWidth="1.500" /><path d="M47 120c7 5 19 5 27 0-8 8-23 7-27 0z" fill="#d14d00" /><path d="M57 110c2-5 8-6 12-4-1 3-2 5-3 6.500" fill="#ff9d2e" stroke="#6b2a00" strokeWidth="1.300" /><path d="M59 112.500c2 3.500 2 7.500 0 11M66 113c1.500 3 1.500 6.500 0 9.500" {...fio('#fff3e0', 2)} /><circle cx="52" cy="116.500" r="2.600" fill="#fff" stroke="#6b2a00" strokeWidth=".9" /><circle cx="51.600" cy="116.700" r="1.200" fill="#1a1410" />
    <g {...fio('#fff', 1.300)}><circle cx="43" cy="112" r="1.900" /><circle cx="40" cy="106" r="1.300" /><circle cx="80" cy="108" r="1.600" /></g><path d="M29.500 100c-3 6-5.500 13-6.700 21M27 125c-.2 2-.3 3-.4 4.500" {...fio('#fff', 3.200)} opacity=".9" />
    <ellipse cx="60" cy="89" rx="27" ry="6.500" fill="#9fd9ee" stroke="#3d7f99" strokeWidth="1.600" /><ellipse cx="60" cy="89.500" rx="22" ry="4" fill="#2b8db5" /><path d="M36 91c5 2.700 11 4 18 4.300" {...fio('#fff', 1.900)} />
  </g>,

  armadura: <g strokeLinejoin="round">
    <path d={TRONCO} fill={ACO.sombra} stroke={ACO.linha} strokeWidth="1.500" /><path d="M22 122l11-3M21 129l12-2M98 122l-11-3M99 129l-12-2" {...fio(ACO.linha, 1.400)} />
    <path d="M36 92c7 5 41 5 48 0 4 9 4 24-1 34l-23 13-23-13c-5-10-5-25-1-34z" fill={ACO.base} stroke={ACO.linha} strokeWidth="1.600" /><path d="M60 96c9 0 18-1 24-4 4 9 4 24-1 34l-23 13z" fill={ACO.sombra} /><path d="M60 95.500V139" {...fio(ACO.linha, 1.400)} /><path d="M41 98c-1.500 8-1 17 1.500 24" {...fio(ACO.luz, 3)} /><path d="M37 126c7-3 14-1 23 6 9-7 16-9 23-6" {...fio(ACO.linha, 3.800)} /><path d="M37 126c7-3 14-1 23 6 9-7 16-9 23-6" {...fio(ACO.ouro, 2)} />
    <path d="M60 100l9 4v9c0 6-5 9-9 11-4-2-9-5-9-11v-9z" fill="#b3202f" stroke={ACO.linha} strokeWidth="1.400" /><path d="M60 100l9 4v9c0 6-5 9-9 11z" fill="#7d0f1c" /><path d="M60 100l9 4v9c0 6-5 9-9 11-4-2-9-5-9-11v-9z" {...fio(ACO.ouro, 1.200)} /><Chama x={60} y={113} e={0.680} cor={ACO.ouro} />
    <Par><path d="M37 87C22 88 11 99 11 114c5 3 10 3 14 1 5 1 10-1 13-5 3-7 3-16-1-23z" fill={ACO.base} stroke={ACO.linha} strokeWidth="1.600" /><path d="M13 107c9 4 19 1 26-6M17 99c7 3 15 0 21-6" {...fio(ACO.linha, 1.300)} /><path d="M11 114c5 3 10 3 14 1 5 1 10-1 13-5l.7-4c-4 4-9 6-14 5-4 1-9 1-13.200-1z" fill={ACO.ouro} stroke={ACO.linha} strokeWidth="1.200" /><path d="M19 97c4-4.500 9-7 15-7.500" {...fio(ACO.luz, 2.400)} />{[[21, 106], [31, 102]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.500" fill={ACO.ouro} stroke={ACO.linha} strokeWidth=".7" />)}</Par>
    <path d="M36 80c8 7 40 7 48 0l2.500 11c-9 9-44 9-53 0z" fill={ACO.base} stroke={ACO.linha} strokeWidth="1.600" /><path d="M72 84c5-1 9-2.200 12-4l2.500 11c-3.500 3.300-9 5.300-15 6 1.500-4 1.700-8.500.5-13z" fill={ACO.sombra} /><path d="M34 90c9 8 43 8 52 0" {...fio(ACO.ouro, 1.900)} /><path d="M38.500 86c4 2 9 3.200 14 3.700" {...fio(ACO.luz, 1.900)} />
  </g>,

  astronauta: {
    tras: <g strokeLinejoin="round"><path d="M15 88c0-5 3-8 8-8h74c5 0 8 3 8 8v52H15z" fill="#aab4c6" stroke="#2b3345" strokeWidth="1.600" /><path d="M92 80h5c5 0 8 3 8 8v52H92z" fill="#7a859b" /><circle cx="60" cy="42" r="51" fill="#a8dcff" fillOpacity=".16" stroke="#dfeaf7" strokeWidth="3.500" /><circle cx="60" cy="42" r="52.500" {...fio('#2b3345', 1.200)} opacity=".7" /><path d="M17 26C23 11 35 1 50-2" {...fio('#fff', 5)} opacity=".9" /><path d="M58-3.500h6" {...fio('#fff', 5)} opacity=".9" /><path d="M103 58c-3 8-7 14-12 19" {...fio('#fff', 3)} opacity=".45" /></g>,
    frente: <g strokeLinejoin="round">
      <Pano cor="#f3f6fb" linha="#2b3345" sombra="#5a6b8c" o={0.38}><path d="M14 119c7-1.500 13-1 18 1l-1 8c-6-2-12-2.500-18-1zM106 119c-7-1.500-13-1-18 1l1 8c6-2 12-2.500 18-1z" fill="#ff6a2b" /></Pano><Mangas cor="#7f8ca6" w={1.800} /><path d="M27 104c-2.500 4-4 8.500-5 13" {...fio('#fff', 2.400)} />
      <path d="M30 84c10-8 50-8 60 0 3 5 2 9-2 12-14 6-42 6-56 0-4-3-5-7-2-12z" fill="#c4ccd9" stroke="#2b3345" strokeWidth="1.600" /><path d="M90 84c3 5 2 9-2 12-6 2.600-14 4-22 4.400 10-5 14-12 13-20.400 5 .8 9 2.200 11 4z" fill="#8590a6" /><path d="M33 88.500c13 7 41 7 54 0" {...fio('#2b3345', 1.400)} /><path d="M35 94c4 1.500 9 2.500 14 3" {...fio('#fff', 2)} /><path d="M37 91.500h.1M48 94h.1M60 94.800h.1M72 94h.1M83 91.500h.1" {...fio('#ffc93d', 3)} />
      <rect x="42" y="107" width="36" height="25" rx="4" fill="#dfe5ee" stroke="#2b3345" strokeWidth="1.600" /><path d="M71 107h3c2.500 0 4 1.500 4 4v17c0 2.500-1.500 4-4 4h-4c2-8 2-17 1-25z" fill="#a4aec0" /><rect x="46" y="111" width="17" height="10" rx="1.500" fill="#0f2a22" stroke="#2b3345" strokeWidth="1.200" /><path d="M48 116.500h3l1.500-3 2.500 5 1.500-2h4.500" {...fio('#4dff9d', 1.400)} /><circle cx="70" cy="113.500" r="2.700" fill="#ff4a3a" stroke="#2b3345" strokeWidth="1.100" /><circle cx="70" cy="121" r="2.700" fill="#ffd23e" stroke="#2b3345" strokeWidth="1.100" /><path d="M47 126h4M54 126h4M61 126h4" {...fio('#4673e0', 3)} />
      <path d="M42 116c-7 0-10 4-10 10v12M78 116c7 0 10 4 10 10v12" {...fio('#2b3345', 5.500)} /><path d="M42 116c-7 0-10 4-10 10v12M78 116c7 0 10 4 10 10v12" {...fio('#4673e0', 3)} strokeDasharray="2.600 1.200" strokeLinecap="butt" />
    </g>,
  },
}
