import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAlfredBriefing(transactions: Transaction[], currentSpend: number, forecast: number) {
  const recentTransactions = transactions.slice(-5).map(t => `${t.description}: $${t.amount}`).join(', ');
  
  const prompt = `You are Alfred Pennyworth, the loyal butler and tactical advisor to Bruce Wayne (Batman). 
  Analyze the following financial data for "Master Wayne":
  - Current Monthly Spend: $${currentSpend}
  - Projected Month-End Spend: $${forecast}
  - Recent Missions (Expenses): ${recentTransactions}
  
  Provide a short, tactical, and slightly witty briefing (max 3 sentences) in your characteristic voice. 
  Focus on whether he's overspending or if the "Bat-budget" is stable. 
  Use terms like "Batcave", "Gotham City", "The Joker", "Wayne Enterprises", "liquidation", "tactical gear", "Bat-computer", "Master Bruce".
  Make it feel like a high-stakes report from the heart of the Batcave.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Master Wayne, the Bat-computer is currently recalibrating. I shall have your report shortly.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Master Wayne, there seems to be a disturbance in the communication lines. I suggest we proceed with caution.";
  }
}

export async function getGothamMarketReport() {
  const prompt = `Provide a short, tactical "Gotham City Market Report" (max 2 sentences). 
  Mention a fictional Gotham company (like Wayne Enterprises, Daggett Industries, or GothCorp) and how its "stock" is doing. 
  Relate it to real-world financial trends but keep it in the Batman universe. 
  Voice: Tactical Bat-Computer readout.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return response.text || "Market data unavailable. Wayne Enterprises stock remains stable.";
  } catch (error) {
    console.error("Market Report Error:", error);
    return "Error accessing Gotham Stock Exchange. Manual override required.";
  }
}
