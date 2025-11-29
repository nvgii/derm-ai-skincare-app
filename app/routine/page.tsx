"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { BottomNav } from "@/components/bottom-nav"
import { RoutineStepCard } from "@/components/routine-step-card"
import { useDermStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Plus, Sparkles } from "lucide-react"
import type { RoutineStep } from "@/lib/types"

export default function RoutinePage() {
  const { routines, updateRoutine, deleteRoutineStep } = useDermStore()
  const [showAddForm, setShowAddForm] = useState<"morning" | "evening" | null>(null)
  const [newStepTitle, setNewStepTitle] = useState("")
  const [newStepProduct, setNewStepProduct] = useState("")

  const morningRoutine = routines.find((r) => r.routineType === "morning")
  const eveningRoutine = routines.find((r) => r.routineType === "evening")

  const hasAiRoutine = morningRoutine?.fromAnalysisId || eveningRoutine?.fromAnalysisId

  const handleAddStep = (routineType: "morning" | "evening") => {
    if (!newStepTitle || !newStepProduct) return

    const routine = routineType === "morning" ? morningRoutine : eveningRoutine
    if (!routine) return

    const newStep: RoutineStep = {
      id: crypto.randomUUID(),
      routineType,
      stepOrder: routine.steps.length + 1,
      title: newStepTitle,
      productName: newStepProduct,
    }

    updateRoutine({
      ...routine,
      steps: [...routine.steps, newStep],
    })

    setNewStepTitle("")
    setNewStepProduct("")
    setShowAddForm(null)
  }

  const handleUpdateStepNotes = (routineId: string, stepId: string, notes: string) => {
    const routine = routines.find((r) => r.id === routineId)
    if (!routine) return

    updateRoutine({
      ...routine,
      steps: routine.steps.map((s) => (s.id === stepId ? { ...s, notes } : s)),
    })
  }

  const handleDeleteStep = (routineId: string, stepId: string) => {
    deleteRoutineStep(routineId, stepId)
  }

  const RoutineContent = ({
    routine,
    routineType,
  }: {
    routine?: typeof morningRoutine
    routineType: "morning" | "evening"
  }) => {
    if (!routine || routine.steps.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Noch keine Schritte hinzugefügt</p>
          <Button onClick={() => setShowAddForm(routineType)} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Ersten Schritt hinzufügen
          </Button>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {routine.steps.map((step, idx) => (
          <RoutineStepCard
            key={step.id}
            step={step}
            index={idx}
            onDelete={() => handleDeleteStep(routine.id, step.id)}
            onUpdate={(notes) => handleUpdateStepNotes(routine.id, step.id, notes)}
          />
        ))}

        {showAddForm === routineType ? (
          <div className="bg-muted/30 rounded-xl p-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Schritt-Titel</Label>
              <Input
                id="title"
                value={newStepTitle}
                onChange={(e) => setNewStepTitle(e.target.value)}
                placeholder="z.B. Reinigung, Serum, Feuchtigkeitspflege"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product">Produktname</Label>
              <Input
                id="product"
                value={newStepProduct}
                onChange={(e) => setNewStepProduct(e.target.value)}
                placeholder="z.B. CeraVe Hydrating Cleanser"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={() => handleAddStep(routineType)} className="flex-1">
                Hinzufügen
              </Button>
              <Button onClick={() => setShowAddForm(null)} variant="outline">
                Abbrechen
              </Button>
            </div>
          </div>
        ) : (
          <Button onClick={() => setShowAddForm(routineType)} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Schritt hinzufügen
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Deine Pflegeroutine</h1>
            <p className="text-muted-foreground">Passe deine Morgen- und Abendroutine individuell an.</p>
            {hasAiRoutine && (
              <Badge variant="secondary" className="mt-3">
                <Sparkles className="w-3 h-3 mr-1" />
                Basierend auf deiner letzten Analyse
              </Badge>
            )}
          </div>

          <Tabs defaultValue="morning" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="morning">Morgenroutine</TabsTrigger>
              <TabsTrigger value="evening">Abendroutine</TabsTrigger>
            </TabsList>
            <TabsContent value="morning" className="mt-6">
              <RoutineContent routine={morningRoutine} routineType="morning" />
            </TabsContent>
            <TabsContent value="evening" className="mt-6">
              <RoutineContent routine={eveningRoutine} routineType="evening" />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
