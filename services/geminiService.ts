import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;

const getChatSession = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set. Please configure it in your Vercel project settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      maxOutputTokens: 200, 
    },
  });

  return chatSession;
};

export const sendMessageStream = async (message: string): Promise<AsyncIterable<string>> => {
  try {
    const chat = getChatSession();
    const resultStream = await chat.sendMessageStream({ message });
    
    return {
      async *[Symbol.asyncIterator]() {
        for await (const chunk of resultStream) {
          const c = chunk as GenerateContentResponse;
          if (c.text) {
            yield c.text;
          }
        }
      }
    };
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw error;
  }
};