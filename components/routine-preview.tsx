"use client"

import type { RoutineStep } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

type RoutinePreviewProps = {
  morningSteps: RoutineStep[]
  eveningSteps: RoutineStep[]
  onAccept: () => void
}

export function RoutinePreview({ morningSteps, eveningSteps, onAccept }: RoutinePreviewProps) {
  const StepList = ({ steps, title }: { steps: RoutineStep[]; title: string }) => (
    <div className="space-y-3">
      <h4 className="font-semibold text-sm text-muted-foreground">{title}</h4>
      <div className="space-y-2">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex gap-3 items-start">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
              {idx + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{step.title}</p>
              <p className="text-xs text-muted-foreground">{step.productName}</p>
              {step.notes && <p className="text-xs text-muted-foreground mt-1 italic">{step.notes}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <StepList steps={morningSteps} title="Morgenroutine" />
      <div className="border-t border-border" />
      <StepList steps={eveningSteps} title="Abendroutine" />
      <Button onClick={onAccept} className="w-full" size="lg">
        Routine übernehmen
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  )
}
