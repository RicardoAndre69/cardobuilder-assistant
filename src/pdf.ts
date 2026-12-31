import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy } from "unpdf";

export async function extrairPaginas(caminho: string) {
  const arquivo = await readFile(caminho);
  const pdf = await getDocumentProxy(new Uint8Array(arquivo));
  const { text } = await extractText(pdf, { mergePages: false });
  return text;
}