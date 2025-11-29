"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { SkinAnalysis, AiRoutineResponse, AnalysisHistoryItem, Routine } from "./types"

type DermStore = {
  history: AnalysisHistoryItem[]
  currentAnalysis: SkinAnalysis | null
  aiResult: AiRoutineResponse | null
  routines: Routine[]
  addToHistory: (item: AnalysisHistoryItem) => void
  setCurrentAnalysis: (analysis: SkinAnalysis | null) => void
  setAiResult: (result: AiRoutineResponse | null) => void
  addRoutine: (routine: Routine) => void
  updateRoutine: (routine: Routine) => void
  deleteRoutineStep: (routineId: string, stepId: string) => void
}

const DermContext = createContext<DermStore | undefined>(undefined)

export function DermStoreProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([])
  const [currentAnalysis, setCurrentAnalysisState] = useState<SkinAnalysis | null>(null)
  const [aiResult, setAiResultState] = useState<AiRoutineResponse | null>(null)
  const [routines, setRoutines] = useState<Routine[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("derm-history")
      const savedRoutines = localStorage.getItem("derm-routines")
      if (savedHistory) setHistory(JSON.parse(savedHistory))
      if (savedRoutines) setRoutines(JSON.parse(savedRoutines))
    } catch (error) {
      console.error("Error loading from localStorage:", error)
    }
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated) return
    try {
      localStorage.setItem("derm-history", JSON.stringify(history))
    } catch (error) {
      console.error("Error saving history to localStorage:", error)
    }
  }, [history, isHydrated])

  useEffect(() => {
    if (!isHydrated) return
    try {
      localStorage.setItem("derm-routines", JSON.stringify(routines))
    } catch (error) {
      console.error("Error saving routines to localStorage:", error)
    }
  }, [routines, isHydrated])

  const addToHistory = (item: AnalysisHistoryItem) => {
    setHistory((prev) => [item, ...prev])
  }

  const setCurrentAnalysis = (analysis: SkinAnalysis | null) => {
    setCurrentAnalysisState(analysis)
  }

  const setAiResult = (result: AiRoutineResponse | null) => {
    setAiResultState(result)
  }

  const addRoutine = (routine: Routine) => {
    setRoutines((prev) => [routine, ...prev])
  }

  const updateRoutine = (routine: Routine) => {
    setRoutines((prev) => prev.map((r) => (r.id === routine.id ? routine : r)))
  }

  const deleteRoutineStep = (routineId: string, stepId: string) => {
    setRoutines((prev) =>
      prev.map((r) => (r.id === routineId ? { ...r, steps: r.steps.filter((s) => s.id !== stepId) } : r)),
    )
  }

  return (
    <DermContext.Provider
      value={{
        history,
        currentAnalysis,
        aiResult,
        routines,
        addToHistory,
        setCurrentAnalysis,
        setAiResult,
        addRoutine,
        updateRoutine,
        deleteRoutineStep,
      }}
    >
      {children}
    </DermContext.Provider>
  )
}

export function useDermStore() {
  const context = useContext(DermContext)
  if (context === undefined) {
    throw new Error("useDermStore must be used within a DermStoreProvider")
  }
  return context
}
