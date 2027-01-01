import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy } from "unpdf";

export async function extrairPaginas(origem: string | Uint8Array) {
  const dados = typeof origem === "string" ? await readFile(origem) : origem;
  const pdf = await getDocumentProxy(new Uint8Array(dados));
  const { text } = await extractText(pdf, { mergePages: false });
  return text;
}