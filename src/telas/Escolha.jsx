import { useState } from 'react'
import { ATIVIDADES, ICONES_LIVRES, Icone } from '../icones.jsx'

const limpo = ({ icone, texto }) => ({ icone, texto })

export function Escolha({ ultimas, onSalvar }) {
  const [picks, setPicks] = useState([])
  const [minhas, setMinhas] = useState(() => (ultimas ?? []).map(limpo).filter((p) => !ATIVIDADES.some((a) => a.texto === p.texto)))
  const [texto, setTexto] = useState('')
  const [icone, setIcone] = useState('fosforo')
  const [enviando, setEnviando] = useState(false)
  const tem = (a) => picks.some((p) => p.texto === a.texto)
  const cheio = picks.length === 3
  const alternar = (a) => setPicks(tem(a) ? picks.filter((p) => p.texto !== a.texto) : cheio ? picks : [...picks, a])
  const opcoes = [...ATIVIDADES, ...minhas]

  function adicionar(e) {
    e.preventDefault()
    const nova = { icone, texto: texto.trim() }
    if (!nova.texto || cheio) return
    if (!opcoes.some((o) => o.texto === nova.texto)) setMinhas([...minhas, nova])
    if (!tem(nova)) setPicks([...picks, nova])
    setTexto('')
  }
  async function salvar() {
    setEnviando(true)
    await onSalvar(picks)
    setEnviando(false)
  }

  return (
    <section className="escolha" aria-labelledby="t-escolha">
      <h2 id="t-escolha">Escolha 3 pra hoje</h2>
      <div className="opcoes">
        {opcoes.map((a) => (
          <button key={a.texto} aria-pressed={tem(a)} disabled={cheio && !tem(a)} onClick={() => alternar(a)}>
            <Icone nome={a.icone} tam={26} />{a.texto}
          </button>
        ))}
      </div>

      <form className="propria" onSubmit={adicionar}>
        <label htmlFor="propria">Outra coisa</label>
        <div className="junto">
          <span className="escolhido"><Icone nome={icone} tam={26} /></span>
          <input id="propria" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={28} placeholder="Passear com o cachorro" autoComplete="off" />
        </div>
        <fieldset className="paleta">
          <legend>Ícone</legend>
          {Object.entries(ICONES_LIVRES).map(([k, nome]) => (
            <label key={k}><input type="radio" name="icone" checked={icone === k} onChange={() => setIcone(k)} aria-label={nome} /><Icone nome={k} tam={24} /></label>
          ))}
        </fieldset>
        <button className="botao claro" disabled={!texto.trim() || cheio}>Adicionar</button>
      </form>

      <div className="feixe">
        <ul>
          {[0, 1, 2].map((i) => (
            <li key={i}>{picks[i]
              ? <button onClick={() => alternar(picks[i])} aria-label={`Tirar ${picks[i].texto}`}><Icone nome={picks[i].icone} tam={26} /></button>
              : <i />}</li>
          ))}
        </ul>
        <button className="botao" disabled={!cheio || enviando} onClick={salvar}>{cheio ? 'Começar o dia' : `${picks.length} de 3`}</button>
      </div>
    </section>
  )
}
