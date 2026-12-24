import { useEffect, useRef } from 'react'
import { CORES } from '../shared/loja.js'

// O fogo é uma matriz de pontos com um trecho por lugar na roda: 5, ou mais quando a sala passa disso.
// Cada trecho sobe conforme a pessoa queima as atividades; lugar vago é buraco.
/** Em que trecho, de n, fica cada pessoa por ordem de chegada: quem chega primeiro fica no meio. */
export function doMeio(n) {
  const longe = (i) => Math.abs(i - (n - 1) / 2)
  return Array.from({ length: n }, (_, i) => i).sort((a, b) => longe(a) - longe(b) || a - b)
}
const PERFIL = [0.66, 0.88, 1, 0.84, 0.62]
/** A altura do contorno da fogueira no trecho t de n. */
const contorno = (t, n) => {
  const p = (t / (n - 1)) * 4, i = Math.min(3, Math.floor(p))
  return PERFIL[i] + (PERFIL[i + 1] - PERFIL[i]) * (p - i)
}
const ALCANCE = [0.05, 0.4, 0.66, 0.97]

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const PALETA = Object.fromEntries(Object.entries(CORES).map(([k, c]) => {
  const base = rgb(c.base), ponta = rgb(c.ponta ?? c.base)
  // 8 tons: do carvão até quase branco na raiz da chama. A de duas cores troca de uma para a outra no caminho.
  return [k, Array.from({ length: 8 }, (_, i) => {
    const q = i / 7
    const t = Math.min(1, Math.max(0, (q - 0.38) / 0.3))
    const v = base.map((b, e) => ponta[e] + (b - ponta[e]) * t).map((b) => (q < 0.7 ? b * (0.35 + q * 0.93) : b + (255 - b) * (q - 0.7) * 1.9))
    return v.map((n) => Math.round(Math.min(255, n)))
  })]
}))

// Os pontos são escritos direto nos pixels, a partir de moldes prontos: sai igual em qualquer navegador
// e não pede milhares de círculos por quadro ao celular.
const NIVEIS = 24
const LARGURA_MAX = 1800
/** Um molde por tamanho de ponto e por posição dentro do pixel: só a cobertura, de 0 a 255. */
function fazerMoldes(passo) {
  const fases = passo < 8 ? 4 : 1 // ponto miúdo precisa cair entre dois pixels, senão a malha entorta
  const lado = Math.ceil(passo) + 1
  const moldes = Array.from({ length: NIVEIS }, (_, n) => {
    const raio = passo * (0.14 + 0.32 * Math.sqrt((n + 0.5) / NIVEIS))
    return Array.from({ length: fases * fases }, (_, f) => {
      const cx = passo / 2 + (f % fases) / fases, cy = passo / 2 + Math.floor(f / fases) / fases
      return Uint8Array.from({ length: lado * lado }, (_, i) => {
        const longe = Math.hypot((i % lado) + 0.5 - cx, Math.floor(i / lado) + 0.5 - cy)
        return Math.round(255 * Math.min(1, Math.max(0, raio - longe + 0.5)))
      })
    })
  })
  return { moldes, fases, lado }
}
const TONS = Object.fromEntries(Object.entries(PALETA).map(([k, tons]) => [k, Array.from({ length: NIVEIS }, (_, n) => {
  const [r, g, b] = tons[Math.floor(((n + 0.5) / NIVEIS) * 8)]
  return (b << 16) | (g << 8) | r
})]))

const alcance = (n) => {
  const i = Math.min(2, Math.floor(n))
  return ALCANCE[i] + (ALCANCE[i + 1] - ALCANCE[i]) * (n - i)
}

