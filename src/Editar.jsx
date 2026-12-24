import { useState } from 'react'
import { ATIVIDADES, ICONES_LIVRES, Icone } from './icones.jsx'

/** Mexer nas 3 atividades, a partir de hoje. Mudar texto ou ícone mantém a atividade feita; pegar outra começa do zero. */
export function Editar({ atuais, salvar, voltar }) {
  // `de` é a posição original: enquanto existir, ainda é a mesma atividade
  const [linhas, setLinhas] = useState(() => atuais.map(({ icone, texto }, de) => ({ icone, texto, de })))
  const [aberta, setAberta] = useState(null) // { i, o: 'icone' | 'outra' }
  const [enviando, setEnviando] = useState(false)
  const por = (i, novo) => setLinhas((l) => l.map((x, k) => (k === i ? novo : x)))
  const alternar = (i, o) => setAberta(aberta?.i === i && aberta.o === o ? null : { i, o })
  const sugestoes = [...ATIVIDADES, ...atuais.filter((a) => !ATIVIDADES.some((x) => x.texto === a.texto))]

  function pegar(i, a) {
    const de = atuais.findIndex((x) => x.texto === a.texto)
    const livre = de >= 0 && !linhas.some((l, k) => k !== i && l.de === de)
    por(i, { icone: a.icone, texto: a.texto, ...(livre && { de }) })
    setAberta(null)
  }
  async function enviar(e) {
    e.preventDefault()
    setEnviando(true)
    await salvar(linhas)
    setEnviando(false)
  }

  return (
    <form className="editar" onSubmit={enviar} aria-labelledby="t-editar">
      <h2 id="t-editar">Suas 3 atividades</h2>
      <ul>
        {linhas.map((l, i) => {
          const feita = atuais[l.de]?.done
          const o = aberta?.i === i && aberta.o
          return (
            <li key={i}>
              <div className="junto">
                <button type="button" className={feita ? 'escolhido' : 'escolhido por-fazer'} aria-expanded={o === 'icone'} aria-label={`Mudar o ícone de ${l.texto || 'sem nome'}`} onClick={() => alternar(i, 'icone')}><Icone nome={l.icone} tam={26} /></button>
                <input value={l.texto} onChange={(e) => por(i, { ...l, texto: e.target.value })} maxLength={28} aria-label={`Atividade ${i + 1}${feita ? ', feita' : ''}`} autoComplete="off" />
                <button type="button" className="outra-atividade" aria-expanded={o === 'outra'} onClick={() => alternar(i, 'outra')}>Trocar</button>
              </div>
              {o === 'icone' && (
                <fieldset className="paleta" aria-label="Ícone">
                  {Object.entries(ICONES_LIVRES).map(([k, nome]) => <label key={k}><input type="radio" name={'icone' + i} checked={l.icone === k} onChange={() => { por(i, { ...l, icone: k }); setAberta(null) }} aria-label={nome} /><Icone nome={k} tam={24} /></label>)}
                </fieldset>
              )}
              {o === 'outra' && (
                <div className="opcoes">
                  {sugestoes.filter((a) => !linhas.some((x) => x.texto.trim() === a.texto)).map((a) => <button type="button" key={a.texto} onClick={() => pegar(i, a)}><Icone nome={a.icone} tam={24} />{a.texto}</button>)}
                  <button type="button" onClick={(e) => { por(i, { icone: 'fosforo', texto: '' }); setAberta(null); e.currentTarget.closest('li').querySelector('input').focus() }}><Icone nome="mais" tam={20} />Outra coisa</button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
      <div className="acoes">
        <button type="button" className="link" onClick={voltar}>Voltar</button>
        <button className="botao" disabled={enviando || linhas.some((l) => !l.texto.trim())}>Salvar</button>
      </div>
    </form>
  )
}
