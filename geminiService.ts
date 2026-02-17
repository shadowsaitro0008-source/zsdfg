
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getPhilosophicalReflection(text: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyse ce texte philosophique sur la technologie et propose une réflexion courte et profonde (environ 50 mots) suivie d'un contre-argument éthique constructif. Texte : "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insight: { type: Type.STRING, description: "Une réflexion profonde sur le texte." },
            counterPerspective: { type: Type.STRING, description: "Un contre-point éthique." }
          },
          required: ["insight", "counterPerspective"]
        }
      }
    });
    
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      insight: "La technologie est le miroir de notre désir d'infini.",
      counterPerspective: "Cependant, n'oublions pas que la machine ne doit pas remplacer le coeur."
    };
  }
}