/** chamas: [{ cor, n: 0..3 }] na ordem de chegada. */
export function Fogo({ chamas, colunas = 80, linhas = 46, parado = false, soUma = false, ...props }) {
  const ref = useRef()
  const alvo = useRef(chamas)
  alvo.current = chamas
  const trechos = soUma ? 5 : Math.max(5, chamas.length)
  const assinatura = parado ? JSON.stringify(chamas) : ''

  useEffect(() => {
    const tela = ref.current
    const ctx = tela.getContext('2d')
    const fixo = assinatura !== ''
    // com "Reduzir movimento" ligado o fogo continua vivo, só não dispara quando cai lenha
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
    const calor = new Float32Array(colunas * (linhas + 1))
    const origem = new Uint8Array(colunas * (linhas + 1)) // de que trecho veio cada fagulha
    const niveis = Array(trechos).fill(0)
    const antes = []
    const susto = Array(trechos).fill(0) // caiu lenha: o trecho dispara e depois assenta
    const porTrecho = colunas / trechos
    const lugares = doMeio(trechos)
    const cheia = !soUma && trechos > 5 // na sala cheia, quem não fez não parte a fogueira: as vizinhas se espalham até ali, mais baixas
    const altos = niveis.map((_, t) => contorno(t, trechos))

    let direto = true // sem subir aos poucos: usado para abrir já aceso

    const passo = () => {
      const donos = []
      if (soUma) donos.push(...Array(trechos).fill(alvo.current[0]))
      else alvo.current.forEach((c, i) => (donos[lugares[i]] = c))
      for (let t = 0; t < trechos; t++) {
        const n = donos[t]?.n ?? 0
        if (antes[t] !== undefined && n > antes[t] && !calmo) susto[t] = 1
        antes[t] = n
        susto[t] *= 0.93
        niveis[t] += (n - niveis[t]) * (direto ? 1 : 0.12 + susto[t] * 0.3)
      }
      for (let x = 0; x < colunas; x++) {
        const t = Math.floor(x / porTrecho)
        const u = (x + 0.5) / porTrecho - t // de 0 a 1 na largura da chama
        let dono = t
        let altura = linhas * alcance(niveis[t]) * altos[t] * (0.5 + 0.5 * Math.sin(Math.PI * u)) * (1 + susto[t] * 0.7)
        if (cheia && niveis[t] < 1) for (const [v, longe] of [[t - 1, u], [t + 1, 1 - u]]) {
          const emprestada = donos[v]?.n ? linhas * alcance(niveis[v]) * altos[v] * (0.6 - 0.45 * longe) * (1 - niveis[t]) : 0
          if (emprestada > altura) { altura = emprestada; dono = v }
        }
        const perda = 2 / Math.max(1, altura)
        origem[linhas * colunas + x] = dono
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
    let pixels, imagem, jogo
    const pintar = (donos) => {
      if (!imagem) return
      const { width: larg, height: alt } = imagem
      const { moldes, fases, lado } = jogo
      const passoPx = larg / colunas
      const tons = donos.map((d) => d && TONS[d.cor])
      pixels.fill(0)
      for (let y = 0; y < linhas; y++) for (let x = 0; x < colunas; x++) {
        const q = calor[y * colunas + x]
        const cor = tons[origem[y * colunas + x]]
        if (q < 0.04 || !cor) continue
        const n = Math.min(NIVEIS - 1, Math.floor(q * NIVEIS))
        const px = x * passoPx + (fases === 1 ? 0.5 : 0), py = y * passoPx + (fases === 1 ? 0.5 : 0)
        const ox = Math.floor(px), oy = Math.floor(py)
        const molde = moldes[n][Math.floor((py - oy) * fases) * fases + Math.floor((px - ox) * fases)]
        const ate = Math.min(lado, larg - ox)
        for (let my = 0; my < lado && oy + my < alt; my++) {
          const linha = (oy + my) * larg + ox
          for (let mx = 0; mx < ate; mx++) {
            const c = molde[my * lado + mx]
            if (c) pixels[linha + mx] = (c << 24) | cor[n]
          }
        }
      }
      ctx.putImageData(imagem, 0, 0)
    }
    const medir = () => {
      const css = tela.clientWidth
      const l = Math.round(Math.min(css * Math.min(3, devicePixelRatio), Math.max(css, LARGURA_MAX)))
      const a = Math.round((l * linhas) / colunas)
      if (!l || (imagem?.width === l && imagem.height === a)) return // trocar o tamanho apaga a tela
      tela.width = l
      tela.height = a
      imagem = ctx.createImageData(l, a)
      pixels = new Uint32Array(imagem.data.buffer)
      jogo = fazerMoldes(l / colunas)
    }

    // abre aceso: o iPhone segura as animações ao abrir o app e o fogo ficava só na brasa
    let donos
    for (let i = 0; i < linhas * 2; i++) donos = passo()
    direto = false
    const olho = new ResizeObserver(() => { medir(); if (donos) pintar(donos) })
    olho.observe(tela)
    medir()
    pintar(donos)
    if (fixo) {
      // o iPhone joga fora os desenhos do app que ficou em segundo plano
      const voltou = () => document.visibilityState === 'visible' && pintar(donos)
      document.addEventListener('visibilitychange', voltou)
      addEventListener('pageshow', voltou)
      return () => { olho.disconnect(); document.removeEventListener('visibilitychange', voltou); removeEventListener('pageshow', voltou) }
    }

    // relógio próprio: o celular pode segurar o requestAnimationFrame para economizar bateria
    const relogio = setInterval(() => {
      if (document.hidden) return
      donos = passo()
      pintar(donos)
    }, 64)
    return () => { clearInterval(relogio); olho.disconnect() }
  }, [assinatura, trechos, colunas, linhas])

  return <canvas ref={ref} className="fogo" style={{ aspectRatio: `${colunas} / ${linhas}` }} aria-hidden="true" {...props} />
}
