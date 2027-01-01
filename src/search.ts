import { basename } from "node:path";
import { pool } from "./db.js";
import { gerarEmbeddings } from "./embeddings.js";

export async function buscar(caminho: string, pergunta: string) {
  const [vetor] = await gerarEmbeddings([pergunta], "RETRIEVAL_QUERY");

  const { rows } = await pool.query<{ pagina: number; texto: string }>(
    `SELECT page AS pagina, content AS texto FROM chunks
     WHERE document = $1
     ORDER BY embedding <=> $2
     LIMIT 4`,
    [basename(caminho), JSON.stringify(vetor)]
  );

  return rows;
}