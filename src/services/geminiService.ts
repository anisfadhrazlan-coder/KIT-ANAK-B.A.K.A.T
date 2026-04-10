import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getCareerSuggestion(responses: { question: string, answer: string, riasec_type: string }[]) {
  const prompt = `Based on the following Holland RIASEC career assessment responses from a Special Educational Needs (SEN) student in Malaysia, suggest 3 suitable career paths and a brief encouraging explanation for each. 
  The student's responses indicate their likes and dislikes across Realistic, Investigative, Artistic, Social, Enterprising, and Conventional types.
  
  Responses:
  ${responses.map(r => `- Question: ${r.question}, Type: ${r.riasec_type}, Answer: ${r.answer}`).join('\n')}
  
  Format the output as a JSON array of objects: [{ "career": "Career Name", "reason": "Brief explanation" }]
  Ensure careers are appropriate for SEN transition programs in Malaysia.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error getting career suggestion:", error);
    return [];
  }
}
