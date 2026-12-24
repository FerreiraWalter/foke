import { useEffect, useRef, useState } from 'react'
import { BOCAS, CORES, ITENS, OLHOS, temItem } from '../../shared/loja.js'
import { Boneco } from '../Boneco.jsx'
import { Fogo } from '../Fogo.jsx'
import { Fundo } from '../Fundo.jsx'
import { Icone } from '../icones.jsx'

const ABAS = [['chama', 'Chama'], ['corpo', 'Corpo'], ['olhos', 'Olhos'], ['boca', 'Bocas'], ['cabeca', 'Cabeça'], ['rosto', 'Rosto'], ['pescoco', 'Pescoço'], ['roupa', 'Roupas'], ['fundo', 'Fundos']]
// em cada aba o boneco aparece enquadrado na parte que muda
const QUADRO = { pescoco: '4 14 112 124', roupa: '4 -12 112 150', corpo: '4 10 112 128', rosto: '10 12 100 94', cabeca: '4 -34 112 118' }
const ROSTINHO = '18 12 84 69'

/** Perfil e loja na mesma folha: a capa mostra o boneco com o que está sendo provado. Fora de uma sala não há cor da chama, recado nem rodapé. */
export function Camarim({ eu, abaInicial, ocupadas, agir, fechar, convidar, sair, inicio, Recado }) {
  const ref = useRef()
  const [aba, setAba] = useState(abaInicial)
  const [prova, setProva] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  useEffect(() => { ref.current.showModal() }, [])

  const item = prova && ITENS[prova]
  const visual = item ? { ...eu.visual, [item.lugar]: prova } : eu.visual
  const falta = item ? item.preco - eu.pontos : 0

  async function fazer(acao, dados) {
    setErro('')
    setOcupado(true)
    try { await agir(acao, dados); setProva(null) } catch (e) { setErro(e.message) }
    setOcupado(false)
  }
  const vestir = (mudanca) => fazer('visual', { visual: { ...eu.visual, ...mudanca } })
  const tocar = (id) => {
    if (!temItem(eu.tem, id)) return setProva(prova === id ? null : id)
    vestir({ [ITENS[id].lugar]: eu.visual[ITENS[id].lugar] === id ? null : id })
  }
  const itens = Object.entries(ITENS).filter(([, i]) => i.lugar === aba).sort(([, a], [, b]) => a.preco - b.preco)

  return (
    <dialog ref={ref} className="camarim" onClose={fechar} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label="Perfil e loja">
      <div className="palco">
        <Fundo nome={visual.fundo} vivo />
        <Boneco visual={visual} />
        <button className="x" onClick={() => ref.current.close()} aria-label="Fechar"><Icone nome="fechar" tam={16} /></button>
      </div>
      <div className="ficha">
        <div>
          <h2>{eu.nome}</h2>
          {Recado && <Recado key={eu.recado} valor={eu.recado} salvar={(texto) => fazer('recado', { texto })} />}
        </div>
        <p className="saldo"><b>{eu.pontos}</b> moedas</p>
      </div>

      <div className="abas">
        {ABAS.filter(([k]) => ocupadas || k !== 'chama').map(([k, n]) => <button key={k} aria-pressed={aba === k} onClick={(e) => { e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest' }); setAba(k); setProva(null); setErro('') }}>{n}</button>)}
      </div>

      <div key={aba} className={'vitrine v-' + aba}>
        {aba === 'chama' && Object.entries(CORES).map(([k, c]) => {
          const dono = ocupadas[k]
          return (
            <button key={k} aria-pressed={eu.cor === k} disabled={!!dono} onClick={() => fazer('cor', { cor: k })}>
              <span className="amostra chama"><Fogo parado colunas={15} linhas={11} chamas={[{ cor: k, n: 3 }]} soUma /></span>
              <span className="nome">{c.nome}</span>
              {dono && <small>{dono}</small>}
            </button>
          )
        })}
        {aba === 'olhos' && OLHOS.map((o, i) => (
          <button key={o} aria-label={`Olhos ${i + 1}`} aria-pressed={eu.visual.olhos === o} onClick={() => vestir({ olhos: o })}><Boneco viewBox={ROSTINHO} visual={{ corpo: eu.visual.corpo, olhos: o, boca: 'nenhuma' }} /></button>
        ))}
        {aba === 'boca' && BOCAS.map((b, i) => (
          <button key={b} aria-label={`Boca ${i + 1}`} aria-pressed={eu.visual.boca === b} onClick={() => vestir({ boca: b })}><Boneco viewBox="14 12 92 74" visual={{ corpo: eu.visual.corpo, olhos: eu.visual.olhos, boca: b }} /></button>
        ))}
        {itens.map(([id, i]) => {
          const meu = temItem(eu.tem, id)
          const v = { corpo: eu.visual.corpo, olhos: eu.visual.olhos, boca: eu.visual.boca, [aba]: id }
          return (
            <button key={id} aria-pressed={visual[aba] === id} onClick={() => tocar(id)}>
              {aba === 'fundo' ? <span className="amostra"><Fundo nome={id} vivo /></span>
                : <Boneco viewBox={QUADRO[aba]} visual={v} />}
              <span className="nome">{i.nome}</span>
              <small>{!meu ? i.preco : eu.visual[aba] === id ? 'Usando' : i.preco ? 'Seu' : 'Grátis'}</small>
            </button>
          )
        })}
      </div>

      {(item || erro) && (
        <div className="caixa">
          {erro ? <p className="erro" role="alert">{erro}</p> : <p>{item.nome}</p>}
          {item && <button className="botao" disabled={falta > 0 || ocupado} onClick={() => fazer('comprar', { item: prova })}>{falta > 0 ? `Faltam ${falta} moedas` : `Comprar por ${item.preco}`}</button>}
        </div>
      )}
      {sair && <div className="rodape">
        {convidar && <button onClick={() => { ref.current.close(); convidar() }}><Icone nome="convidar" tam={20} />Convidar</button>}
        <button onClick={inicio}><Icone nome="casa" tam={20} />Minhas salas</button>
        <button onClick={sair}><Icone nome="sair" tam={20} />Sair da sala</button>
      </div>}
    </dialog>
  )
}
