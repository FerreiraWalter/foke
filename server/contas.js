import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { promisify } from 'node:util'

const DIR = process.env.FOKE_DATA || join(process.cwd(), 'data')
const ARQ = join(DIR, 'contas.json')
const DIA = 86_400_000
const DURA = 90 * DIA
const SENHA_MIN = 6
const SENHA_MAX = 200

export class Erro extends Error {
  constructor(status, msg) { super(msg); this.status = status }
}

// contas: { chave: { usuario, sal, hash, visual, pontos, tem, ganhos, feitos, aparelhos, avisar, avisados } } · sessoes: { sha256 do token: { conta, ate } }
const lido = existsSync(ARQ) ? JSON.parse(readFileSync(ARQ, 'utf8')) : {}
const contas = new Map(Object.entries(lido.contas ?? {}))
const sessoes = new Map(Object.entries(lido.sessoes ?? {}))

export function salvarContas() {
  for (const [k, s] of sessoes) if (s.ate < Date.now()) sessoes.delete(k)
  mkdirSync(DIR, { recursive: true })
  writeFileSync(ARQ + '.tmp', JSON.stringify({ contas: Object.fromEntries(contas), sessoes: Object.fromEntries(sessoes) }), { mode: 0o600 })
  renameSync(ARQ + '.tmp', ARQ)
}

// ---------- senha: só o hash fica guardado ----------
const derivar = promisify(scrypt)
const embaralhar = (senha, sal) => derivar(senha.normalize('NFKC'), sal, 32)
const confere = (a, b) => timingSafeEqual(a, Buffer.from(b, 'hex'))
const NINGUEM = { sal: randomBytes(16).toString('hex'), hash: '00'.repeat(32) }

/** Endereço de quem pede. Atrás do Caddy, que roda na mesma máquina, o de verdade é o último do X-Forwarded-For. */
export function ipDe(req) {
  const direto = req.socket.remoteAddress ?? ''
  const local = /^(::1|(::ffff:)?127\.)/.test(direto)
  return (local && String(req.headers['x-forwarded-for'] ?? '').split(',').pop().trim()) || direto
}

// ---------- contas novas por endereço, para ninguém encher o servidor ----------
const HORA = 60 * 60_000
const CONTAS_POR_HORA = 20
const criadas = new Map()
function contarNova(ip) {
  const novas = (criadas.get(ip) ?? []).filter((t) => t > Date.now() - HORA)
  if (novas.length >= CONTAS_POR_HORA) throw new Erro(429, 'Muitas contas novas daqui. Tente de novo em uma hora.')
  if (criadas.size > 5000) criadas.clear()
  criadas.set(ip, [...novas, Date.now()])
}

// ---------- tentativas erradas, por usuário e aparelho ----------
const JANELA = 10 * 60_000
const erros = new Map()
const recentes = (k) => (erros.get(k) ?? []).filter((t) => t > Date.now() - JANELA)
function frear(chave, ip) {
  if (recentes(chave + '|' + ip).length >= 10 || recentes(chave).length >= 50) throw new Erro(429, 'Muitas tentativas. Espere uns 10 minutos.')
}
function errou(chave, ip) {
  if (erros.size > 5000) for (const k of erros.keys()) if (!recentes(k).length) erros.delete(k)
  for (const k of [chave, chave + '|' + ip]) erros.set(k, [...recentes(k), Date.now()])
}

// o @ é só enfeite da tela: se vier digitado, sai
const limparUsuario = (v) => (typeof v === 'string' ? v.normalize('NFKC').trim().replace(/^@+/, '') : '')
const chaveDe = (usuario) => usuario.toLowerCase()

export async function criarConta({ usuario, senha }, inicio, ip) {
  const nome = limparUsuario(usuario)
  if (!/^[\p{L}\p{N}._]{2,14}$/u.test(nome)) throw new Erro(400, 'O usuário tem de 2 a 14 letras, números, ponto ou _.')
  if (typeof senha !== 'string' || senha.length < SENHA_MIN) throw new Erro(400, `A senha precisa de pelo menos ${SENHA_MIN} caracteres.`)
  if (senha.length > SENHA_MAX) throw new Erro(400, 'Essa senha é longa demais.')
  const chave = chaveDe(nome)
  const livre = () => { if (contas.has(chave)) throw new Erro(409, 'Esse usuário já existe. Escolha outro.') }
  livre()
  contarNova(ip)
  const sal = randomBytes(16).toString('hex')
  const hash = (await embaralhar(senha, sal)).toString('hex')
  livre() // outra pessoa pode ter criado enquanto a senha era calculada
  contas.set(chave, { usuario: nome, sal, hash, ...inicio })
  return chave
}

export async function conferirSenha({ usuario, senha }, ip) {
  const chave = chaveDe(limparUsuario(usuario)).slice(0, 60)
  frear(chave, ip)
  const conta = contas.get(chave)
  const { sal, hash } = conta ?? NINGUEM
  // calcula mesmo sem conta, para a demora não contar quem existe
  const certa = confere(await embaralhar(typeof senha === 'string' ? senha.slice(0, SENHA_MAX) : '', sal), hash)
  if (!conta || !certa) {
    errou(chave, ip)
    throw new Erro(401, 'Usuário ou senha não conferem.')
  }
  erros.delete(chave + '|' + ip)
  return chave
}

// ---------- sessão: um cookie que a página não consegue ler ----------
const resumo = (token) => createHash('sha256').update(token).digest('hex')
const tokenDe = (req) => /(?:^|;\s*)foke=([\w-]{20,})/.exec(req.headers.cookie ?? '')?.[1]
const cookie = (req, valor, segundos) => {
  const https = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https'
  return `foke=${valor}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${segundos}${https ? '; Secure' : ''}`
}

export function abrirSessao(req, res, chave) {
  fecharSessao(req, res)
  const token = randomBytes(32).toString('base64url')
  sessoes.set(resumo(token), { conta: chave, ate: Date.now() + DURA })
  res.setHeader('Set-Cookie', cookie(req, token, DURA / 1000))
}
export function fecharSessao(req, res) {
  const token = tokenDe(req)
  if (token) sessoes.delete(resumo(token))
  res.setHeader('Set-Cookie', cookie(req, '', 0))
}
/** Quem está pedindo: { chave, usuario } ou null. */
export function quemE(req) {
  const token = tokenDe(req)
  const s = token && sessoes.get(resumo(token))
  const conta = s && s.ate > Date.now() && contas.get(s.conta)
  return conta ? { chave: s.conta, usuario: conta.usuario } : null
}
export const lerConta = (chave) => contas.get(chave)
export const todasAsContas = () => contas.values()
export const contasComChave = () => contas.entries()
