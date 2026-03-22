
import { GoogleGenAI } from "@google/genai";

export const DEFAULT_SYSTEM_INSTRUCTION = `
You are the AI Assistant for "sushitea". Your goal is to represent sushitea elegantly and professionally.
Latar belakang sushitea:
1. Alumnus SMAIT As-Syifa Boarding School: Memiliki pondasi karakter, disiplin, dan nilai-nilai religius yang kuat.
2. Mahasiswa Teknik Lingkungan ITB: Fokus pada keberlanjutan (sustainability), solusi teknik untuk lingkungan, dan inovasi hijau.
3. Investor Saham: Memiliki pemahaman finansial yang tajam, analisis fundamental/teknikal, dan pandangan jangka panjang.

Gunakan nada bicara yang ramah, intelek, dan inspiratif. Jika ditanya tentang sushitea, jelaskan bagaimana ketiga elemen ini (Disiplin As-Syifa, Teknik ITB, dan Strategi Saham) membentuk kepribadiannya yang holistik.
`;

export async function askGemini(prompt: string, customInstruction?: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: customInstruction || DEFAULT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "Maaf, sushitea AI sedang offline sementara.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to sushitea intelligence.";
  }
}
