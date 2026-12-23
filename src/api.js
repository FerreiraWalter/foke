async function pedir(caminho, corpo, raiz = '/api/salas') {
  let r
  try {
    r = await fetch(raiz + caminho, corpo && {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo),
    })
  } catch {
    throw new Error('Sem conexão com o servidor. Confira a internet e tente de novo.')
  }
  const dados = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(dados.erro ?? 'O servidor tropeçou. Tente de novo.'), { status: r.status })
  return dados
}

// códigos novos são 5 letras e números; os antigos têm hífen e minúsculas
export function lerCodigo(texto) {
  const c = texto.trim()
  if (/^[a-z0-9]{5}$/i.test(c)) return c.toUpperCase()
  return /^[a-z]+-\d+$/i.test(c) ? c.toLowerCase() : null
}

export const verSala = (codigo) => pedir('/' + encodeURIComponent(codigo))
export const abrirSala = (dados) => pedir('', { ...dados, tz: Intl.DateTimeFormat().resolvedOptions().timeZone })
export const entrarNaSala = (codigo, dados) => pedir(`/${encodeURIComponent(codigo)}/entrar`, dados)
export const agir = (codigo, acao, dados) => pedir(`/${encodeURIComponent(codigo)}/${acao}`, dados)

// ---------- conta ----------
// Antes do login, quem eu era em cada sala ficava neste navegador. Ao entrar, isso vai para a conta e sai daqui.
const CHAVE = 'foke:salas'
const salasAntigas = () => {
  try { return Object.entries(JSON.parse(localStorage.getItem(CHAVE)) ?? {}).map(([codigo, { id, chave }]) => ({ codigo, id, chave })) } catch { return [] }
}
export const temSalasAntigas = () => salasAntigas().length > 0

const abrirConta = (acao) => async (dados) => {
  const { conta } = await pedir('/' + acao, { ...dados, salas: salasAntigas() }, '/api/conta')
  localStorage.removeItem(CHAVE)
  return conta
}
export const criarConta = abrirConta('criar')
export const entrarNaConta = abrirConta('entrar')
export const sairDaConta = () => pedir('/sair', {}, '/api/conta')
export const verConta = () => pedir('', undefined, '/api/conta').then((r) => r.conta)
