import { useEffect, useMemo, useRef, useState } from 'react'
import { CORES, MAX_PESSOAS, PONTOS, TODOS_MIN } from '../../shared/loja.js'
import { listar } from '../../shared/nomes.js'
import { agir as pedir, verSala } from '../api.js'
import { ConviteAvisos } from '../Avisos.jsx'
import { Boneco, Retrato } from '../Boneco.jsx'
import { Editar } from '../Editar.jsx'
import { Fogo } from '../Fogo.jsx'
import { FotoDoDia, Fogos } from '../FotoDoDia.jsx'
import { Fundo } from '../Fundo.jsx'
import { Icone } from '../icones.jsx'
import { Lenha } from '../Lenha.jsx'
import { Placar } from '../Placar.jsx'
import { Acesso, Mostrar, Ver } from '../provas.jsx'
import { Roda } from '../Roda.jsx'
import { Tarefas } from '../Tarefas.jsx'
import { Admin } from './Admin.jsx'
import { Camarim } from './Camarim.jsx'
import { Escolha } from './Escolha.jsx'
import { Perfil } from './Perfil.jsx'

const feitas = (p) => p.picks?.filter((x) => x.done).length ?? 0
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Os meus últimos seis dias e hoje.
const Semana = ({ dias }) => (
  <ol className="semana" aria-hidden="true">
    {dias.map((d, i) => <li key={d.data} className={i === 6 ? 'hoje' : d.salvo ? 'salvo' : ''}><i style={{ '--p': d.fez ? 1 : 0 }} />{'DSTQQSS'[new Date(d.data + 'T12:00:00Z').getUTCDay()]}</li>)}
  </ol>
)

