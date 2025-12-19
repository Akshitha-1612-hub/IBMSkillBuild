
import { GoogleGenAI, Type } from "@google/genai";
import { Category, AIResponse } from "../types";

const API_KEY = process.env.API_KEY;

export const generateGroceryList = async (prompt: string): Promise<AIResponse> => {
  if (!API_KEY) throw new Error("API Key is missing");

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on this request: "${prompt}", generate a structured grocery list. 
    Categorize items accurately. 
    Provide a short, friendly suggestion or tip related to the list.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                quantity: { type: Type.STRING },
                category: { 
                  type: Type.STRING,
                  enum: Object.values(Category)
                }
              },
              required: ["name", "quantity", "category"]
            }
          },
          suggestion: { type: Type.STRING }
        },
        required: ["items", "suggestion"]
      }
    }
  });

  try {
    return JSON.parse(response.text) as AIResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Could not process AI response.");
  }
};
