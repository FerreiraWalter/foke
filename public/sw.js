// Só cuida dos avisos. Não guarda páginas: o app vem sempre do servidor.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

async function contar() {
  const n = (await self.registration.getNotifications()).length
  await (n ? self.navigator.setAppBadge?.(n) : self.navigator.clearAppBadge?.())
}

self.addEventListener('push', (e) => {
  let a = {}
  try { a = e.data.json() } catch { /* mostra o básico: o iPhone corta quem recebe e não mostra nada */ }
  e.waitUntil(self.registration.showNotification(a.titulo || 'FOKE', {
    body: a.texto || '',
    tag: a.tag,
    renotify: !!(a.tag && a.denovo),
    icon: `/avisos/${a.cor || 'ferrugem'}.png`,
    badge: '/avisos/barra.png',
    vibrate: a.treme ? [80, 40, 80, 40, 80, 40, 240] : [120],
    lang: 'pt-BR',
    data: { url: a.url || '/' },
  }).then(contar).catch(() => {}))
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const { url } = e.notification.data
  e.waitUntil((async () => {
    const [aberta] = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    if (aberta) {
      aberta.postMessage({ ir: url })
      await aberta.focus().catch(() => {})
    } else await self.clients.openWindow(url)
    await contar().catch(() => {})
  })())
})

// o navegador trocou o endereço deste aparelho: conta para o servidor
self.addEventListener('pushsubscriptionchange', (e) => e.waitUntil((async () => {
  const nova = e.newSubscription ?? await self.registration.pushManager.subscribe(e.oldSubscription.options)
  await fetch('/api/avisos/ligar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aparelho: nova }) })
})()))
