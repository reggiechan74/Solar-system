import { GoogleGenAI, Type } from "@google/genai";
import { GeminiPlanetResponse } from '../types';

// Initialize Gemini Client
// Note: process.env.API_KEY is injected by the runtime environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchPlanetDetails = async (planetName: string): Promise<GeminiPlanetResponse | null> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Provide a fun, structured profile for the planet ${planetName}. Include a "did you know" fact, a hypothetical "weather report" for today, and a brief history highlight.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fact: { type: Type.STRING, description: "A fascinating, lesser-known fact about the planet." },
            weather: { type: Type.STRING, description: "A creative, hypothetical weather report for the planet right now." },
            history: { type: Type.STRING, description: "A brief highlight of the planet's discovery or exploration history." }
          },
          required: ["fact", "weather", "history"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as GeminiPlanetResponse;
  } catch (error) {
    console.error("Error fetching planet details from Gemini:", error);
    return null;
  }
};
