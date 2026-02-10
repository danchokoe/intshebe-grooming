import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getClient = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY not set in environment");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getGroomingAdvice = async (userQuery: string): Promise<string> => {
  const ai = getClient();
  if (!ai) {
    return "I'm currently offline (API Key missing). However, I'd recommend starting with our Beard Oil for hydration!";
  }

  // Create a context-aware prompt about the products
  const productContext = PRODUCTS.map(p => `${p.name} (${p.category}): ${p.description} - Price: R${p.price}`).join('\n');
  
  const systemInstruction = `You are "Intshebe AI", a knowledgeable and sophisticated grooming consultant for Intshebe, a premium beard care brand.
  
  Your tone is helpful, masculine, sophisticated, and encouraging.
  
  You have access to the following Intshebe products:
  ${productContext}
  
  Rules:
  1. Only recommend Intshebe products.
  2. Answer grooming questions briefly (under 100 words).
  3. If someone asks about beard growth, be realistic but mention the Growth Serum.
  4. If someone has dry skin/beard, recommend the Oil and Balm.
  5. Always be polite.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || "I apologize, I'm having trouble thinking of a good recommendation right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the grooming server. Please try again later.";
  }
};

export const analyzeBeardImage = async (imageData: string): Promise<string> => {
  const ai = getClient();
  if (!ai) {
    return "I'm currently offline (API Key missing). However, I'd recommend starting with our Beard Oil for hydration!";
  }

  const productContext = PRODUCTS.map(p => `${p.name} (${p.category}): ${p.description} - Price: R${p.price}`).join('\n');
  
  const systemInstruction = `You are "Intshebe AI", an expert beard grooming consultant for Intshebe, a premium South African beard care brand.
  
  Your task is to analyze beard photos and provide personalized grooming advice.
  
  Available Intshebe products:
  ${productContext}
  
  When analyzing a beard image:
  1. Assess beard health (dryness, texture, density, length)
  2. Identify any issues (patchiness, dryness, lack of shine, unruliness)
  3. Provide specific product recommendations from Intshebe's range
  4. Give 2-3 actionable grooming tips
  5. Be encouraging and positive
  6. Keep response under 150 words
  
  Format your response as:
  - Beard Assessment: [brief observation]
  - Recommended Products: [specific Intshebe products]
  - Grooming Tips: [2-3 practical tips]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: [
        {
          parts: [
            { text: "Please analyze this beard and provide personalized grooming recommendations." },
            { 
              inlineData: {
                mimeType: "image/jpeg",
                data: imageData.split(',')[1] // Remove data:image/jpeg;base64, prefix
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "I apologize, I'm having trouble analyzing the image right now.";
  } catch (error) {
    console.error("Gemini Vision API Error:", error);
    return "I'm having trouble analyzing the image. Please ensure it's a clear photo of your beard and try again.";
  }
};