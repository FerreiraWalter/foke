import { useContext, useEffect, useRef, useState } from 'react'
import { agir } from '../api.js'
import { Boneco } from '../Boneco.jsx'
import { Dias, Foguinho } from '../Dias.jsx'
import { Fundo } from '../Fundo.jsx'
import { Icone } from '../icones.jsx'
import { Acesso } from '../provas.jsx'

/** Perfil de outra pessoa da sala, só para ver: o boneco, o recado e os dias feitos. */
export function Perfil({ pessoa, admin, fechar }) {
  const ref = useRef()
  const eu = useContext(Acesso)
  const [feitos, setFeitos] = useState(null)
  const [erro, setErro] = useState('')
  const hoje = pessoa.picks?.filter((x) => x.done).length ?? 0
  useEffect(() => { ref.current.showModal() }, [])
  // de novo se ela fizer algo com o perfil aberto
  useEffect(() => {
    let vivo = true
    agir(eu.codigo, 'perfil', { id: eu.id, chave: eu.chave, para: pessoa.id })
      .then((r) => { if (vivo) { setFeitos(r.feitos); setErro('') } }, (e) => vivo && setErro(e.message))
    return () => { vivo = false }
  }, [pessoa.id, hoje])

  return (
    <dialog ref={ref} className="folha" onClose={fechar} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={`Perfil de ${pessoa.nome}`}>
      <div className="palco">
        <Fundo nome={pessoa.visual.fundo} vivo />
        <Boneco visual={pessoa.visual} />
        <button className="x" onClick={() => ref.current.close()} aria-label="Fechar"><Icone nome="fechar" tam={16} /></button>
      </div>
      <div className="dela">
        <div className="nome-dela"><h2>{pessoa.nome}</h2><Foguinho n={pessoa.seguidos} aceso={pessoa.fezHoje} cor={pessoa.cor} tam={24} /></div>
        {admin && <p>Admin da sala</p>}
        {pessoa.recado && <p>{pessoa.recado}</p>}
        {erro && !feitos ? <p className="erro" role="alert">{erro}</p>
          // já ocupa o lugar enquanto busca, para a folha não pular
          : <div style={feitos ? undefined : { visibility: 'hidden' }}><Dias feitos={feitos ?? {}} cor={pessoa.cor} semanas={18} /></div>}
      </div>
    </dialog>
  )
}
