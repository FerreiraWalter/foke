import { useEffect, useState } from 'react'
import { avisos as pedir } from './api.js'
import { desligarAvisos, estadoDosAvisos, ligarAvisos } from './avisos.js'
import { Icone } from './icones.jsx'

const TIPOS = [['chamar', 'Chamar atenção'], ['foto', 'Foto do dia'], ['sala', 'Fogo e sala'], ['placar', 'Placar']]
const FECHADO = 'foke:avisos-fechado'

function useAvisos() {
  const [estado, setEstado] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  useEffect(() => {
    const ver = () => estadoDosAvisos().then(setEstado)
    ver()
    // a permissão pode mudar nas configurações do aparelho enquanto o app espera
    document.addEventListener('visibilitychange', ver)
    return () => document.removeEventListener('visibilitychange', ver)
  }, [])
  const mudar = async (acao) => {
    setErro('')
    setOcupado(true)
    try { setEstado(await acao()) } catch (e) { setErro(e.message) }
    setOcupado(false)
  }
  return { estado, erro, ocupado, ligar: () => mudar(ligarAvisos), desligar: () => mudar(desligarAvisos) }
}

const Instalar = () => <p className="como">No iPhone os avisos só chegam no app instalado. No Safari, toque em Compartilhar e em Adicionar à Tela de Início. Depois abra o FOKE por lá e ative.</p>
const Bloqueado = () => <p className="como">Os avisos do FOKE estão bloqueados nas configurações deste aparelho.</p>

export const Chave = ({ nome, ligada, mudar, ...p }) => (
  <button type="button" className="chave" role="switch" aria-checked={ligada} onClick={mudar} {...p}>{nome}<i aria-hidden="true" /></button>
)

/** Na sala: uma linha só, que some quando a pessoa ativa ou fecha. */
export function ConviteAvisos() {
  const { estado, erro, ocupado, ligar } = useAvisos()
  const [fechado, setFechado] = useState(() => !!localStorage.getItem(FECHADO))
  const [ajuda, setAjuda] = useState(false)
  if (fechado || (estado !== 'desligado' && estado !== 'instalar')) return null
  return (
    <section className="ativar" aria-label="Avisos">
      <button className="linha" disabled={ocupado} aria-expanded={estado === 'instalar' ? ajuda : undefined} onClick={estado === 'instalar' ? () => setAjuda(!ajuda) : ligar}><Icone nome="chamar" tam={26} /><b>Ativar avisos</b></button>
      <button className="fecha" aria-label="Agora não" onClick={() => { localStorage.setItem(FECHADO, '1'); setFechado(true) }}><Icone nome="fechar" tam={16} /></button>
      {ajuda && <Instalar />}
      {erro && <p className="erro" role="alert">{erro}</p>}
    </section>
  )
}

/** No perfil: liga este aparelho e escolhe o que chega. */
export function Avisos() {
  const { estado, erro, ocupado, ligar, desligar } = useAvisos()
  const [avisar, setAvisar] = useState(null)
  const [falhou, setFalhou] = useState('')
  const ligado = estado === 'ligado'
  useEffect(() => { if (ligado) pedir().then((r) => setAvisar(r.avisar), (e) => setFalhou(e.message)) }, [ligado])
  if (!estado || estado === 'sem') return null

  async function escolher(tipo) {
    const antes = avisar
    setFalhou('')
    setAvisar({ ...avisar, [tipo]: !avisar[tipo] })
    try { setAvisar((await pedir('/escolher', { tipo, sim: !antes[tipo] })).avisar) } catch (e) { setAvisar(antes); setFalhou(e.message) }
  }
  return (
    <section className="avisos" aria-labelledby="t-avisos">
      {estado === 'instalar' || estado === 'bloqueado'
        ? <><h2 id="t-avisos">Avisos</h2>{estado === 'instalar' ? <Instalar /> : <Bloqueado />}</>
        : <h2 id="t-avisos"><Chave nome="Avisos" ligada={ligado} mudar={ligado ? desligar : ligar} disabled={ocupado} /></h2>}
      {ligado && avisar && <div className="quais">{TIPOS.map(([k, nome]) => <Chave key={k} nome={nome} ligada={avisar[k]} mudar={() => escolher(k)} />)}</div>}
      {(erro || falhou) && <p className="erro" role="alert">{erro || falhou}</p>}
    </section>
  )
}
