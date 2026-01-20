
import { GoogleGenAI, Type } from "@google/genai";
import { Contact } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const findContactWithGemini = async (query: string, contacts: Contact[]) => {
  if (!process.env.API_KEY) return null;

  const contactList = contacts.map(c => ({
    name: c.name || "N/A",
    position: c.position,
    department: c.department,
    subTeam: c.subTeam || "N/A"
  }));

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a corporate assistant. Help the user find the right person in this contact list.
      User Query: "${query}"
      Contact List: ${JSON.stringify(contactList)}
      
      Respond with the specific name or position of the best match(es) from the list. If there are multiple, list them. Be concise.`,
      config: {
        temperature: 0.1,
        maxOutputTokens: 200,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return null;
  }
};
