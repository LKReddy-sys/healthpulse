import { GoogleGenAI } from "@google/genai";

// Support both Vite (import.meta.env) and standard Node environments
const apiKey = (import.meta.env && import.meta.env.VITE_API_KEY) ? import.meta.env.VITE_API_KEY : '';
const ai = new GoogleGenAI({ apiKey });

export const generateHealthTip = async (): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = "Give me one short, interesting, and actionable health tip or fun fact. Keep it under 30 words. Do not include 'Here is a tip:' prefix.";
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    
    return response.text || "Drink water and stay active!";
  } catch (error) {
    console.error("Error generating tip:", error);
    return "Stay hydrated and get enough sleep!";
  }
};

export const chatWithHealthBuddy = async (message: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are HealthPulse, a friendly and empathetic AI health assistant. Your goal is to provide general wellness advice, explain medical terms simply, and motivate users to live healthier. IMPORTANT: You are NOT a doctor. Always disclaim that your advice is for informational purposes only and users should see a professional for medical concerns. Keep answers concise and mobile-friendly.",
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    throw new Error("I'm having trouble connecting right now. Please try again later.");
  }
};