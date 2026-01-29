import { GoogleGenAI, Type } from "@google/genai";
import { FilterState } from '@types';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const parseSmartSearch = async (query: string): Promise<Partial<FilterState> | null> => {
  if (!apiKey) {
    console.warn("API Key not found for Gemini");
    return null;
  }

  try {
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model,
      contents: `Extract real estate search filters from this user query: "${query}".
      Return a JSON object with optional fields:
      - minPrice (number)
      - maxPrice (number)
      - beds (number, minimum beds)
      - baths (number, minimum baths)
      - type (string, one of: House, Apartment, Condo, Villa)
      - amenities (array of strings, match closest from: Pool, Gym, Garage, Garden, Fireplace, Waterfront, Doorman, Smart Home)
      
      If a value is not specified or implied, omit the field or use null.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            minPrice: { type: Type.NUMBER, nullable: true },
            maxPrice: { type: Type.NUMBER, nullable: true },
            beds: { type: Type.NUMBER, nullable: true },
            baths: { type: Type.NUMBER, nullable: true },
            type: { type: Type.STRING, nullable: true },
            amenities: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              nullable: true
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Partial<FilterState>;
    }
    return null;
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return null;
  }
};
