
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getFinancialInsight = async (amount: number, from: string, to: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `بصفتك خبيرًا ماليًا، قدم نصيحة قصيرة ومفيدة للمستخدم الذي يقوم الآن بتحويل ${amount} ${from} إلى ${to}. اجعل النصيحة مشجعة وباللغة العربية الفصحى. لا تتجاوز 50 كلمة.`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini insight:", error);
    return "تذكر دائمًا مراقبة تقلبات السوق قبل اتخاذ قرارات استثمارية كبيرة.";
  }
};
