import { Retrato } from './Boneco.jsx'
import { doMeio, Fogo } from './Fogo.jsx'
import { Icone } from './icones.jsx'

const feitas = (p) => p.picks?.filter((x) => x.done).length ?? 0

/** A fogueira de todos, uma só, com a foto de cada pessoa embaixo da sua chama. Com a sala cheia as fotos encolhem para caber na fileira. */
export function Roda({ sala, eu, refFogo, verPerfil, convidar }) {
  const { pessoas } = sala
  const lugares = doMeio(Math.max(5, pessoas.length))
  return (
    <div ref={(el) => { refFogo.current = el && { tela: el.firstChild, lugar: (lugares[pessoas.indexOf(eu)] + 0.5) / lugares.length } }}>
      <Fogo chamas={pessoas.map((p) => ({ cor: p.cor, n: feitas(p) }))} />
      <div className="sentados" style={{ '--n': lugares.length }}>
        {lugares.map((_, lugar) => {
          const p = pessoas[lugares.indexOf(lugar)]
          if (p) return <button key={p.id} className="ver-perfil" title={p.nome} onClick={() => verPerfil(p.id)} aria-label={p === eu ? 'Abrir perfil e loja' : `Ver o perfil de ${p.nome}`}><Retrato tam={44} visual={p.visual} apagado={!feitas(p)} /></button>
          return convidar
            ? <button key={lugar} onClick={convidar} aria-label="Convidar alguém"><Icone nome="mais" tam={20} /></button>
            : <span key={lugar} className="trancado"><Icone nome="cadeado" tam={22} /></span>
        })}
      </div>
    </div>
  )
}
