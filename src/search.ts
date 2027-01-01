import { extrairPaginas } from "./pdf.js";
import { dividirEmTrechos } from "./divide.js";
import { gerarEmbeddings } from "./embeddings.js";

function similaridade(a: number[], b: number[]) {
  let produto = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    produto += a[i] * b[i];
    na += a[i] ** 2;
    nb += b[i] ** 2;
  }
  return produto / (Math.sqrt(na) * Math.sqrt(nb));
}

export async function buscar(caminho: string, pergunta: string) {
  const trechos = dividirEmTrechos(await extrairPaginas(caminho));
  const vetores = await gerarEmbeddings(trechos.map((t) => t.texto), "RETRIEVAL_DOCUMENT");
  const [vetorPergunta] = await gerarEmbeddings([pergunta], "RETRIEVAL_QUERY");

  return trechos
    .map((t, i) => ({ ...t, nota: similaridade(vetorPergunta, vetores[i]) }))
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 4);
}