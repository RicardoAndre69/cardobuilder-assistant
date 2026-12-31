import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const resposta = await ai.models.generateContent({
  model: "gemini-3.8-flash",
  contents: "Explique em uma frase o que é um edital de obra pública.",
});

console.log(resposta.text);