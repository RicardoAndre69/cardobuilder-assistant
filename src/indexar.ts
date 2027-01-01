import { pool } from "./db.js";
import { extrairPaginas } from "./pdf.js";
import { dividirEmTrechos } from "./divide.js";
import { gerarEmbeddings } from "./embeddings.js";

const documento = process.argv[2] ?? "edital.pdf";

await pool.query("CREATE EXTENSION IF NOT EXISTS vector");
await pool.query(`CREATE TABLE IF NOT EXISTS chunks (
  id SERIAL PRIMARY KEY,
  document TEXT NOT NULL,
  page INT NOT NULL,
  content TEXT NOT NULL,
  embedding VECTOR(768) NOT NULL
)`);

const trechos = dividirEmTrechos(await extrairPaginas(`documents/${documento}`));
const vetores = await gerarEmbeddings(trechos.map((t) => t.texto), "RETRIEVAL_DOCUMENT");

await pool.query("DELETE FROM chunks WHERE document = $1", [documento]);

for (const [i, t] of trechos.entries()) {
  await pool.query(
    "INSERT INTO chunks (document, page, content, embedding) VALUES ($1, $2, $3, $4)",
    [documento, t.pagina, t.texto, JSON.stringify(vetores[i])]
  );
}

console.log(`${trechos.length} trechos salvos`);