import { GoogleGenAI } from "@google/genai";

export async function fetchMotivationalQuote(): Promise<string> {
  // The environment variable `process.env.API_KEY` is expected to be set
  // in the execution environment as per the requirements.
  if (!process.env.API_KEY) {
    // FIX: Return an error string that can be displayed in the UI,
    // instead of throwing an unhandled error. The QuoteCard component is
    // designed to display this type of message.
    return "Gemini API key is not configured.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Generate a short, powerful, and inspiring motivational quote. Keep it under 15 words.",
        config: {
            temperature: 0.9,
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error fetching motivational quote:", error);
    // This fallback is for when the API call itself fails, not for a missing key.
    return "Could not fetch quote. Your only competition is yourself.";
  }
}
