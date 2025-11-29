import { generateText } from "ai"
import type { SkinAnalysis, AiRoutineResponse } from "@/lib/types"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { analysis, userPreferences } = body as {
      analysis: SkinAnalysis
      userPreferences: { fragranceFree: boolean; minimalRoutine: boolean }
    }

    const systemPrompt = `You are a professional skincare expert and cosmetic chemist.
The user will send you a JSON object with analysis (skinType, concerns, focusAreas, score) and userPreferences.

Your task:
1. Suggest skincare products that match the skin type and concerns.
2. Build a structured morning and evening skincare routine using those products.
3. Focus on gentle, barrier-friendly care.
4. Answer ONLY with valid JSON in this exact TypeScript type:

type Product = {
  id: string;
  name: string;
  category: "Cleanser" | "Toner" | "Serum" | "Moisturizer" | "Sunscreen" | "Treatment" | "Special Care";
  routineSlot: "morning" | "evening" | "both";
  stepOrder: number;
  reason: string;
  priceHint?: string;
  link?: string;
};

type RoutineStep = {
  id: string;
  routineType: "morning" | "evening";
  stepOrder: number;
  title: string;
  productName: string;
  notes?: string;
};

type AiRoutineResponse = {
  products: Product[];
  routines: {
    morning: RoutineStep[];
    evening: RoutineStep[];
  };
};

Do not include any explanation text, only JSON. Use German for all text fields (names, reasons, notes).`

    const userPrompt = `Analysis: ${JSON.stringify(analysis)}
Preferences: ${JSON.stringify(userPreferences)}`

    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      maxOutputTokens: 2000,
      temperature: 0.7,
    })

    const aiResponse: AiRoutineResponse = JSON.parse(text)

    return Response.json(aiResponse)
  } catch (error) {
    console.error("AI recommendations error:", error)
    return Response.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
