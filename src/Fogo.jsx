import { useEffect, useRef } from 'react'
import { CORES } from '../shared/loja.js'

// O fogo é uma matriz de pontos com 5 trechos, um por lugar na roda.
// Cada trecho sobe conforme a pessoa queima as atividades; lugar vago é buraco.
export const LUGARES_NA_RODA = [2, 1, 3, 0, 4] // quem chega primeiro fica no meio
const PERFIL = [0.66, 0.88, 1, 0.84, 0.62]
const ALCANCE = [0.05, 0.4, 0.66, 0.97]

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const PALETA = Object.fromEntries(Object.entries(CORES).map(([k, c]) => {
  const base = rgb(c.base)
  // 8 tons: do carvão até quase branco na raiz da chama
  return [k, Array.from({ length: 8 }, (_, i) => {
    const q = i / 7
    const v = base.map((b) => (q < 0.7 ? b * (0.35 + q * 0.93) : b + (255 - b) * (q - 0.7) * 1.9))
    return `rgb(${v.map((n) => Math.round(Math.min(255, n))).join()})`
  })]
}))

const alcance = (n) => {
  const i = Math.min(2, Math.floor(n))
  return ALCANCE[i] + (ALCANCE[i + 1] - ALCANCE[i]) * (n - i)
}

/** chamas: [{ cor, n: 0..3 }] na ordem de chegada */
export function Fogo({ chamas, colunas = 80, linhas = 46, parado = false, soUma = false, ...props }) {
  const ref = useRef()
  const alvo = useRef(chamas)
  alvo.current = chamas
  const assinatura = parado || matchMedia('(prefers-reduced-motion: reduce)').matches ? JSON.stringify(chamas) : ''

  useEffect(() => {
    const tela = ref.current
    const ctx = tela.getContext('2d')
    const fixo = assinatura !== ''
    const calor = new Float32Array(colunas * (linhas + 1))
    const origem = new Uint8Array(colunas * (linhas + 1)) // de que trecho veio cada fagulha
    const niveis = [0, 0, 0, 0, 0]
    const antes = []
    const susto = [0, 0, 0, 0, 0] // caiu lenha: o trecho dispara e depois assenta
    const porTrecho = colunas / 5

    const passo = () => {
      const donos = []
      if (soUma) donos.push(...Array(5).fill(alvo.current[0]))
      else alvo.current.forEach((c, i) => (donos[LUGARES_NA_RODA[i]] = c))
      for (let t = 0; t < 5; t++) {
        const n = donos[t]?.n ?? 0
        if (antes[t] !== undefined && n > antes[t]) susto[t] = 1
        antes[t] = n
        susto[t] *= 0.93
        niveis[t] += (n - niveis[t]) * (fixo ? 1 : 0.12 + susto[t] * 0.3)
      }
      for (let x = 0; x < colunas; x++) {
        const t = Math.floor(x / porTrecho)
        const u = (x + 0.5) / porTrecho - t
        const altura = linhas * alcance(niveis[t]) * PERFIL[t] * (0.5 + 0.5 * Math.sin(Math.PI * u)) * (1 + susto[t] * 0.7)
        const perda = 2 / Math.max(1, altura)
        origem[linhas * colunas + x] = t
        calor[linhas * colunas + x] = donos[t] ? 0.82 + Math.random() * 0.18 : 0
        for (let y = 0; y < linhas; y++) {
          const vento = Math.floor(Math.random() * 3) - 1
          const de = Math.min(colunas - 1, Math.max(0, x + vento))
          calor[y * colunas + x] = Math.max(0, calor[(y + 1) * colunas + de] - Math.random() * perda)
          origem[y * colunas + x] = origem[(y + 1) * colunas + de]
        }
      }
      return donos
    }
    const pintar = (donos) => {
      const passoPx = tela.width / colunas
      ctx.clearRect(0, 0, tela.width, tela.height)
      for (let y = 0; y < linhas; y++) for (let x = 0; x < colunas; x++) {
        const q = calor[y * colunas + x]
        const dono = donos[origem[y * colunas + x]]
        if (q < 0.04 || !dono) continue
        ctx.fillStyle = PALETA[dono.cor][Math.min(7, Math.floor(q * 8))]
        ctx.beginPath()
        ctx.arc((x + 0.5) * passoPx, (y + 0.5) * passoPx, passoPx * (0.14 + 0.32 * Math.sqrt(q)), 0, 7)
        ctx.fill()
      }
    }
    const medir = () => {
      const l = Math.round(tela.clientWidth * Math.min(2, devicePixelRatio))
      if (!l) return
      tela.width = l
      tela.height = Math.round((l * linhas) / colunas)
    }

    let donos
    if (fixo) for (let i = 0; i < linhas * 2; i++) donos = passo()
    const olho = new ResizeObserver(() => { medir(); if (donos) pintar(donos) })
    olho.observe(tela)
    medir()
    if (fixo) { pintar(donos); return () => olho.disconnect() }

    let quadro
    let ultimo = 0
    const rodar = (agora) => {
      quadro = requestAnimationFrame(rodar)
      if (agora - ultimo < 60) return
      ultimo = agora
      donos = passo()
      pintar(donos)
    }
    quadro = requestAnimationFrame(rodar)
    return () => { cancelAnimationFrame(quadro); olho.disconnect() }
  }, [assinatura, colunas, linhas])

  return <canvas ref={ref} className="fogo" style={{ aspectRatio: `${colunas} / ${linhas}` }} aria-hidden="true" {...props} />
}
