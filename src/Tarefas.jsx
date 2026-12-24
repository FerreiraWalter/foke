import { useRef, useState } from 'react'
import { Icone } from './icones.jsx'
import { Miniatura } from './provas.jsx'

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// espera a tela mostrar o novo estado antes de soltar a animação, senão pisca
const pintou = () => new Promise((r) => setTimeout(r, 60))
const vibrar = (ms) => navigator.vibrate?.(ms)

/** picks: [{ icone, texto, done, prova }]. mudar(i, done) devolve uma promessa. */
/** refFogo: { tela, lugar }, o desenho do fogo e onde a minha chama está na largura dele, de 0 a 1. */
export function Tarefas({ picks, mudar, mostrar, ver, refFogo }) {
  return (
    <div className="tarefas">
      {picks.map((p, i) => <Peca key={i} p={p} mudar={(done) => mudar(i, done)} mostrar={() => mostrar(i)} ver={() => ver(i)} refFogo={refFogo} />)}
    </div>
  )
}

/** A tarefa é uma peça: arrasta (ou toca) e ela voa para o seu trecho do fogo. */
function Peca({ p, mudar, mostrar, ver, refFogo }) {
  const peca = useRef()
  const inicio = useRef(null)
  const [voando, setVoando] = useState(false)

  async function lancar(dx = 0, dy = 0) {
    if (voando) return
    setVoando(true)
    const fogo = refFogo.current
    if (fogo && !calmo()) {
      const f = fogo.tela.getBoundingClientRect()
      const c = peca.current.parentElement.getBoundingClientRect()
      const x = f.left + f.width * fogo.lugar - (c.left + c.width / 2)
      const y = f.bottom - f.height * 0.14 - (c.top + c.height / 2)
      await peca.current.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(1.06)`, easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: `translate(${(dx + x) / 2}px, ${Math.min(dy, y) - 70}px) scale(.8) rotate(${x > 0 ? 80 : -80}deg)`, offset: 0.5, easing: 'cubic-bezier(.6,0,.9,.5)' },
        { transform: `translate(${x}px, ${y}px) scale(.12) rotate(${x > 0 ? 200 : -200}deg)` },
      ], { duration: 520, fill: 'forwards' }).finished
    }
    vibrar(25)
    await mudar(true)
    await pintou()
    peca.current?.getAnimations().forEach((a) => a.cancel())
    if (peca.current) peca.current.style.transform = ''
    setVoando(false)
  }

  const descer = (ev) => {
    if (p.done || voando || ev.button) return
    ev.currentTarget.setPointerCapture(ev.pointerId)
    inicio.current = { x: ev.clientX, y: ev.clientY }
  }
  const mover = (ev) => {
    if (!inicio.current) return
    const dx = ev.clientX - inicio.current.x
    const dy = ev.clientY - inicio.current.y
    peca.current.style.transform = `translate(${dx}px, ${dy}px) scale(1.06) rotate(${Math.max(-18, Math.min(18, dx * 0.1))}deg)`
  }
  const soltar = (ev) => {
    if (!inicio.current) return
    const dx = ev.clientX - inicio.current.x
    const dy = ev.clientY - inicio.current.y
    inicio.current = null
    if (ev.type === 'pointerup' && (Math.hypot(dx, dy) < 8 || dy < -50)) return lancar(dx, dy)
    const de = peca.current.style.transform
    peca.current.style.transform = ''
    if (!calmo()) peca.current.animate([{ transform: de }, { transform: 'translate(0, 0)' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' })
  }

  return (
    <div className="posto">
    <button className="alvo" aria-pressed={p.done} data-voando={voando || undefined}
      onPointerDown={descer} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar}
      onClick={(ev) => { if (p.prova) ver(); else if (p.done) mudar(false); else if (ev.detail === 0) lancar() }}>
      <span className="vaga">
        {p.prova ? <span className="prova"><Miniatura id={p.prova.id} icone={p.icone} /></span> : <Icone nome="certo" tam={30} />}
        {!p.done && <span className="peca" ref={peca}><Icone nome={p.icone} tam={38} /></span>}
      </span>
      <span className="legenda">{p.texto}</span>
    </button>
    {p.done && !p.prova && !voando && <button className="mostrar" onClick={mostrar} aria-label={`Mostrar foto ou texto de ${p.texto}`}><Icone nome="camera" tam={20} /></button>}
    </div>
  )
}
