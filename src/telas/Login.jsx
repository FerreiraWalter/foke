import { useState } from 'react'
import { BOCAS, OLHOS } from '../../shared/loja.js'
import { criarConta, entrarNaConta, temSalasAntigas } from '../api.js'
import { Retrato } from '../Boneco.jsx'
import { Icone } from '../icones.jsx'
import { Moldura, useConvite } from './Moldura.jsx'

const girar = (lista, atual, passo) => lista[(lista.indexOf(atual) + passo + lista.length) % lista.length]

export function Login({ codigo, entrou, ir }) {
  const convite = useConvite(codigo)
  const [criando, setCriando] = useState(() => !!codigo || temSalasAntigas())
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [aberta, setAberta] = useState(false)
  const [olhos, setOlhos] = useState(OLHOS[0])
  const [boca, setBoca] = useState(BOCAS[0])
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)

  async function enviar(ev) {
    ev.preventDefault()
    setErro('')
    setOcupado(true)
    try {
      entrou(await (criando ? criarConta({ usuario, senha, visual: { olhos, boca } }) : entrarNaConta({ usuario, senha })))
    } catch (e) {
      setErro(e.message)
      setOcupado(false)
    }
  }

  return (
    <Moldura convite={convite} codigo={codigo}>
      <form className="login" onSubmit={enviar}>
        {criando && (
          <div className="montar">
            <Retrato tam={112} visual={{ olhos, boca }} />
            <div className="girar">
              <Girador nome="Olhos" quando={(n) => setOlhos(girar(OLHOS, olhos, n))} />
              <Girador nome="Boca" quando={(n) => setBoca(girar(BOCAS, boca, n))} />
            </div>
          </div>
        )}
        <label className="campo">Usuário
          <span className="dentro arroba">
            <i aria-hidden="true">@</i>
            <input value={usuario} onChange={(e) => setUsuario(e.target.value.replace(/[@\s]/g, ''))} maxLength={14} required name="username" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
          </span>
        </label>
        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <span className="dentro">
            <input id="senha" type={aberta ? 'text' : 'password'} value={senha} onChange={(e) => setSenha(e.target.value)} minLength={criando ? 6 : undefined} maxLength={200} required name="password" autoComplete={criando ? 'new-password' : 'current-password'} />
            <button type="button" className="olho" aria-label="Mostrar senha" aria-pressed={aberta} onClick={() => setAberta(!aberta)}><Icone nome={aberta ? 'olho' : 'olhofechado'} tam={20} /></button>
          </span>
        </div>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button className="botao" disabled={ocupado}>{criando ? 'Criar conta' : 'Entrar'}</button>
        <p className="troca">
          <button type="button" className="link" onClick={() => { setCriando(!criando); setErro('') }}>{criando ? 'Já tenho conta' : 'Criar conta'}</button>
          {codigo && <button type="button" className="link" onClick={() => ir(null)}>Ir para o começo</button>}
        </p>
        {criando && temSalasAntigas() && <p className="nota">As salas deste aparelho vão para a sua conta.</p>}
      </form>
    </Moldura>
  )
}

const Girador = ({ nome, quando }) => (
  <div>
    <button type="button" onClick={() => quando(-1)} aria-label={`${nome}: anterior`}><Seta vira /></button>
    <span>{nome}</span>
    <button type="button" onClick={() => quando(1)} aria-label={`${nome}: próximo`}><Seta /></button>
  </div>
)
const Seta = ({ vira }) => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" style={vira && { transform: 'scaleX(-1)' }}>
    <path d="M7 4l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
