import { useCallback, useEffect, useState } from 'react'
import { CORES, MAX_PESSOAS } from '../../shared/loja.js'
import { listar } from '../../shared/nomes.js'
import { verSala } from '../api.js'
import { Fogo } from '../Fogo.jsx'

/** A sala de um link de convite, enquanto a pessoa ainda não faz parte dela. */
export function useConvite(codigo) {
  const [sala, setSala] = useState(null)
  const [erro, setErro] = useState('')
  const buscar = useCallback(() => verSala(codigo).then(setSala).catch((e) => setErro(e.message)), [codigo])
  useEffect(() => { if (codigo) buscar() }, [codigo, buscar])
  const usadas = sala?.pessoas.map((p) => p.cor) ?? []
  return { sala, erro, usadas, cheia: usadas.length >= MAX_PESSOAS, fechada: sala?.fechada, buscar }
}

const LARGA = matchMedia('(min-width: 700px)')
/** No celular o fogo tem menos pontos, do mesmo tamanho dos da sala. */
export function useLarga() {
  const [larga, setLarga] = useState(LARGA.matches)
  useEffect(() => {
    const f = () => setLarga(LARGA.matches)
    LARGA.addEventListener('change', f)
    return () => LARGA.removeEventListener('change', f)
  }, [])
  return larga
}

/** Fundo das telas de fora da sala: título à esquerda, formulário à direita e o fogo no chão. Com `topo` (o perfil), sem o fogo. */
export function Moldura({ codigo, convite, cor = 'ferrugem', topo, children }) {
  const { sala, cheia, erro, fechada } = convite
  const larga = useLarga()
  const chamas = codigo && sala
    ? [...sala.pessoas.map((p) => ({ cor: p.cor, n: 1.2 })), ...(cheia ? [] : [{ cor, n: 3 }])]
    : [cor, ...Object.keys(CORES).filter((c) => c !== cor).slice(0, 4)].map((c, i) => ({ cor: c, n: i ? 1 : 3 }))
  return (
    <main className="entrada">
      {topo ?? (
        <section className="abertura">
          <h1 className={codigo ? '' : 'marca'}>
            {!codigo ? 'FOKE' : fechada === 'removido' ? 'O admin removeu você desta sala' : fechada ? 'Sala privada' : cheia ? `Essa sala já tem ${MAX_PESSOAS} pessoas`
              : sala ? `${listar(sala.pessoas.map((p) => p.nome))} ${sala.pessoas.length > 1 ? 'estão' : 'está'} te esperando` : 'Convite'}
          </h1>
          {!fechada ? <p>{sala?.nome && <b>{sala.nome}. </b>}Crie uma sala, chame até {MAX_PESSOAS - 1} pessoas e dispute quem é mais constante.</p>
            : fechada === 'privada' && <p>Só abre para quem já está nela.</p>}
          {codigo && erro && <p className="erro" role="alert">{erro}</p>}
        </section>
      )}
      {children}
      {!topo && <Fogo chamas={chamas} {...(larga ? { colunas: 120, linhas: 44 } : { colunas: 70, linhas: 36 })} />}
    </main>
  )
}
