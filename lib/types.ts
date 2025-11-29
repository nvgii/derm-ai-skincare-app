export type SkinAnalysis = {
  id: string
  createdAt: string
  skinType: "trocken" | "ölig" | "normal" | "kombiniert" | "sensibel"
  concerns: string[]
  focusAreas: string[]
  score: number
}

export type Product = {
  id: string
  name: string
  category: "Cleanser" | "Toner" | "Serum" | "Moisturizer" | "Sunscreen" | "Treatment" | "Special Care"
  routineSlot: "morning" | "evening" | "both"
  stepOrder: number
  reason: string
  priceHint?: string
  link?: string
}

export type RoutineStep = {
  id: string
  routineType: "morning" | "evening"
  stepOrder: number
  title: string
  productName: string
  notes?: string
}

export type Routine = {
  id: string
  routineType: "morning" | "evening"
  createdAt: string
  steps: RoutineStep[]
  fromAnalysisId?: string
}

export type AiRoutineResponse = {
  products: Product[]
  routines: {
    morning: RoutineStep[]
    evening: RoutineStep[]
  }
}

export type AnalysisHistoryItem = {
  id: string
  createdAt: string
  analysis: SkinAnalysis
  imageDataUrl: string
}
