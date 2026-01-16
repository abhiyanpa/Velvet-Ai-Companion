
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

class GeminiService {
  private ai: GoogleGenAI | null = null;
  private chatSession: Chat | null = null;

  private getAI() {
    if (!this.ai) {
      this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    }
    return this.ai;
  }

  public async startChat(history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    const ai = this.getAI();
    // Using gemini-3-flash-preview: best balance for Free Tier limits and performance.
    this.chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.85, 
        topP: 0.95,
        topK: 50,
      },
      history: history.length > 0 ? history : undefined,
    });
    return this.chatSession;
  }

  public async sendMessageStream(message: string, onChunk: (text: string) => void) {
    if (!this.chatSession) {
      await this.startChat();
    }

    try {
      const result = await this.chatSession!.sendMessageStream({ message });
      let fullText = "";
      for await (const chunk of result) {
        const chunkText = (chunk as GenerateContentResponse).text || "";
        if (chunkText) {
          fullText += chunkText;
          onChunk(fullText);
        }
      }
      return fullText;
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      
      // Handle rate limits or safety filter blocks gracefully in character
      if (error?.message?.includes("429")) {
        return "wait, i'm losing my breath... give me just a second to catch it.";
      }
      
      if (error?.message?.includes("Expired") || error?.message?.includes("404")) {
         this.chatSession = null;
         return "sorry, i got distracted... what were we just talking about?";
      }

      throw error;
    }
  }
}

export const geminiService = new GeminiService();
