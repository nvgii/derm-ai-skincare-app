"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { BottomNav } from "@/components/bottom-nav"
import { ImageUploader } from "@/components/image-uploader"
import { AnalysisSummary } from "@/components/analysis-summary"
import { AiRecommendationPanel } from "@/components/ai-recommendation-panel"
import { Button } from "@/components/ui/button"
import { fakeSkinAnalysis } from "@/lib/fake-analysis"
import { useDermStore } from "@/lib/store"
import type { AiRoutineResponse, Routine } from "@/lib/types"
import { Loader2, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AnalyzePage() {
  const router = useRouter()
  const { addToHistory, setCurrentAnalysis, setAiResult, addRoutine, currentAnalysis, aiResult } = useDermStore()

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isLoadingAi, setIsLoadingAi] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = (file: File, dataUrl: string) => {
    setSelectedFile(file)
    setSelectedImage(dataUrl)
    setError(null)
  }

  const handleClear = () => {
    setSelectedFile(null)
    setSelectedImage(null)
    setCurrentAnalysis(null)
    setAiResult(null)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!selectedFile || !selectedImage) {
      setError("Bitte wähle zuerst ein Bild aus.")
      return
    }

    try {
      setIsAnalyzing(true)
      setError(null)

      const analysis = await fakeSkinAnalysis(selectedFile)
      setCurrentAnalysis(analysis)

      addToHistory({
        id: analysis.id,
        createdAt: analysis.createdAt,
        analysis,
        imageDataUrl: selectedImage,
      })

      setIsLoadingAi(true)
      const response = await fetch("/api/ai-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysis,
          userPreferences: {
            fragranceFree: false,
            minimalRoutine: false,
          },
        }),
      })

      if (!response.ok) {
        throw new Error("Fehler beim Abrufen der KI-Empfehlungen")
      }

      const aiResponse: AiRoutineResponse = await response.json()
      setAiResult(aiResponse)
    } catch (err) {
      console.error("Analysis error:", err)
      setError(err instanceof Error ? err.message : "Ein Fehler ist aufgetreten. Bitte versuche es erneut.")
    } finally {
      setIsAnalyzing(false)
      setIsLoadingAi(false)
    }
  }

  const handleAcceptRoutine = () => {
    if (!aiResult || !currentAnalysis) return

    const morningRoutine: Routine = {
      id: crypto.randomUUID(),
      routineType: "morning",
      createdAt: new Date().toISOString(),
      steps: aiResult.routines.morning,
      fromAnalysisId: currentAnalysis.id,
    }

    const eveningRoutine: Routine = {
      id: crypto.randomUUID(),
      routineType: "evening",
      createdAt: new Date().toISOString(),
      steps: aiResult.routines.evening,
      fromAnalysisId: currentAnalysis.id,
    }

    addRoutine(morningRoutine)
    addRoutine(eveningRoutine)
    router.push("/routine")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Hautanalyse</h1>
            <p className="text-muted-foreground">Lade ein Foto deines Gesichts hoch für eine personalisierte Analyse</p>
          </div>

          <ImageUploader onImageSelect={handleImageSelect} selectedImage={selectedImage} onClear={handleClear} />

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!currentAnalysis && (
            <Button onClick={handleAnalyze} disabled={!selectedFile || isAnalyzing} className="w-full" size="lg">
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analysiere...
                </>
              ) : (
                "Analyse starten"
              )}
            </Button>
          )}

          {isAnalyzing && (
            <div className="bg-card rounded-2xl p-8 text-center border border-border">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="font-medium">Deine Haut wird analysiert...</p>
              <p className="text-sm text-muted-foreground mt-2">Dies dauert nur wenige Sekunden</p>
            </div>
          )}

          {currentAnalysis && !isLoadingAi && !aiResult && (
            <div className="bg-card rounded-2xl p-8 text-center border border-border">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="font-medium">AI denkt nach...</p>
              <p className="text-sm text-muted-foreground mt-2">Personalisierte Empfehlungen werden erstellt</p>
            </div>
          )}

          {currentAnalysis && !isLoadingAi && (
            <>
              <div>
                <h2 className="text-2xl font-bold mb-4">Deine Hautanalyse ist fertig.</h2>
                <AnalysisSummary analysis={currentAnalysis} />
              </div>

              {aiResult && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">KI-Empfehlungen</h2>
                  <AiRecommendationPanel aiResult={aiResult} onAcceptRoutine={handleAcceptRoutine} />
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
