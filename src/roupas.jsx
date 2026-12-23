// Guarda-roupa. A luz vem sempre da esquerda: sombra à direita, brilho à esquerda.
const Sombra = ({ d, o = 0.18 }) => <path d={d} fill="#000" opacity={o} />
const Brilho = ({ d, w = 3, o = 0.55 }) => <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity={o} />
const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
const roda = (n, f) => Array.from({ length: n }, (_, i) => f(i, (i / n) * Math.PI * 2))
const n1 = (v) => +v.toFixed(1)

export const CHAPEUS = {
  touca: <>
    <g fill="#f7ead6"><circle cx="60" cy="-6" r="11" />{roda(9, (i, a) => <circle key={i} cx={n1(60 + Math.cos(a) * 10)} cy={n1(-6 + Math.sin(a) * 10)} r="4.5" />)}</g>
    <path d="M27 34C25 1 95 1 93 34z" fill="#cf2f3a" />
    <path d="M30 24l7.500-7 7.500 7 7.500-7 7.500 7 7.500-7 7.500 7 7.500-7 7.500 7" {...fio('#f7ead6', 3.5)} />
    <Sombra d="M76 8c13 5 17 14 17 26H80c2-9 1-18-4-26z" />
    <rect x="23" y="28" width="74" height="15" rx="7.5" fill="#f7ead6" />
    <path d="M32 31v9M40 31v9M48 31v9M56 31v9M64 31v9M72 31v9M80 31v9M88 31v9" {...fio('#d8c3a3', 2.5)} />
  </>,
  bone: <>
    <path d="M27 34C25 0 95 0 93 34z" fill="#1f4fc4" />
    <path d="M40 34C38 14 46 5 60 5s22 9 20 29z" fill="#f4f1e8" />
    <path d="M30 24h8M29 29h9M33 18h7M82 24h8M82 29h9M80 18h7" {...fio('#6f97f2', 1.6)} />
    <path d="M61 30c-8 0-11-6-7-12 2-3 5-4 5-9 6 3 11 8 10 14-1 4-4 7-8 7z" fill="#ff5a26" /><path d="M61 29c-3 0-4-3-2-5s2-2 2-4c4 2 5 9 0 9z" fill="#ffd257" />
    <circle cx="60" cy="5" r="3" fill="#143a86" />
    <path d="M24 36c10-9 62-9 72 0 5 5 3 10-3 8-20-7-46-7-66 0-6 2-8-3-3-8z" fill="#143a86" />
    <path d="M30 38c14-6 46-6 60 0" {...fio('#6f97f2', 1.6)} strokeDasharray="3 3.5" />
  </>,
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
  bruxa: <>
    <path d="M33 32C44 18 47 2 56-14c5-9 19-14 32-7-9 0-13 5-11 11 2 13 5 28 11 42z" fill="#5a3a9a" />
    <path d="M77-10c2 13 5 28 11 42H72c1-15 0-28-3-39 1-6 7-12 19-14-9 0-13 5-11 11z" fill="#402672" />
    <path d="M56 3l10 3M52 12l14 2" {...fio('#402672', 2.5)} />
    <path d="M38 24c13 5 33 5 47 0l3 9H33z" fill="#e8762c" /><rect x="54" y="24" width="12" height="11" rx="2" {...fio('#ffd257', 3)} />
    <path d="M6 37c10-8 98-8 108 0-8 9-100 9-108 0z" fill="#5a3a9a" /><path d="M12 39c20 6 76 6 96 0-14 7-82 7-96 0z" fill="#33205c" />
    <path d="M70 12l6 5M76 12l-6 5" {...fio('#e8762c', 2)} />
  </>,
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

const CABECA = 'M60 17c23 0 36 13 36 32 0 18-14 30-36 30S24 67 24 49c0-19 13-32 36-32z'
// pele: vai por baixo dos olhos e da boca. frente: por cima.
export const ROSTO = {
  redondo: { frente: <>
    <g fill="#bfe6ff" fillOpacity=".3" stroke="#7b3f1a" strokeWidth="4.5"><circle cx="45" cy="47" r="13" /><circle cx="75" cy="47" r="13" /></g>
    <path d="M57 44c2-3 4-3 6 0M32 44l-7-3M88 44l7-3" {...fio('#7b3f1a', 4)} /><path d="M36 39c2-2 4-4 7-4M66 39c2-2 4-4 7-4" {...fio('#d08a4e', 1.8)} /><Brilho d="M39 50l7-8M69 50l7-8" w={2.5} o={0.8} />
  </> },
  escuro: { frente: <>
    <path d="M24 37h72l-1 6-4 2c-1 14-7 18-15 18-9 0-12-6-13-15h-6c-1 9-4 15-13 15-8 0-14-4-15-18l-4-2z" fill="#0d0d10" />
    <path d="M33 43h20c-1 9-4 13-10 13-6 0-9-4-10-13zM67 43h20c-1 9-4 13-10 13-6 0-9-4-10-13z" fill="#34343e" /><path d="M35 44h9l-7 8zM69 44h9l-7 8z" fill="#8f93a6" opacity=".75" /><circle cx="29" cy="40" r="1.5" fill="#d9d9e0" /><circle cx="91" cy="40" r="1.5" fill="#d9d9e0" />
  </> },
  tapaolho: { frente: <>
    <path d="M25 41C44 27 70 30 95 55" {...fio('#1a1512', 4)} />
    <path d="M60 38c8-3 18-2 27 3 1 12-4 20-13 20s-15-9-14-23z" fill="#1a1512" /><path d="M63 41c7-2 14-1 21 3 0 8-4 14-10 14s-11-7-11-17z" {...fio('#6a5a4c', 1.6)} strokeDasharray="2.5 3" />
    <path d="M70 45l8 8M78 45l-8 8" {...fio('#e8e2d4', 2.6)} />
  </> },
  oculos3d: { frente: <>
    <path d="M23 34h74v9l-4 2v16H67l-4-8h-6l-4 8H27V45l-4-2z" fill="#fdfbf4" stroke="#cfcabb" strokeWidth="1.5" />
    <path d="M32 40h21v15H32z" fill="#f0233c" /><path d="M67 40h21v15H67z" fill="#10a5ea" /><path d="M35 42h8l-8 9zM70 42h8l-8 9z" fill="#fff" opacity=".45" />
  </> },
  bigode: { frente: <>
    <path d="M60 56c-5-5-13-3-18 2-4 4-10 4-13 0-2-3 1-5 3-4-1-5-9-4-9 3 0 9 11 13 21 9 7-2 13-4 16-8 3 4 9 6 16 8 10 4 21 0 21-9 0-7-8-8-9-3 2-1 5 1 3 4-3 4-9 4-13 0-5-5-13-7-18-2z" fill="#3a2114" /><path d="M34 63c7 1 14-2 20-5M86 63c-7 1-14-2-20-5" {...fio('#7d4d2f', 1.8)} />
  </> },
  monoculo: { frente: <>
    <path d="M87 53c8 12 6 26-2 40-3 6-2 12 1 18" {...fio('#e0a51f', 2.2)} strokeDasharray="3 2" />
    <circle cx="74" cy="46" r="14" fill="#d3f0ff" fillOpacity=".35" stroke="#e0a51f" strokeWidth="4.5" /><path d="M64 40c2-4 5-6 9-6" {...fio('#fff0b0', 2)} /><Brilho d="M68 50l9-10" w={3} o={0.85} />
    <path d="M37 33c5-3 11-3 16 0" {...fio('#0b0b0b', 3.5)} />
  </> },
  barba: { pele: <>
    <path d="M24 47c0 34 13 57 36 57s36-23 36-57c-5 8-11 11-19 10-6-2-11-3-17-3s-11 1-17 3c-8 1-14-2-19-10z" fill="#c4622a" />
    <path d="M36 72c2 9 6 15 12 21M48 79c1 7 4 13 8 18M60 80v20M72 79c-1 7-4 13-8 18M84 72c-2 9-6 15-12 21" {...fio('#8a3d14', 2.4)} /><path d="M30 58c1 6 2 10 4 14M90 58c-1 6-2 10-4 14" {...fio('#ea9a5a', 2)} />
    <path d="M60 57c-5-3-12-2-16 3 5 3 11 3 16 0 5 3 11 3 16 0-4-5-11-6-16-3z" fill="#e08040" />
  </> },
  curativo: { frente: <g transform="rotate(-28 79 62)">
    <rect x="63" y="56" width="33" height="13" rx="6.5" fill="#e8a877" /><rect x="73" y="56" width="13" height="13" fill="#f6cfa8" />
    <path d="M67 60h.1M67 65h.1M91 60h.1M91 65h.1M77 60h.1M82 60h.1M77 65h.1M82 65h.1" {...fio('#a96a3c', 2)} />
  </g> },
  luta: { pele: <>
    <path d={CABECA} fill="#1246b5" /><path d="M60 17c4 0 8 .4 11 1.200L64 36h-8l-7-17.800c3-.8 7-1.200 11-1.200z" fill="#ffc21a" />
    <path d="M30 47c2-15 22-14 27-3 2 9-5 15-13 14-9 0-15-4-20-13zM90 47c-2-15-22-14-27-3-2 9 5 15 13 14 9 0 15-4 20-13z" fill="#ffc21a" />
    <ellipse cx="46" cy="47" rx="11" ry="8.5" fill="#fff" /><ellipse cx="74" cy="47" rx="11" ry="8.5" fill="#fff" /><ellipse cx="60" cy="66" rx="19" ry="9.5" fill="#e3203a" /><ellipse cx="60" cy="66" rx="15" ry="7" fill="#fff" />
  </> },
  visor: { frente: <>
    <path d="M22 41c20-9 56-9 76 0l-2 15c-20 7-52 7-72 0z" fill="#14141c" /><path d="M27 44c19-7 47-7 66 0l-1 8c-19 6-45 6-64 0z" fill="#28104a" />
    <path d="M30 48h5M39 48h5M48 48h24M76 48h5M85 48h5" {...fio('#ff2f9e', 4)} /><path d="M29 44c18-6 44-6 62 0" {...fio('#4de1ff', 1.8)} /><rect x="93" y="42" width="8" height="13" rx="3" fill="#4de1ff" />
  </> },
}

const elos = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI * (0.98 - i * 0.08)
  return [n1(60 + Math.cos(a) * 31), n1(84 + Math.sin(a) * 26), n1((Math.atan2(Math.cos(a) * 26, -Math.sin(a) * 31) * 180) / Math.PI)]
})
export const PESCOCO = {
  cachecol: <>
    <path d="M70 92l18-3 6 37c-6 3-12 4-18 3z" fill="#a62a35" /><path d="M73 106l17-3M75 116l17-3" {...fio('#f2d9a8', 4)} /><path d="M77 128l1 7M83 128l1 7M89 126l1 7" {...fio('#a62a35', 3)} />
    <path d="M27 80c0-7 66-7 66 0 5 12-4 22-33 22S22 92 27 80z" fill="#cf3a44" /><path d="M35 78l-4 17M47 78l-3 22M60 78v24M73 78l3 22M85 78l4 17" {...fio('#f2d9a8', 4)} />
    <path d="M29 90c18 9 44 9 62 0" {...fio('#8d1f2a', 2.4)} /><path d="M68 88c8-3 16-2 20 2 1 8-4 13-11 13-6 0-11-7-9-15z" fill="#cf3a44" /><path d="M71 92c5-2 10-2 14 0" {...fio('#8d1f2a', 2)} />
  </>,
  borboleta: <>
    <path d="M58 92C50 82 40 78 33 80c-4 6-4 19 0 25 8 2 18-3 25-13zM62 92c8-10 18-14 25-12 4 6 4 19 0 25-8 2-18-3-25-13z" fill="#7a1fa8" />
    <path d="M56 92l-15-5M56 94l-14 5M64 92l15-5M64 94l14 5" {...fio('#4c0d6d', 2.4)} /><g fill="#ffd257"><circle cx="38" cy="85" r="2" /><circle cx="37" cy="94" r="2" /><circle cx="44" cy="99" r="2" /><circle cx="82" cy="85" r="2" /><circle cx="83" cy="94" r="2" /><circle cx="76" cy="99" r="2" /></g>
    <rect x="54" y="85" width="12" height="15" rx="4.5" fill="#9b35cf" /><Brilho d="M57 89v5" w={2} />
  </>,
  gravata: <><path d="M53 82h14l-3 9 7 30-11 10-11-10 7-30z" fill="#b52546" /><path d="M60 91h4l7 30-11 10z" fill="#000" opacity=".16" /><path d="M55 97l9 6M53 107l14 9" {...fio('#ff8aa2', 2.5)} /></>,
  corrente: <>
    {elos.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry={i % 2 ? 1.6 : 3.4} transform={`rotate(${r} ${x} ${y})`} fill="none" stroke={i % 2 ? '#c98a08' : '#ffc526'} strokeWidth="2.8" />)}
    <circle cx="60" cy="122" r="12" fill="#ffc526" /><path d="M60 110a12 12 0 0 1 0 24c5-6 5-18 0-24z" fill="#c98a08" /><path d="M60 129c-6 0-8-5-5-9 2-2 3-3 3-6 5 2 8 6 8 10 0 3-2 5-6 5z" fill="#7d4d00" />
  </>,
  gola: <>
    {roda(15, (i, a) => <ellipse key={i} cx={n1(60 + Math.cos(a) * 34)} cy={n1(87 + Math.sin(a) * 10)} rx="8" ry="6.5" fill={i % 2 ? '#fff' : '#e4e6ec'} stroke="#b4b8c4" strokeWidth="1.5" />)}
    <ellipse cx="60" cy="85" rx="31" ry="9" fill="#f4f5f8" /><path d="M36 90l-5 7M44 93l-3 8M52 94l-1 9M60 95v9M68 94l1 9M76 93l3 8M84 90l5 7" {...fio('#a4a9b8', 1.8)} />
  </>,
  cracha: <>
    <path d="M40 86l17 27M80 86L63 113" {...fio('#19a974', 5)} /><rect x="56" y="107" width="8" height="7" rx="2" fill="#b8bcc4" />
    <rect x="44" y="112" width="32" height="24" rx="3" fill="#fff" stroke="#b8bcc4" strokeWidth="1.5" /><path d="M44 115c0-2 1-3 3-3h26c2 0 3 1 3 3v4H44z" fill="#19a974" /><rect x="48" y="122" width="10" height="11" rx="1.5" fill="#cfd6df" /><circle cx="53" cy="126" r="2.6" fill="#5b6675" /><path d="M48.500 133c0-5 9-5 9 0z" fill="#5b6675" /><path d="M62 124h10M62 129h7" {...fio('#5b6675', 2)} />
  </>,
  camera: <>
    <path d="M37 88c1 11 3 17 6 21M83 88c-1 11-3 17-6 21" {...fio('#7b4a26', 4.5)} />
    <path d="M51 106l3-5h12l3 5z" fill="#8f949c" /><rect x="38" y="105" width="44" height="29" rx="5" fill="#b9bec5" /><rect x="38" y="112" width="44" height="16" fill="#2a2522" />
    <circle cx="60" cy="120" r="11.5" fill="#d5d8dc" /><circle cx="60" cy="120" r="9" fill="#15151b" /><circle cx="60" cy="120" r="5" fill="#2f4f9e" /><circle cx="57" cy="117" r="2" fill="#fff" /><rect x="71" y="107.5" width="7" height="3.5" rx="1" fill="#ffe58a" /><circle cx="44" cy="109" r="2" fill="#e02c3e" />
  </>,
  colete: <>
    <path d="M36 91c-9 7-15 20-17 47h34l3-42c-8-1-14-2-20-5zM84 91c9 7 15 20 17 47H67l-3-42c8-1 14-2 20-5z" fill="#ff6a13" /><path d="M84 91c9 7 15 20 17 47H88c2-18 0-34-4-47z" fill="#c94800" />
    <path d="M23 114h31M66 114h31" fill="none" stroke="#e9f0a2" strokeWidth="6" /><path d="M54 126h12" {...fio('#22242a', 5)} /><rect x="55.5" y="121.5" width="9" height="9" rx="2" fill="#4a4e58" />
  </>,
  medalha: <>
    <path d="M37 87l19 26h8L43 90z" fill="#11823b" /><path d="M83 87l-19 26h-8l21-23z" fill="#ffc526" /><path d="M56 113h8l-4 5z" fill="#1c4fb8" />
    <circle cx="60" cy="123" r="12.5" fill="#ffc526" /><circle cx="60" cy="123" r="9" fill="#e49f0c" /><path d="M57 119l4-2.500v12.500M57 129h8" {...fio('#fff3c4', 2.8)} /><Brilho d="M51 118c1-2 3-4 5-5" w={2} o={0.8} />
  </>,
}
