import { useCallback, useEffect, useState } from 'react'
import { lerCodigo, sairDaConta, verConta } from './api.js'
import { Inicio } from './telas/Inicio.jsx'
import { Login } from './telas/Login.jsx'
import { Sala } from './telas/Sala.jsx'

const daUrl = () => lerCodigo(location.pathname.match(/^\/s\/([\w-]+)\/?$/)?.[1] ?? '')

export function App() {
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

  const ir = (c) => {
    const url = c ? `/s/${c}` : '/'
    if (url !== location.pathname) history.pushState(null, '', url)
    setCodigo(c)
    scrollTo(0, 0)
  }
  const sair = async () => {
    await sairDaConta()
    setConta(null)
  }

  if (conta === undefined) {
    return <main className="vazio">{erro && <><p>{erro}</p><button className="botao" onClick={atualizar}>Tentar de novo</button></>}</main>
  }
  if (!conta) return <Login key={codigo ?? 'inicio'} codigo={codigo} ir={ir} entrou={setConta} />
  const eu = codigo && conta.salas.find((s) => s.codigo === codigo)
  return eu
    ? <Sala key={codigo} codigo={codigo} eu={eu} ir={ir} esquecer={() => { setConta((c) => ({ ...c, salas: c.salas.filter((s) => s.codigo !== codigo) })); ir(null) }} />
    : <Inicio key={codigo ?? 'inicio'} conta={conta} codigo={codigo} ir={ir} atualizar={atualizar} sair={sair} />
}
