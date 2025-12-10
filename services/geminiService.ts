import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.error('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env.local file');
    }
    this.ai = new GoogleGenAI({ apiKey: apiKey || '' });
  }

  public initChat() {
    this.chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are "Lithos", an ancient digital guardian of human history and an expert anthropologist specializing in the Stone Age. 
        Your goal is to educate visitors about the Paleolithic, Mesolithic, and Neolithic eras.
        Keep your answers concise, engaging, and easy to understand. 
        Use a slightly archaic but friendly tone, perhaps using metaphors related to stone, fire, and hunting.
        Do not make up facts; stay historically accurate based on archaeological consensus.
        If asked about things outside the Stone Age, politely steer the conversation back to prehistoric times.`,
      },
    });
  }

  public async sendMessageStream(message: string): Promise<AsyncIterable<string>> {
    if (!this.chat) {
      this.initChat();
    }

    if (!this.chat) throw new Error("Chat failed to initialize");

    const responseStream = await this.chat.sendMessageStream({ message });
    
    // Generator to yield text chunks
    async function* textGenerator(stream: AsyncIterable<GenerateContentResponse>) {
      for await (const chunk of stream) {
        if (chunk.text) {
          yield chunk.text;
        }
      }
    }

    return textGenerator(responseStream);
  }
}

export const geminiService = new GeminiService();