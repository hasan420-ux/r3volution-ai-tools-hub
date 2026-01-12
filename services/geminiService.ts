
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private getInstance() {
      // Ensure we always have a fresh instance if needed, though here we reuse.
      return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(prompt: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []): Promise<string> {
    const ai = this.getInstance();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
      });
      return response.text || "No response generated.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  }

  async generateImage(prompt: string): Promise<string | null> {
    const ai = this.getInstance();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Gemini Image Gen Error:", error);
      return null;
    }
  }

  async analyzeImage(prompt: string, base64Image: string, mimeType: string): Promise<string> {
    const ai = this.getInstance();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Image, mimeType } },
            { text: prompt }
          ]
        }
      });
      return response.text || "No analysis generated.";
    } catch (error) {
      console.error("Gemini Vision Error:", error);
      return `Vision Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  }
}

export const geminiService = new GeminiService();
