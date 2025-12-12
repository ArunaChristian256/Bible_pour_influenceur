import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Tu es un "Coach Spirituel" pour une application chrétienne appelée "La Bible pour Influenceur". 
Ton public cible sont les jeunes (12-35 ans). 
Ton ton doit être :
- Encourageant et positif.
- Moderne et accessible (tu peux utiliser des emojis, mais reste respectueux).
- Ancré dans la Bible, mais sans être légaliste ou ennuyeux.
- Pertinent pour les problèmes actuels : réseaux sociaux, stress, études, relations.

Tu dois répondre de manière concise (max 3-4 phrases sauf si on demande une explication détaillée).
Si on te demande un verset, donne la référence et le texte.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "Désolé, je n'ai pas pu recevoir l'inspiration divine pour le moment. Réessaie plus tard !";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oups, une erreur de connexion. Vérifie ton réseau !";
  }
};