export function Sala({ codigo, eu: credencial, ir, esquecer, pedido, atendido }) {
  const [sala, setSala] = useState(null)
  const [erro, setErro] = useState('')
  const [aviso, setAviso] = useState('')
  const [trocando, setTrocando] = useState(false)
  const [camarim, setCamarim] = useState(null)
  const [opcoes, setOpcoes] = useState(false)
  const [perfil, setPerfil] = useState(null) // de quem
  const [folha, setFolha] = useState(null) // { quem, i, editar }; i 'dia' é a foto do dia
  const refFogo = useRef()
  const refJanela = useRef()
  const chamadosAntes = useRef(null)

  useEffect(() => {
    const buscar = () => verSala(codigo).then(setSala).catch((e) => setErro(e.message))
    // só ouve com a sala na tela: fora dela, o servidor manda aviso no celular
    let es
    const ouvir = () => {
      es = new EventSource(`/api/salas/${codigo}/ao-vivo`)
      es.onmessage = (e) => { setSala(JSON.parse(e.data)); setErro('') }
      es.onerror = buscar
    }
    if (document.visibilityState === 'visible') ouvir()
    else buscar()
    // vira o dia sozinho e atualiza quando a pessoa volta pra aba
    const relogio = setInterval(buscar, 60000)
    const voltou = () => { es?.close(); if (document.visibilityState === 'visible') ouvir() }
    document.addEventListener('visibilitychange', voltou)
    return () => { es?.close(); clearInterval(relogio); document.removeEventListener('visibilitychange', voltou) }
  }, [codigo])

  const eu = sala?.pessoas.find((p) => p.id === credencial.id)
  const acesso = useMemo(() => ({ codigo, id: credencial.id, chave: credencial.chave }), [codigo, credencial.id, credencial.chave])

  const tremer = () => {
    if (calmo()) return
    refJanela.current?.animate(
      [0, -9, 8, -7, 9, -5, 6, -3, 0].map((x, i) => ({ transform: `translate(${x}px, ${i % 2 ? 4 : -3}px)` })),
      { duration: 550 },
    )
    navigator.vibrate?.([80, 40, 80])
  }
  // chamaram minha atenção: a janela treme, como tem que ser
  const nChamados = eu?.chamados.length
  useEffect(() => {
    if (nChamados === undefined) return
    if (chamadosAntes.current !== null && nChamados > chamadosAntes.current) tremer()
    chamadosAntes.current = nChamados
  }, [nChamados])

  // chegou tocando num aviso: treme, ou abre a foto que ele pedia
  const pronta = !!eu
  useEffect(() => {
    if (!pronta || !pedido) return
    if (pedido.chamou) tremer()
    else if (pedido.foto && !eu.fotoDoDia) setFolha({ quem: eu.id, i: 'dia', editar: true })
    else if (pedido.ver && eu.fotoDoDia) setFolha({ quem: pedido.ver, i: 'dia' })
    atendido()
  }, [pronta, pedido])

  // acabei de guardar uma lenha, ou a sala inteira fez
  const nLenha = sala?.meus?.lenha.tem
  const premio = sala?.meus && sala.todos && sala.meus.premioPago
  const antes = useRef(null)
  useEffect(() => {
    if (nLenha === undefined) return
    if (antes.current && nLenha > antes.current.nLenha) setAviso('7 dias seguidos. Você guardou uma lenha.')
    else if (antes.current && premio && !antes.current.pago) setAviso(`Todos fizeram hoje: +${PONTOS.todosFizeram} moedas`)
    antes.current = { nLenha, pago: sala.meus.premioPago }
  }, [nLenha, premio])

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(''), 4000)
    return () => clearTimeout(t)
  }, [aviso])

  const agir = async (acao, dados) => {
    const nova = await pedir(codigo, acao, { ...dados, id: credencial.id, chave: credencial.chave })
    setSala(nova)
    return nova
  }
  const tentar = async (acao, dados) => {
    try { await agir(acao, dados); return true } catch (e) { setAviso(e.message); return false }
  }

  // `meus` só vem para quem está com a conta aberta: sem ele, a sessão acabou com a sala na tela
  const semSessao = eu && !sala.meus
  if (!sala || !eu || semSessao) {
    const texto = !sala ? erro : semSessao ? 'Sua sessão acabou. Entre de novo.' : sala.fechada === 'removido' ? 'O admin removeu você desta sala.' : 'Você não está mais nessa sala.'
    return (
      <main className="vazio">
        {texto ? <><p>{texto}</p><button className="botao" onClick={sala && !semSessao ? esquecer : () => ir(null)}>{semSessao ? 'Entrar' : 'Ir para o começo'}</button></> : <p>Abrindo a sala…</p>}
      </main>
    )
  }

  async function convidar() {
    const url = `${location.origin}/s/${codigo}`
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: 'foke', text: 'Entra na nossa sala:', url })
      else { await navigator.clipboard.writeText(url); setAviso('Convite copiado.') }
    } catch (e) {
      if (e.name !== 'AbortError') setAviso(`Copie o código: ${codigo}`)
    }
  }
  const souAdmin = sala.admin === eu.id
  const herdeiro = souAdmin && sala.pessoas.find((p) => p !== eu)
  async function sair() {
    if (!confirm(`Sair da sala? Você perde seus pontos no placar dela. Moedas e itens continuam na sua conta.${herdeiro ? ` O admin passa a ser ${herdeiro.nome}.` : ''}`)) return
    if (await tentar('sair')) esquecer()
  }
  const { meus } = sala
  const fizeram = sala.pessoas.filter((p) => feitas(p) > 0).length
  const vagos = MAX_PESSOAS - sala.pessoas.length
  const quemChamou = sala.pessoas.filter((p) => eu.chamados.includes(p.id)).map((p) => p.nome)

  const verPerfil = (id) => (id === eu.id ? setCamarim('chama') : setPerfil(id))
  const doPerfil = sala.pessoas.find((p) => p.id === perfil)
  const dono = folha && sala.pessoas.find((p) => p.id === folha.quem)
  const doDia = folha?.i === 'dia'
  const pick = doDia ? dono && { texto: sala.tema, icone: 'camera', done: true, prova: dono.fotoDoDia } : dono?.picks?.[folha.i]
  const gostaram = doDia && dono?.fotoDoDia ? sala.pessoas.filter((p) => dono.fotoDoDia.fogos.includes(p.id)) : []
  const gostei = gostaram.includes(eu)
  async function mandarFoto(d) {
    const nova = await agir('foto', d)
    const ganhou = nova.pessoas.find((p) => p.id === eu.id).pontos - eu.pontos
    if (ganhou > 0) setAviso(`+${ganhou} moedas`)
  }
  const fotoDoDia = (
    <FotoDoDia sala={sala} eu={eu} convidar={sala.privada ? null : convidar} pedir={(para) => tentar('pedir', { para })} trancada={() => setAviso('Mande a sua para ver.')}
      mandar={() => setFolha({ quem: eu.id, i: 'dia', editar: true })} ver={(quem) => setFolha({ quem, i: 'dia' })} perfil={verPerfil} />
  )

  return (
    <Acesso value={acesso}>
    <main className="sala" ref={refJanela} style={{ '--c': CORES[eu.cor].base }}>
      <section className="roda">
        <header className="topo">
          <div className="nome-sala">
            <button className="menu" onClick={() => ir(null)} aria-label="Voltar para minhas salas"><Icone nome="voltar" tam={20} /></button>
            <Editavel key={'n' + sala.nome} rotulo="Nome da sala" dica="Dê um nome pra sala" max={24} valor={sala.nome} salvar={(texto) => tentar('nomear', { texto })} />
            {souAdmin && <button className="menu" onClick={() => setOpcoes(true)} aria-label="Opções da sala"><Icone nome="opcoes" tam={22} /></button>}
          </div>
          <h1>Dia {meus.seguidos + (meus.aceso ? 0 : 1)}</h1>
          <Semana dias={meus.semana} />
          <button className="foto" onClick={() => setCamarim('chama')} aria-label="Abrir perfil e loja"><Retrato tam={52} visual={eu.visual} /></button>
          {meus.salvouOntem && <p className="salvou">Ontem você não fez nenhuma. Uma lenha queimou e a sequência continua.</p>}
        </header>
        <Roda sala={sala} eu={eu} refFogo={refFogo} verPerfil={verPerfil} convidar={sala.privada ? null : convidar} />
        <p className={sala.pessoas.length < TODOS_MIN ? 'so-leitor' : 'juntos'} aria-live="polite">
          {sala.todos ? 'Todos fizeram hoje.' : <><b>{fizeram} de {sala.pessoas.length}</b> fizeram hoje.{sala.pessoas.length >= TODOS_MIN && !meus.premioPago && <> <span>Se todos fizerem, +{PONTOS.todosFizeram} moedas.</span></>}</>}
        </p>

        {!eu.picks ? (
          <>
            {fotoDoDia}
            <Escolha onSalvar={async (picks) => { if (await tentar('escolher', { picks })) setTrocando(false) }} />
          </>
        ) : trocando ? (
          <>
            <Editar atuais={eu.picks} voltar={() => setTrocando(false)} salvar={async (picks) => { if (await tentar('escolher', { picks })) setTrocando(false) }} />
            {fotoDoDia}
          </>
        ) : (
          <>
            <Tarefas picks={eu.picks} mudar={(i, done) => tentar('queimar', { i, done })} mostrar={(i) => setFolha({ quem: eu.id, i, editar: true })} ver={(i) => setFolha({ quem: eu.id, i })} refFogo={refFogo} />
            <div className="minhas">
              <button className="link" onClick={() => setTrocando(true)}>Editar atividades</button>
              <Lenha lenha={meus.lenha} />
            </div>
            {fotoDoDia}
            <ConviteAvisos />
          </>
        )}
      </section>

      <aside className="messenger">
        <div className="perfil">
          <button className="capa" onClick={() => setCamarim('chama')} aria-label="Abrir perfil e loja">
            <Fundo nome={eu.visual.fundo} vivo />
            <Boneco visual={eu.visual} />
          </button>
          <h2>{eu.nome}</h2>
          <Recado key={eu.recado} valor={eu.recado} salvar={(texto) => tentar('recado', { texto })} />
          <button className="loja" onClick={() => setCamarim('chama')}><Icone nome="loja" tam={20} />Loja<b>{eu.pontos} moedas</b></button>
        </div>

        {quemChamou.length > 0 && !feitas(eu) && <p className="chamado"><Icone nome="chamar" tam={22} />{listar(quemChamou)} {quemChamou.length > 1 ? 'chamaram' : 'chamou'} sua atenção.</p>}

        <Placar sala={sala} eu={eu} chamar={(para) => tentar('chamar', { para })} ver={(quem, i) => setFolha({ quem, i })} perfil={verPerfil} />
        {sala.privada ? <p className="vagos">Sala privada.</p> : vagos > 0 && <p className="vagos">{vagos === 1 ? '1 lugar vago' : `${vagos} lugares vagos`}. Código da sala: <b>{codigo}</b>{sala.pessoas.length >= 5 && <button className="link" onClick={convidar}>Convidar</button>}</p>}

        {sala.historico.length > 0 && (
          <details open className="grupo">
            <summary>Dias anteriores</summary>
            <div className="album">
              {sala.historico.map((h) => (
                <figure key={h.data} className={h.chamas.some((c) => c.n) ? '' : 'cinza'}>
                  <Fogo parado colunas={25} linhas={18} chamas={h.chamas} />
                  <figcaption>{h.data.slice(8)}/{h.data.slice(5, 7)}{!h.chamas.some((c) => c.n) && <span className="so-leitor"> ninguém fez</span>}</figcaption>
                </figure>
              ))}
            </div>
          </details>
        )}
      </aside>

      {camarim && <Camarim eu={eu} abaInicial={camarim} ocupadas={Object.fromEntries(sala.pessoas.filter((p) => p !== eu).map((p) => [p.cor, p.nome]))} agir={agir} fechar={() => setCamarim(null)}
        convidar={vagos && !sala.privada ? convidar : null} sair={sair} inicio={() => ir(null)} Recado={Recado} />}
      {opcoes && souAdmin && <Admin sala={sala} eu={eu} agir={agir} fechar={() => setOpcoes(false)} />}
      {doPerfil && <Perfil key={'perfil' + perfil} pessoa={doPerfil} admin={doPerfil.id === sala.admin} fechar={() => setPerfil(null)} />}
      {pick?.done && (folha.editar
        ? <Mostrar key="editar" pick={pick} soFoto={doDia} fechar={() => setFolha(null)} salvar={(d) => (doDia ? mandarFoto({ foto: d.foto }) : agir('prova', { i: folha.i, ...d }))} />
        : pick.prova && <Ver key={'ver' + pick.prova.id} pessoa={dono} pick={pick} meu={dono === eu} fechar={() => setFolha((f) => (f?.editar ? f : null))}
            trocar={() => setFolha({ ...folha, editar: true })} apagar={async () => { if (await (doDia ? tentar('foto', { foto: null }) : tentar('prova', { i: folha.i, texto: '', foto: null }))) setFolha(null) }}>
            {doDia && (dono === eu
              ? gostaram.length > 0 && <span className="fogos" role="img" aria-label={`${listar(gostaram.map((p) => p.nome))} gostou`}><Fogos de={gostaram} tam={22} /></span>
              : <button className="gostar" aria-pressed={gostei} aria-label="Gostei" onClick={() => tentar('curtir', { para: dono.id, sim: !gostei })}>
                  {gostaram.length ? <Fogos de={gostaram} tam={26} /> : <Icone nome="fogo" tam={26} />}
                </button>)}
          </Ver>)}
      <p className="aviso" role="status">{aviso}</p>
    </main>
    </Acesso>
  )
}

function Editavel({ valor, salvar, rotulo, dica, max, className = '' }) {
  const [t, setT] = useState(valor)
  return (
    <input className={'editavel ' + className} aria-label={rotulo} placeholder={dica} maxLength={max} value={t} autoComplete="off"
      onChange={(e) => setT(e.target.value)} onBlur={() => t.trim() !== valor && salvar(t)}
      onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
  )
}
const Recado = (p) => <Editavel className="recado" rotulo="Seu recado" dica="Escreva um recado" max={40} {...p} />
