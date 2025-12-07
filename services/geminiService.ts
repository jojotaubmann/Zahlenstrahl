import { GoogleGenAI, Type } from "@google/genai";

const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) ? process.env.API_KEY : '';
const ai = new GoogleGenAI({ apiKey });

export const findNumberFromContext = async (query: string): Promise<number | null> => {
  if (!query.trim()) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Finde eine passende ganze Zahl (Integer) basierend auf der folgenden Eingabe: "${query}". 
      Wenn es sich um ein historisches Ereignis handelt, gib das Jahr zurück. 
      Wenn es eine mathematische Frage ist, gib das Ergebnis zurück.
      Begrenze die Zahl auf den Bereich 1 bis 1.000.000.
      Gib nur die Zahl zurück.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            result: {
              type: Type.INTEGER,
              description: "Die extrahierte oder berechnete Zahl."
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return null;
    
    const data = JSON.parse(jsonText);
    return data.result || null;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};