// Ferramentas de desenho: mechas de cabelo e fitas de largura variável (caudas, dragão).
export const n1 = (v) => +v.toFixed(1)
export const vezes = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const entre = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const p = (v) => `${n1(v[0])} ${n1(v[1])}`

/** Mecha da raiz (a, b) até a ponta. `curva` entorta, `corpo` engorda. Devolve os caminhos de cada camada. */
export function mecha(a, b, ponta, curva = 0, corpo = 0.16) {
  const larg = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n = [(b[0] - a[0]) / larg, (b[1] - a[1]) / larg]
  const ctrl = (base, d) => { const m = entre(base, ponta, 0.5); return [m[0] + n[0] * d, m[1] + n[1] * d] }
  const meio = entre(a, b, 0.6)
  const c1 = ctrl(a, curva - corpo * larg), c2 = ctrl(b, curva + corpo * larg), cm = ctrl(meio, curva + corpo * larg * 0.2)
  const brilho = entre(a, b, 0.27)
  const cb = ctrl(brilho, curva - corpo * larg * 0.4)
  const naCurva = (t) => entre(entre(brilho, cb, t), entre(cb, ponta, t), t)
  // versão que nasce de dentro do cabelo: contorno e sombra só começam depois da raiz
  const s = 0.42
  const corte = (base, c) => [entre(entre(base, c, s), entre(c, ponta, s), s), entre(c, ponta, s)]
  const [i1, k1] = corte(a, c1), [i2, k2] = corte(b, c2), [im, km] = corte(meio, cm)
  return {
    solta: `M${p(i1)}Q${p(k1)} ${p(ponta)}Q${p(k2)} ${p(i2)}`,
    sombraSolta: `M${p(im)}Q${p(km)} ${p(ponta)}Q${p(k2)} ${p(i2)}z`,
    toda: `M${p(a)}Q${p(c1)} ${p(ponta)}Q${p(c2)} ${p(b)}`,
    sombra: `M${p(meio)}Q${p(cm)} ${p(ponta)}Q${p(c2)} ${p(b)}z`,
    luz: `M${p(naCurva(0.3))}Q${p(naCurva(0.48))} ${p(naCurva(0.68))}`,
  }
}

/** Amostra uma curva suave que passa pelos pontos, com a normal e a largura em cada passo. */
export function fita(pts, larg, passos = 60) {
  const P = [pts[0], ...pts, pts.at(-1)]
  const c = vezes(passos + 1, (k) => {
    const u = (k / passos) * (pts.length - 1), i = Math.min(Math.floor(u), pts.length - 2), t = u - i
    return [0, 1].map((e) => {
      const [a, b, d, f] = [P[i][e], P[i + 1][e], P[i + 2][e], P[i + 3][e]]
      return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - f) * t * t + (3 * b - a - 3 * d + f) * t ** 3)
    })
  })
  return c.map(([x, y], k) => {
    const a = c[Math.max(0, k - 1)], b = c[Math.min(passos, k + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return { x, y, nx: -(b[1] - a[1]) / L, ny: (b[0] - a[0]) / L, w: larg(k / passos) }
  })
}
export const lado = (q, e) => `${n1(q.x + q.nx * q.w * e)} ${n1(q.y + q.ny * q.w * e)}`
/** Área da fita entre dois lados (-1 a 1). */
export const area = (f, a, b) => 'M' + f.map((q) => lado(q, a)).join('L') + 'L' + [...f].reverse().map((q) => lado(q, b)).join('L') + 'z'
/** Pontos à mesma distância uns dos outros ao longo da curva, com a inclinação de cada um: contas, elos, flores. */
export function aoLongo(pts, n, de = 0, ate = 1) {
  const f = fita(pts, () => 1, 160), s = [0]
  for (let k = 1; k < f.length; k++) s.push(s[k - 1] + Math.hypot(f[k].x - f[k - 1].x, f[k].y - f[k - 1].y))
  return vezes(n, (k) => {
    const alvo = s.at(-1) * (de + (ate - de) * (k / (n - 1)))
    const { x, y, nx, ny } = f[Math.max(0, s.findIndex((v) => v >= alvo - 1e-6))]
    return { x: n1(x), y: n1(y), g: n1((Math.atan2(-nx, ny) * 180) / Math.PI) }
  })
}
/** Dentes ao longo de uma gengiva. `s` 1 aponta para baixo, -1 para cima; `inclina` puxa a ponta para o fim da curva. */
export const dentes = (pts, n, alto, larg, s, inclina = 0, raiz = 1.5) => {
  const f = fita(pts, () => 1, 120)
  return vezes(n, (k) => {
    const t = (k + 0.5) / n, q = f[Math.round(t * 120)], h = alto(t, k), w = larg(t) / 2
    const pt = (a, b) => `${n1(q.x + q.ny * a + q.nx * b * s)} ${n1(q.y - q.nx * a + q.ny * b * s)}`
    return { d: `M${pt(-w, -raiz)}Q${pt(-w * 0.75, h * 0.55)} ${pt(inclina * h, h)}Q${pt(w * 0.95, h * 0.5)} ${pt(w, -raiz)}z`, luz: `M${pt(w * 0.25, -raiz)}Q${pt(w * 0.4, h * 0.5)} ${pt(inclina * h, h)}Q${pt(w * 0.95, h * 0.5)} ${pt(w, -raiz)}z` }
  })
}
/** Traço sem preenchimento, de ponta redonda. */
export const fio = (stroke, strokeWidth) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' })
/** "Acaso" fixo de 0 a 1: o desenho não muda a cada render. */
export const sorte = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v) }
/** Muitos pontinhos que andam sem fim custam caro um a um: aqui viram poucas camadas, cada uma desenhada duas vezes para emendar. */
export const camadas = (n, total, passo) => vezes(n, (c) => ({ c, ks: vezes(total, (k) => k).filter((k) => k % n === c), copias: [0, -passo] }))
/** Movimento de fundo: `nome` é um dos m-* do estilo.css, e só anda onde o fundo está `vivo`. */
export const mexe = (nome, t, resto = {}) => ({ className: 'm-' + nome, style: { '--t': t + 's', ...resto } })
