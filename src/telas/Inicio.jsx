import { useState } from 'react'
import { CORES } from '../../shared/loja.js'
import { listar } from '../../shared/nomes.js'
import { abrirSala, entrarNaSala, lerCodigo, mexerNoBoneco } from '../api.js'
import { Avisos } from '../Avisos.jsx'
import { Retrato } from '../Boneco.jsx'
import { Dias, Foguinho } from '../Dias.jsx'
import { Fogo } from '../Fogo.jsx'
import { Icone } from '../icones.jsx'
import { Camarim } from './Camarim.jsx'
import { Moldura, useConvite } from './Moldura.jsx'

/** Perfil inicial: quem eu sou, minhas salas e como abrir ou entrar em outra. */
export function Inicio({ conta, mudarConta, codigo, ir, atualizar, sair }) {
  const convite = useConvite(codigo)
  const { sala, usadas, cheia, fechada } = convite
  const [escolhida, setEscolhida] = useState('ferrugem')
  const [digitado, setDigitado] = useState('')
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [camarim, setCamarim] = useState(false)
  const cor = usadas.includes(escolhida) ? Object.keys(CORES).find((c) => !usadas.includes(c)) ?? escolhida : escolhida

  async function enviar(ev) {
    ev.preventDefault()
    setErro('')
    setOcupado(true)
    try {
      const r = codigo ? await entrarNaSala(codigo, { cor }) : await abrirSala({ cor })
      await atualizar()
      ir(r.sala.codigo)
    } catch (e) {
      if (e.status === 401) return atualizar() // a sessão acabou: volta para o login
      setErro(e.message)
      if (codigo && (e.status === 409 || e.status === 403)) convite.buscar()
      setOcupado(false)
    }
  }
  const irParaCodigo = () => { if (lerCodigo(digitado)) ir(lerCodigo(digitado)) }

  const topo = !codigo && (
    <section className="eu">
      <div className="quem">
        <button className="trocar-boneco" onClick={() => setCamarim(true)} aria-label="Mudar o boneco e abrir a loja"><Retrato tam={104} visual={conta.visual} /></button>
        <div>
          <h1>@{conta.usuario}</h1>
          <p className="saldo"><Foguinho n={conta.seguidos} aceso={conta.fezHoje} cor={cor} tam={26} /><span><b>{conta.pontos}</b> moedas</span></p>
          <button className="link" onClick={() => sair().catch((e) => setErro(e.message))}>Sair da conta</button>
        </div>
      </div>
      <Dias feitos={conta.feitos} cor={cor} />
      {conta.salas.length > 0 && (
        <ul className="salas">
          {conta.salas.map((s) => (
            <li key={s.codigo}>
              <button onClick={() => ir(s.codigo)}>
                <span className="mini"><Fogo colunas={15} linhas={11} chamas={s.chamas} /></span>
                <span className="dados"><b>{s.nome || s.codigo}</b><small>{s.pessoas.length ? 'Com ' + listar(s.pessoas) : 'Só você'}</small></span>
                <span className="dias"><b>{s.fizeram}</b> de {s.pessoas.length + 1}<span className="so-leitor"> fizeram hoje</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <Avisos />
      {camarim && <Camarim eu={{ ...conta, nome: conta.usuario }} abaInicial="corpo" agir={async (acao, dados) => mudarConta(await mexerNoBoneco(acao, dados))} fechar={() => setCamarim(false)} />}
    </section>
  )

  return (
    <Moldura codigo={codigo} convite={convite} cor={cor} topo={topo || undefined}>
      <form className="login" onSubmit={enviar}>
        {!fechada && <fieldset className="cores">
          <legend>Sua cor no fogo</legend>
          {Object.entries(CORES).map(([k, c]) => (
            <label key={k} style={{ '--c': c.base, '--ponta': c.ponta ?? c.base }} title={usadas.includes(k) ? `${c.nome}, já tem dono` : c.nome}>
              <input type="radio" name="cor" value={k} checked={cor === k} disabled={usadas.includes(k)} onChange={() => setEscolhida(k)} aria-label={c.nome} />
            </label>
          ))}
        </fieldset>}
        {erro && <p className="erro" role="alert">{erro}</p>}
        {!fechada && <button className="botao" disabled={ocupado || (codigo && (!sala || cheia))}>{codigo ? 'Entrar na sala' : 'Abrir uma sala'}</button>}

        {codigo ? <button type="button" className="link" onClick={() => ir(null)}>Voltar para minhas salas</button> : (
          <label className="campo">Recebeu um código?
            <span className="junto">
              <input value={digitado} onChange={(e) => setDigitado(e.target.value)} placeholder="K7F2M" autoCapitalize="characters" autoComplete="off" maxLength={20}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); irParaCodigo() } }} />
              <button type="button" className="botao claro" disabled={!lerCodigo(digitado)} onClick={irParaCodigo}>Ir</button>
            </span>
          </label>
        )}
      </form>
    </Moldura>
  )
}
