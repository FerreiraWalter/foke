import { useState } from 'react'
import { CORES, PONTOS } from '../shared/loja.js'
import { Retrato } from './Boneco.jsx'
import { Icone } from './icones.jsx'
import { Miniatura } from './provas.jsx'

const CHAVE = 'foke:tema-aberto'
const abertos = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) ?? {} } catch { return {} } }

/** As chaminhas de quem gostou, cada uma na cor da pessoa. */
export const Fogos = ({ de, tam }) => de.map((p) => <span key={p.id} style={{ color: CORES[p.cor].base }}><Icone nome="fogo" tam={tam} /></span>)

/** Fechada até a pessoa tocar. As fotos dos outros ficam tampadas até ela mandar a dela. */
export function FotoDoDia({ sala, eu, mandar, ver, trancada, convidar, pedir, perfil }) {
  const [dia, setDia] = useState(() => abertos()[sala.codigo])
  const [ajuda, setAjuda] = useState(false)
  const mandei = !!eu.fotoDoDia
  const mandaram = sala.pessoas.filter((p) => p.fotoDoDia)

  function abrir() {
    localStorage.setItem(CHAVE, JSON.stringify({ ...abertos(), [sala.codigo]: sala.hoje }))
    setDia(sala.hoje)
  }

  if (dia !== sala.hoje && !mandei) {
    return (
      <button className="dodia fechada" onClick={abrir}>
        <Icone nome="camera" tam={26} />
        <b>Foto do dia</b>
        {mandaram.length
          ? <span className="ja" role="img" aria-label={`Já mandaram: ${mandaram.map((p) => p.nome).join(', ')}`}>{mandaram.slice(0, mandaram.length > 4 ? 3 : 4).map((p) => <Retrato key={p.id} tam={30} visual={p.visual} />)}{mandaram.length > 4 && <b>+{mandaram.length - 3}</b>}</span>
          : !eu.fotoPaga && <span>{PONTOS.fotoDoDia} moedas</span>}
      </button>
    )
  }

  const ordem = [eu, ...sala.pessoas.filter((p) => p !== eu)]
  return (
    <section className="dodia" aria-labelledby="t-dodia">
      <div className="tema">
        <h2 id="t-dodia">{sala.tema}</h2>
        <button className="duvida" aria-label="O que é a foto do dia?" aria-expanded={ajuda} aria-controls="ajuda-dodia" onClick={() => setAjuda(!ajuda)}>?</button>
      </div>
      <p id="ajuda-dodia" className="ajuda" hidden={!ajuda}>
        Todo dia a sala ganha um tema. Mande uma foto dele para ver as dos outros. À meia-noite todas somem. É opcional e vale {PONTOS.fotoDoDia} moedas, uma vez por dia.
      </p>
      <ul style={{ '--n': ordem.length > 5 ? Math.ceil(ordem.length / 2) : Math.max(3, ordem.length) }}>
        {ordem.map((p) => {
          const f = p.fotoDoDia
          const meu = p === eu
          const gostaram = f ? sala.pessoas.filter((x) => f.fogos.includes(x.id)) : []
          return (
            <li key={p.id} style={{ '--c': CORES[p.cor].base }}>
              {!f && meu && <button className="quadro minha" onClick={mandar} aria-label="Mandar a sua foto"><Icone nome="camera" tam={34} /></button>}
              {!f && !meu && !mandei && <button className="quadro" onClick={() => perfil(p.id)} aria-label={`Ver o perfil de ${p.nome}`}><Retrato tam={40} visual={p.visual} apagado /></button>}
              {!f && !meu && mandei && (
                <button className="quadro falta" disabled={p.pedidos.includes(eu.id)} onClick={() => pedir(p.id)}>
                  <Retrato tam={40} visual={p.visual} apagado />
                  <span><Icone nome="chamar" tam={16} />{p.pedidos.includes(eu.id) ? 'Pediu' : 'Pedir'}<span className="so-leitor"> a foto de {p.nome}</span></span>
                </button>
              )}
              {f && !mandei && <button className="quadro tampada" onClick={trancada} aria-label={`Foto de ${p.nome}, tampada até você mandar a sua`}><Retrato tam={40} visual={p.visual} /></button>}
              {f && mandei && (
                <button className="quadro cheia" onClick={() => ver(p.id)} aria-label={`Ver a foto de ${p.nome}`}>
                  <Miniatura key={f.id} id={f.id} icone="camera" />
                  {gostaram.length > 0 && <span className="fogos"><Fogos de={gostaram.length > 3 ? gostaram.slice(0, 1) : gostaram} tam={16} />{gostaram.length > 3 && <b>{gostaram.length}</b>}</span>}
                </button>
              )}
              <small>{meu ? 'Você' : p.nome}</small>
            </li>
          )
        })}
        {ordem.length === 1 && convidar && <li><button className="quadro" onClick={convidar} aria-label="Convidar alguém"><Icone nome="mais" tam={24} /></button><small>Convidar</small></li>}
      </ul>
    </section>
  )
}
