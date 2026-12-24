import { useState } from 'react'
import { Chave } from '../Avisos.jsx'
import { Retrato } from '../Boneco.jsx'
import { Folha } from '../provas.jsx'

/** Só o admin abre: quem entra na sala e quem fica. */
export function Admin({ sala, eu, agir, fechar }) {
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  async function fazer(acao, dados) {
    setErro('')
    setOcupado(true)
    try { await agir(acao, dados) } catch (e) { setErro(e.message) }
    setOcupado(false)
  }
  const remover = (p) => confirm(`Remover ${p.nome} da sala? Os pontos no placar daqui se perdem, e só volta se você deixar.`) && fazer('remover', { para: p.id })
  const outros = sala.pessoas.filter((p) => p !== eu)

  return (
    <Folha rotulo="Opções da sala" fechar={fechar}>
      <div className="opcoes-sala">
        <Chave nome="Sala privada" ligada={sala.privada} mudar={() => fazer('privada', { sim: !sala.privada })} disabled={ocupado} />
        <p className="como">{sala.privada ? 'Ninguém novo entra, nem com o código.' : <>Entra quem tiver o código <b>{sala.codigo}</b>.</>}</p>
        {outros.length > 0 && (
          <ul>
            {outros.map((p) => (
              <li key={p.id}><Retrato tam={42} visual={p.visual} /><b>{p.nome}</b><button className="botao claro" disabled={ocupado} onClick={() => remover(p)} aria-label={`Remover ${p.nome}`}>Remover</button></li>
            ))}
          </ul>
        )}
        {sala.removidos?.length > 0 && (
          <>
            <h3>Removidos</h3>
            <ul>
              {sala.removidos.map((nome) => (
                <li key={nome}><b>{nome}</b><button className="botao claro" disabled={ocupado} onClick={() => fazer('liberar', { nome })} aria-label={`Deixar ${nome} voltar`}>Deixar voltar</button></li>
              ))}
            </ul>
          </>
        )}
        {erro && <p className="erro" role="alert">{erro}</p>}
      </div>
    </Folha>
  )
}
