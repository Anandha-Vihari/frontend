import { GoogleGenerativeAI } from "@google/generative-ai";

// Use environment variable for API key (set VITE_GEMINI_API_KEY in .env)
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let modelInstance = null;

function getModel() {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured. Set VITE_GEMINI_API_KEY in your .env file.");
  }
  if (!modelInstance) {
    const genAI = new GoogleGenerativeAI(API_KEY);
    modelInstance = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }
  return modelInstance;
}

/**
 * Generate a response from Gemini using prior chat history.
 * @param {string} prompt - The user message to send.
 * @param {Array<{role: 'user'|'model'|'assistant', text: string}>} history - Prior messages.
 * @returns {Promise<string>} - Generated plain text response.
 */
export async function generateWithHistory(prompt, history = []) {
  try {
    const model = getModel();

    const mappedHistory = (history || []).map((m) => ({
      role: m.role === "assistant" ? "model" : m.role, // normalize
      parts: [{ text: m.text || m.content || "" }],
    }));

    const chat = await model.startChat({ history: mappedHistory });
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (err) {
    const raw = String(err?.message || err || "");
    let friendly = "Gemini request failed. Please try again.";
    if (/API key not valid|API_KEY_INVALID/i.test(raw)) {
      friendly = "Your Gemini API key is invalid. Update VITE_GEMINI_API_KEY in .env (or the fallback in src/utils/gemini.js) and restart the dev server.";
    } else if (/quota|rate|exceeded/i.test(raw)) {
      friendly = "Gemini quota/rate limit exceeded. Please wait or use another API key.";
    } else if (/network|fetch|timeout/i.test(raw)) {
      friendly = "Network error contacting Gemini. Check your connection and try again.";
    }
    throw new Error(friendly);
  }
}
