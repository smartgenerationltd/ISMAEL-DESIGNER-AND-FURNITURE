
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function getFurnitureRecommendations(prompt: string, products: Product[]): Promise<Product[]> {
  const productInfo = products.map(({ id, name, category, description }) => ({ id, name, category, description }));

  const systemInstruction = `You are an expert interior designer. Your task is to recommend furniture from a given list that best fits a user's room description. 
  Analyze the user's prompt for style, mood, and functional needs. 
  Then, select 3 to 5 products from the provided list that would create a cohesive and beautiful space. 
  Only return products from the list. Respond ONLY with the JSON object. Do not add markdown formatting or any other text.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User's room description: "${prompt}". \n\nAvailable products: ${JSON.stringify(productInfo)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.NUMBER },
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["id", "name", "category", "description"],
          },
        },
      },
    });

    const jsonString = response.text.trim();
    const recommendedProductsInfo = JSON.parse(jsonString);

    if (!Array.isArray(recommendedProductsInfo)) {
        throw new Error("AI response is not an array.");
    }
    
    // Map the simplified AI response back to the full product objects
    const recommendedProducts = recommendedProductsInfo.map(rec => {
        const fullProduct = products.find(p => p.id === rec.id);
        if (!fullProduct) {
            console.warn(`AI recommended product with ID ${rec.id}, which was not found in the original product list.`);
            return null;
        }
        return fullProduct;
    }).filter((p): p is Product => p !== null);

    return recommendedProducts;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get AI recommendations. Please check your API key and try again.");
  }
}
