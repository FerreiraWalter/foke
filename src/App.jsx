import { useCallback, useEffect, useState } from 'react'
import { lerCodigo, sairDaConta, verConta } from './api.js'
import { conferirAparelho, limparAvisos, soltarAparelho } from './avisos.js'
import { Inicio } from './telas/Inicio.jsx'
import { Login } from './telas/Login.jsx'
import { Sala } from './telas/Sala.jsx'

const daUrl = () => lerCodigo(location.pathname.match(/^\/s\/([\w-]+)\/?$/)?.[1] ?? '')

/** O que o aviso tocado pediu: ?chamou, ?foto ou ?ver=pessoa. Lê uma vez e tira do endereço. */
function doAviso(url) {
  const p = new URL(url, location.origin).searchParams
  return ['chamou', 'foto', 'ver'].some((k) => p.has(k)) ? { chamou: p.has('chamou'), foto: p.has('foto'), ver: p.get('ver') } : null
}
const pedidoInicial = doAviso(location.href)
if (pedidoInicial) history.replaceState(null, '', location.pathname)

export function App() {
  const [pedido, setPedido] = useState(pedidoInicial)
  const [codigo, setCodigo] = useState(daUrl)
  const [conta, setConta] = useState(undefined) // undefined enquanto pergunta, null sem sessão
  const [erro, setErro] = useState('')

  const atualizar = useCallback(async () => {
    try { setConta(await verConta()); setErro('') } catch (e) { setErro(e.message) }
  }, [])
  // no começo e a cada volta ao início, para a lista de salas estar em dia
  useEffect(() => { if (!codigo || conta === undefined) atualizar() }, [codigo, atualizar])
  useEffect(() => {
    const f = () => setCodigo(daUrl())
    addEventListener('popstate', f)
    return () => removeEventListener('popstate', f)
  }, [])
  useEffect(() => {
    // o app já estava aberto quando a pessoa tocou no aviso
    const f = ({ data }) => {
      if (typeof data?.ir !== 'string') return
      const url = new URL(data.ir, location.origin)
      ir(lerCodigo(url.pathname.match(/^\/s\/([\w-]+)$/)?.[1] ?? ''))
      setPedido(doAviso(url))
    }
    navigator.serviceWorker?.addEventListener('message', f)
    return () => navigator.serviceWorker?.removeEventListener('message', f)
  }, [])
  useEffect(() => {
    const f = () => { if (document.visibilityState === 'visible') limparAvisos().catch(() => {}) }
    f()
    document.addEventListener('visibilitychange', f)
    return () => document.removeEventListener('visibilitychange', f)
  }, [])
  const usuario = conta?.usuario
  useEffect(() => { if (usuario) conferirAparelho().catch(() => {}) }, [usuario])

  const ir = (c) => {
    const url = c ? `/s/${c}` : '/'
    if (url !== location.pathname) history.pushState(null, '', url)
    setCodigo(c)
    scrollTo(0, 0)
  }
  const sair = async () => {
    await sairDaConta(await soltarAparelho().catch(() => undefined))
    setConta(null)
  }

  if (conta === undefined) {
    return <main className="vazio">{erro && <><p>{erro}</p><button className="botao" onClick={atualizar}>Tentar de novo</button></>}</main>
  }
  if (!conta) return <Login key={codigo ?? 'inicio'} codigo={codigo} ir={ir} entrou={setConta} />
  const eu = codigo && conta.salas.find((s) => s.codigo === codigo)
  return eu
    ? <Sala key={codigo} codigo={codigo} eu={eu} ir={ir} pedido={pedido} atendido={() => setPedido(null)} esquecer={() => { setConta((c) => ({ ...c, salas: c.salas.filter((s) => s.codigo !== codigo) })); ir(null) }} />
    : <Inicio key={codigo ?? 'inicio'} conta={conta} mudarConta={setConta} codigo={codigo} ir={ir} atualizar={atualizar} sair={sair} />
}
