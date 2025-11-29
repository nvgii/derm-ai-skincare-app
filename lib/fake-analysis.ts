import type { SkinAnalysis } from "./types"

export async function fakeSkinAnalysis(file: File): Promise<SkinAnalysis> {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const skinTypes: SkinAnalysis["skinType"][] = ["trocken", "ölig", "normal", "kombiniert", "sensibel"]

  const allConcerns = [
    "Akne",
    "Rötungen",
    "Trockenheit",
    "Vergrößerte Poren",
    "Feine Linien",
    "Pigmentflecken",
    "Unreine Haut",
  ]

  const allFocusAreas = ["Stirn", "Wangen", "Kinn", "Nase", "T-Zone", "Augenpartie"]

  const randomConcerns = allConcerns.sort(() => Math.random() - 0.5).slice(0, Math.floor(Math.random() * 3) + 1)

  const randomFocusAreas = allFocusAreas.sort(() => Math.random() - 0.5).slice(0, Math.floor(Math.random() * 2) + 1)

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    skinType: skinTypes[Math.floor(Math.random() * skinTypes.length)],
    concerns: randomConcerns,
    focusAreas: randomFocusAreas,
    score: Math.floor(Math.random() * 30) + 60,
  }
}
