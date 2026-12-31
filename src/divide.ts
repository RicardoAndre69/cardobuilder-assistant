export type Trecho = { pagina: number; texto: string };

export function dividirEmTrechos(paginas: string[], tamanho = 1000, sobreposicao = 200) {
  const trechos: Trecho[] = [];

  paginas.forEach((conteudo, i) => {
    const limpo = conteudo.replace(/\s+/g, " ").trim();

    for (let inicio = 0; inicio < limpo.length; inicio += tamanho - sobreposicao) {
      trechos.push({ pagina: i + 1, texto: limpo.slice(inicio, inicio + tamanho) });
      if (inicio + tamanho >= limpo.length) break;
    }
  });

  return trechos;
}