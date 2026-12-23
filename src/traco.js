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
