import { GoogleGenAI, Type } from "@google/genai";
import { DreamResponse, InterpretationMode } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const interpretDream = async (
  dreamText: string,
  mode: InterpretationMode
): Promise<DreamResponse> => {
  const ai = getClient();

  const systemInstruction = `
    You are "Oneiric Mirror" (梦境解析平台), a sophisticated dual-core AI dream interpreter.
    You combine the logic of Modern Psychology (Freud, Jung, Neuroscience) with the wisdom of Traditional Chinese Culture (Zhou Gong, I Ching, TCM).
    
    Your goal is to provide a structured analysis of the user's dream.
    
    1. **Scientific Core**: Analyze emotions, latent content, and subconscious projections. Be empathetic and logical.
    2. **Cultural Core**: Analyze based on 'Zhou Gong Interprets Dreams' and 'Five Elements'. Provide a fortune/omen and a poetic interpretation.
    
    The user has selected the mode: ${mode === InterpretationMode.ORACLE ? "ORACLE (Focus on destiny/fortune)" : "THERAPIST (Focus on introspection/psychology)"}.
    Even though a mode is selected, provide BOTH analyses in the JSON, but tailor the 'summary' field to match the selected mode's tone.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: dreamText,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          scientific: {
            type: Type.OBJECT,
            properties: {
              emotionalState: { type: Type.STRING, description: "Core emotions identified (e.g., Anxiety, Hope)" },
              subconsciousProjection: { type: Type.STRING, description: "What the dream symbols represent in the subconscious" },
              psychologicalAdvice: { type: Type.STRING, description: "Actionable advice based on psychology" },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 key psychological themes" }
            },
            required: ["emotionalState", "subconsciousProjection", "psychologicalAdvice", "keywords"]
          },
          cultural: {
            type: Type.OBJECT,
            properties: {
              omen: { type: Type.STRING, description: "The fortune status (e.g., 大吉, 小凶, 平)" },
              interpretation: { type: Type.STRING, description: "Traditional interpretation referencing Zhou Gong or I Ching" },
              fiveElements: { type: Type.STRING, description: "Analysis based on Wu Xing (Five Elements) and body organs if applicable" },
              poem: { type: Type.STRING, description: "A 4-line classical style Chinese poem (Jueju) summarizing the dream's meaning" }
            },
            required: ["omen", "interpretation", "fiveElements", "poem"]
          },
          summary: { type: Type.STRING, description: "A short, punchy summary of the interpretation suitable for a social media caption." }
        },
        required: ["scientific", "cultural", "summary"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from oracle.");
  }

  return JSON.parse(response.text) as DreamResponse;
};