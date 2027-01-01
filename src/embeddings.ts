import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function gerarEmbeddings(textos: string[], taskType: "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY") {
  const vetores: number[][] = [];

  for (let i = 0; i < textos.length; i += 50) {
    const resposta = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: textos.slice(i, i + 50),
      config: { taskType, outputDimensionality: 768 },
    });
    vetores.push(...resposta.embeddings!.map((e) => e.values!));
  }

  return vetores;
}