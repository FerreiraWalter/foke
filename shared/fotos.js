// Foto do dia: a sala toda fotografa a mesma coisa. A ordem já vem misturada e é seguida um por dia.
export const TEMAS = [
  'O objeto mais velho que você tem',
  'A vista da janela mais perto',
  'A última foto que você tirou',
  'Algo que você devia ter jogado fora',
  'Sua geladeira aberta',
  'Seu chaveiro',
  'O que está na sua frente',
  'A coisa mais inútil da casa',
  'O que você está comendo',
  'Algo que era de outra pessoa',
  'Seu calçado de hoje',
  'O canto mais bagunçado',
  'Uma foto que precisa de explicação',
  'Algo quebrado que você ainda usa',
  'Sua mesa do jeito que está',
  'Algo que você não empresta',
  'Onde você está sentado',
  'Algo que você ganhou e nunca usou',
  'A foto mais antiga do seu celular',
  'O que você devia estar fazendo',
  'A roupa mais velha que você ainda usa',
  'O que está do seu lado',
  'Uma compra que você se arrependeu',
  'Sua cama do jeito que está',
  'Algo que você guarda sem saber por quê',
  'Seu lugar preferido da casa',
  'Uma foto que você não sabe por que tirou',
  'O que tem na sua mochila ou bolsa',
  'A última coisa que você comprou',
  'Algo que você usa todo dia',
]

/** Cada sala começa num ponto diferente da lista, e só repete depois de passar por todos. */
export function temaDe(codigo, data) {
  const dia = Math.floor(Date.parse(data + 'T12:00:00Z') / 86_400_000)
  const comeco = [...codigo].reduce((n, l) => n * 31 + l.charCodeAt(0), 7) % 9973
  return TEMAS[(dia + comeco) % TEMAS.length]
}
