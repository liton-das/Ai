let powerOfAi = "AIzaSyBkQpzl8UIquUP2UlrcHCS-ePn6EF1oakE"
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: powerOfAi });

async function runGimini(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      thinkingConfig: {
        thinkingBudget: 0, // Disables thinking
      },
    }
  });
  // console.log(response.text);
  return response.text;
}

export default runGimini;