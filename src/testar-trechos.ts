import { extrairPaginas } from "./pdf.js";
import { dividirEmTrechos } from "./divide.js";

const paginas = await extrairPaginas("documents/edital.pdf");
const trechos = dividirEmTrechos(paginas);

console.log(`${paginas.length} páginas, ${trechos.length} trechos`);
console.log(trechos.slice(0, 3));