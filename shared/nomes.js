/** "Ana, Bia e Caio". Passou de quatro, junta o resto: "Ana, Bia, Caio e mais 6". */
export const listar = (nomes) => new Intl.ListFormat('pt-BR').format(nomes.length > 4 ? [...nomes.slice(0, 3), `mais ${nomes.length - 3}`] : nomes)
