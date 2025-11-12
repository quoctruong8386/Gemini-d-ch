
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function translateText(text: string, sourceLang: string, targetLang: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [{ text: text }],
        },
        config: {
            systemInstruction: `You are an expert translator. Translate the provided text from ${sourceLang} into ${targetLang}. The translation must be natural, informal, and conversational, as if spoken between friends in a real-life conversation. Do not add any extra commentary, prefixes, or explanations. Only return the translated text directly.`,
        }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error translating text with Gemini:", error);
    throw new Error("Failed to get translation from the API.");
  }
}
