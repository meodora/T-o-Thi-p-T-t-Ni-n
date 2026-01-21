
import { GoogleGenAI, Type } from "@google/genai";
import { InvitationData, AICardContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateCardContent = async (data: InvitationData): Promise<AICardContent> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Bạn là một chuyên gia viết lời mời sự kiện cao cấp. Hãy viết nội dung thiệp mời tất niên 2025 (năm Ất Tỵ).
      Thông tin:
      - Chủ đề: ${data.theme}
      - Người tổ chức: ${data.host}
      - Khách mời: ${data.guestName || "Quý khách"}
      - Yêu cầu đặc biệt: ${data.description}
      
      Yêu cầu:
      - Tiêu đề (headline): Ngắn gọn, bay bổng (ví dụ: Hội Ngộ Đêm Xuân, Xuân Gắn Kết...).
      - Thân bài (body): 2 câu văn giàu cảm xúc, trang trọng, mời gọi chân thành.
      - Slogan: 1 câu hashtag hoặc câu chúc ngắn gọn mang tinh thần năm 2025.
      - Ngôn ngữ: Tiếng Việt văn minh, tinh tế.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING, description: "Tiêu đề thiệp mời" },
          body: { type: Type.STRING, description: "Lời mời chi tiết" },
          slogan: { type: Type.STRING, description: "Câu slogan ngắn gọn cho năm 2025" }
        },
        required: ["headline", "body", "slogan"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to generate text content");
  return JSON.parse(text);
};

export const generateBackground = async (theme: string, description: string): Promise<string> => {
  const prompt = `Luxury minimalist Year-End Party 2025 invitation background. Theme: ${theme}. Key elements: ${description}. Aesthetic: clean composition, negative space for text, high-end texture, festive but elegant. No typography. 4k resolution.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4"
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("No image generated");
  return imageUrl;
};
