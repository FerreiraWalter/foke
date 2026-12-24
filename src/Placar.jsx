import { useLayoutEffect, useRef, useState } from 'react'
import { CORES, PONTOS, TODOS_MIN } from '../shared/loja.js'
import { PLACAR } from '../shared/placar.js'
import { Retrato } from './Boneco.jsx'
import { Foguinho } from './Dias.jsx'
import { Icone } from './icones.jsx'
import { Miniatura } from './provas.jsx'

const PERIODOS = [['semana', 'Semana'], ['mes', 'Mês'], ['geral', 'Geral']]
const REGRAS = [['Cada atividade', PLACAR.atividade], ['As três no mesmo dia', `+${PLACAR.asTres}`]]
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** As pessoas da sala em ordem de pontos. Quem ultrapassa desliza para a posição nova. */
export function Placar({ sala, eu, chamar, ver, perfil }) {
  const [periodo, setPeriodo] = useState('semana')
  const lista = useRef()
  const antes = useRef({ periodo, topos: {} })
  const pontos = (p) => sala.placar.pontos[p.id][periodo]
  const ordem = [...sala.pessoas].sort((a, b) => pontos(b) - pontos(a))
  const chave = ordem.map((p) => p.id).join()

  useLayoutEffect(() => {
    const topos = Object.fromEntries([...lista.current.children].map((li) => [li.dataset.id, li.offsetTop]))
    if (antes.current.periodo === periodo && !calmo()) for (const li of lista.current.children) {
      const de = antes.current.topos[li.dataset.id]
      if (de !== undefined && de !== topos[li.dataset.id]) li.animate([{ transform: `translateY(${de - topos[li.dataset.id]}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,1.300,.5,1)' })
    }
    antes.current = { periodo, topos }
  }, [chave, periodo])

  return (
    <section className="placar" aria-labelledby="t-placar">
      <header>
        <h2 id="t-placar">Placar</h2>
        <div className="periodos">
          {PERIODOS.map(([k, nome]) => <button key={k} aria-pressed={periodo === k} onClick={() => setPeriodo(k)}>{nome}</button>)}
        </div>
      </header>
      <ol ref={lista}>
        {ordem.map((p) => {
          const n = pontos(p)
          const lugar = n ? 1 + ordem.filter((x) => pontos(x) > n).length : null // empate divide o lugar
          return <Linha key={p.id} p={p} n={n} lugar={lugar} souEu={p.id === eu.id} venceu={sala.placar.campeoes.includes(p.id)}
            jaChamei={p.chamados.includes(eu.id)} onChamar={() => chamar(p.id)} onVer={(i) => ver(p.id, i)} onPerfil={() => perfil(p.id)} />
        })}
      </ol>
      <details className="grupo">
        <summary>Como pontua</summary>
        <dl>{REGRAS.map(([nome, n]) => <div key={nome}><dt>{nome}</dt><dd>{n}</dd></div>)}</dl>
        <p>A foto do dia é opcional: dá moedas, não pontos. As moedas são da sua conta e não aumentam com mais salas. Com {TODOS_MIN} pessoas ou mais, se todos fizerem pelo menos uma no dia, cada um ganha {PONTOS.todosFizeram} moedas. A semana zera na segunda.</p>
      </details>
    </section>
  )
}

function Linha({ p, n, lugar, souEu, venceu, jaChamei, onChamar, onVer, onPerfil }) {
  const feitas = p.picks?.filter((x) => x.done).length ?? 0
  return (
    <li data-id={p.id} className={'contato' + (lugar === 1 ? ' lider' : '')} style={{ '--c': CORES[p.cor].base }}>
      <span className="lugar">{lugar ?? <span className="so-leitor">Sem pontos</span>}</span>
      <button className="ver-perfil" onClick={onPerfil} aria-label={souEu ? 'Abrir perfil e loja' : `Ver o perfil de ${p.nome}`}><Retrato tam={lugar === 1 ? 60 : 42} visual={p.visual} apagado={!feitas} /></button>
      <p>
        <b>{p.nome}{souEu && ' (você)'}</b>
        {venceu && <span className="venceu" role="img" aria-label="Venceu a semana passada" title="Venceu a semana passada"><Icone nome="coroa" tam={17} /></span>}
        {p.seguidos > 0 && <Foguinho n={p.seguidos} aceso={p.fezHoje} cor={p.cor} tam={17} />}
      </p>
      <strong className="soma">{n}<span className="so-leitor"> pontos</span></strong>
      {p.recado && <q className="dito">{p.recado}</q>}
      <div className="fez">
        <div className="tres">
          {p.picks
            ? p.picks.map((x, i) => x.prova
              ? <button key={i} className={x.prova.foto ? 'mostrou' : 'mostrou balao'} onClick={() => onVer(i)} aria-label={`${x.texto}: feita. Ver ${x.prova.foto ? 'a foto' : 'o que escreveu'}`} title={x.texto}>{x.prova.foto ? <Miniatura id={x.prova.id} icone={x.icone} /> : <Icone nome={x.icone} tam={18} />}</button>
              : <span key={i} className={x.done ? 'feita' : ''} role="img" aria-label={`${x.texto}: ${x.done ? 'feita' : 'por fazer'}`} title={x.texto}><Icone nome={x.icone} tam={19} /></span>)
            : <small>Não escolheu</small>}
        </div>
        {!souEu && !feitas && <button className="cutucar" disabled={jaChamei} onClick={onChamar}><Icone nome="chamar" tam={18} />{jaChamei ? 'Chamou' : 'Chamar atenção'}</button>}
      </div>
    </li>
  )
}
