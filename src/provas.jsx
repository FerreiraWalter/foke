import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { agir } from './api.js'
import { Icone } from './icones.jsx'

/** { codigo, id, chave }: quem está pedindo para ver. */
export const Acesso = createContext(null)
const guardadas = new Map()

/** Busca o conteúdo de uma prova (foto e texto) uma vez só. */
function useProva(id) {
  const eu = useContext(Acesso)
  const [v, setV] = useState(null)
  useEffect(() => {
    let vivo = true
    setV(null)
    if (!id) return
    if (!guardadas.has(id)) {
      const pedido = agir(eu.codigo, 'ver', { id: eu.id, chave: eu.chave, prova: id })
      guardadas.set(id, pedido)
      pedido.catch(() => guardadas.delete(id))
    }
    guardadas.get(id).then((c) => vivo && setV(c), (e) => vivo && setV({ erro: e.message }))
    return () => { vivo = false }
  }, [id])
  return v
}

export function Miniatura({ id, icone }) {
  const v = useProva(id)
  if (v?.foto) return <img src={v.foto} alt="" draggable="false" />
  if (v?.texto) return <span className="trecho">{v.texto}</span>
  return <Icone nome={icone} tam={20} />
}

/** Reduz no próprio aparelho. Redesenhar também joga fora o local e os dados da câmera. */
async function reduzir(arquivo) {
  let img
  try { img = await createImageBitmap(arquivo, { imageOrientation: 'from-image' }) } catch { throw new Error('Não deu para abrir essa foto. Tente outra.') }
  for (const [lado, q] of [[1200, 0.82], [1000, 0.7], [800, 0.6]]) {
    const e = Math.min(1, lado / Math.max(img.width, img.height))
    const tela = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(img.width * e)), height: Math.max(1, Math.round(img.height * e)) })
    const c = tela.getContext('2d')
    c.fillStyle = '#fff'
    c.fillRect(0, 0, tela.width, tela.height)
    c.drawImage(img, 0, 0, tela.width, tela.height)
    const url = tela.toDataURL('image/jpeg', q)
    if (url.length < 1_300_000) return url
  }
  throw new Error('Essa foto é grande demais.')
}

export function Folha({ fechar, rotulo, children }) {
  const ref = useRef()
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} className="folha" aria-label={rotulo} onClose={fechar} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <header>{rotulo && <h2>{rotulo}</h2>}<button className="x" onClick={() => ref.current.close()} aria-label="Fechar"><Icone nome="fechar" tam={16} /></button></header>
      {children}
    </dialog>
  )
}

/** Escolher foto, escrever, ou os dois. Com soFoto, sem o texto. */
export function Mostrar({ pick, soFoto, salvar, fechar }) {
  const atual = useProva(pick.prova?.id)
  const [foto, setFoto] = useState() // undefined: a que já estava
  const [texto, setTexto] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const vendo = foto === undefined ? atual?.foto : foto
  const escrito = texto ?? atual?.texto ?? ''
  const carregando = !!pick.prova && !atual

  async function pegar(e) {
    const arq = e.target.files[0]
    e.target.value = ''
    if (!arq) return
    setErro('')
    try { setFoto(await reduzir(arq)) } catch (x) { setErro(x.message) }
  }
  async function enviar(e) {
    e.preventDefault()
    setOcupado(true)
    setErro('')
    try { await salvar({ texto: escrito, foto }); fechar() } catch (x) { setErro(x.message); setOcupado(false) }
  }
  return (
    <Folha rotulo={pick.texto} fechar={fechar}>
      <form onSubmit={enviar}>
        <div className="moldura">
          {vendo && <img src={vendo} alt="Sua foto" />}
          <label className={vendo ? 'trocar' : 'pegar'}>
            <input type="file" accept="image/*" onChange={pegar} />
            <Icone nome="camera" tam={vendo ? 20 : 34} />{vendo ? 'Trocar' : 'Foto'}
          </label>
          {vendo && <button type="button" className="x" onClick={() => setFoto(null)} aria-label="Tirar a foto"><Icone nome="lixo" tam={18} /></button>}
        </div>
        {!soFoto && <textarea rows="2" maxLength={140} placeholder="Escreva algo" aria-label="Texto" value={escrito} disabled={carregando} onChange={(e) => setTexto(e.target.value)} />}
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="pe"><small>Some à meia-noite.</small><button className="botao" disabled={ocupado || carregando || !(vendo || escrito.trim())}>{ocupado ? 'Enviando' : 'Mostrar pra sala'}</button></div>
      </form>
    </Folha>
  )
}

export function Ver({ pessoa, pick, meu, trocar, apagar, fechar, children }) {
  const v = useProva(pick.prova.id)
  return (
    <Folha rotulo={pick.texto} fechar={fechar}>
      <div className="vista">
        {v?.foto && <img src={v.foto} alt={`Foto de ${pessoa.nome}: ${pick.texto}`} />}
        {v?.texto && <p className={v.foto ? '' : 'so-texto'}>{v.texto}</p>}
        {v?.erro && <p>{v.erro}</p>}
        {!v && <p className="espera">Abrindo…</p>}
      </div>
      <div className="pe">
        <small>{meu ? 'Some à meia-noite.' : pessoa.nome}</small>
        {children}
        {meu && <><button className="botao claro" onClick={apagar}>Apagar</button><button className="botao" onClick={trocar}>Trocar</button></>}
      </div>
    </Folha>
  )
}
