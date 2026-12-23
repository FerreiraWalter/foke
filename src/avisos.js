import { avisos as pedir } from './api.js'

const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
const recebe = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
const instalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true

const registro = recebe ? navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready) : Promise.resolve(null)
registro.catch(() => {})
const inscricao = async () => (await registro.catch(() => null))?.pushManager.getSubscription() ?? null

/** 'ligado', 'desligado', 'bloqueado' nas configurações, 'instalar' (iPhone fora da tela de início) ou 'sem'. */
export async function estadoDosAvisos() {
  if (!recebe) return APPLE && !instalado ? 'instalar' : 'sem'
  if (Notification.permission === 'denied') return 'bloqueado'
  return Notification.permission === 'granted' && await inscricao() ? 'ligado' : 'desligado'
}

export async function ligarAvisos() {
  // o iPhone só pergunta se for a primeira coisa depois do toque
  if (await Notification.requestPermission() !== 'granted') return estadoDosAvisos()
  const [r, { chave }] = await Promise.all([registro, pedir()])
  const opcoes = { userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(chave.replace(/-/g, '+').replace(/_/g, '/')), (l) => l.charCodeAt(0)) }
  // sem alcançar o serviço de avisos, alguns navegadores esperam para sempre
  const inscrever = () => Promise.race([r.pushManager.subscribe(opcoes), new Promise((_, x) => setTimeout(x, 25_000, new Error('demorou')))])
  let s
  try { s = await inscrever() } catch (e) {
    if (e.name !== 'InvalidStateError') throw new Error('Não deu para ligar os avisos neste navegador. Tente de novo.')
    await (await r.pushManager.getSubscription())?.unsubscribe() // ficou presa a uma chave antiga
    s = await inscrever()
  }
  try { await pedir('/ligar', { aparelho: s, novo: true }) } catch (e) { await s.unsubscribe(); throw e }
  return 'ligado'
}

/** Solta este aparelho e devolve o endereço que ele tinha, para o servidor esquecer. */
export async function soltarAparelho() {
  const s = await inscricao()
  await s?.unsubscribe()
  return s?.endpoint
}
export async function desligarAvisos() {
  const aparelho = await soltarAparelho()
  if (aparelho) await pedir('/desligar', { aparelho })
  return 'desligado'
}

/** Ao abrir já com sessão: o servidor confirma que este aparelho é desta conta. */
export async function conferirAparelho() {
  const s = await inscricao()
  if (s && Notification.permission === 'granted') await pedir('/ligar', { aparelho: s })
}

/** Quem abriu o app já viu: tira os avisos da tela e o número do ícone. */
export async function limparAvisos() {
  if (!recebe) return
  for (const n of await (await registro).getNotifications()) n.close()
  await navigator.clearAppBadge?.()
}
