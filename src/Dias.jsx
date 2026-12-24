import { CORES } from '../shared/loja.js'
import { Icone } from './icones.jsx'
import { useLarga } from './telas/Moldura.jsx'

const chave = (d) => d.toLocaleDateString('en-CA')
const mes = (d) => d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')

/** Os dias seguidos de alguém. Fica apagado enquanto falta fazer a de hoje. */
export const Foguinho = ({ n, aceso, cor, tam }) => (
  <span className="foguinho" style={{ '--c': aceso ? CORES[cor].base : '#5c5852' }}>
    <Icone nome="fogo" tam={tam} /><b>{n}</b><span className="so-leitor"> {n === 1 ? 'dia seguido' : 'dias seguidos'}{aceso ? '' : ', falta hoje'}</span>
  </span>
)

/** Um bloquinho por dia, uma coluna por semana (de segunda a domingo). Mais atividades, cor mais forte. */
export function Dias({ feitos, cor, semanas: fixas }) {
  const larga = useLarga()
  const semanas = fixas ?? (larga ? 26 : 18)
  const hoje = new Date()
  hoje.setHours(12, 0, 0, 0) // meio-dia: a troca de horário de verão não pula nem repete dia
  const inicio = new Date(hoje)
  inicio.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7) - (semanas - 1) * 7)
  const dias = Array.from({ length: semanas * 7 }, (_, i) => {
    const d = new Date(inicio)
    d.setDate(inicio.getDate() + i)
    return d
  }).filter((d) => d <= hoje)
  // o nome do mês fica na primeira semana que começa nele
  const meses = dias.filter((_, i) => i % 7 === 0).map((d, s, todas) => (s === 0 || d.getMonth() !== todas[s - 1].getMonth() ? { s, nome: mes(d) } : null))
    .filter(Boolean).filter((m, i, todos) => (todos[i + 1]?.s ?? semanas) - m.s >= 2)
  const total = Object.keys(feitos).length

  return (
    <div className="feitos" style={{ '--c': CORES[cor].base, '--semanas': semanas }}>
      <p><b>{total}</b> {total === 1 ? 'dia feito' : 'dias feitos'}</p>
      <div className="blocos" aria-hidden="true">
        {dias.map((d) => {
          const n = feitos[chave(d)] ?? 0
          return <i key={chave(d)} data-n={n} className={d.getTime() === hoje.getTime() ? 'hoje' : undefined}
            title={`${d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}: ${n} de 3`} />
        })}
      </div>
      <div className="meses" aria-hidden="true">{meses.map((m) => <span key={m.s} style={{ gridColumnStart: m.s + 1 }}>{m.nome}</span>)}</div>
    </div>
  )
}
