"use client"

import { useState } from "react"
import type { RoutineStep } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Trash2, Edit3, Check } from "lucide-react"

type RoutineStepCardProps = {
  step: RoutineStep
  index: number
  onDelete: () => void
  onUpdate: (notes: string) => void
}

export function RoutineStepCard({ step, index, onDelete, onUpdate }: RoutineStepCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [notes, setNotes] = useState(step.notes || "")

  const handleSave = () => {
    onUpdate(notes)
    setIsEditing(false)
  }

  return (
    <div className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h4 className="font-semibold text-sm">{step.title}</h4>
            <p className="text-sm text-muted-foreground">{step.productName}</p>
          </div>
          {isEditing ? (
            <div className="space-y-2">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notizen hinzufügen..."
                className="min-h-[60px]"
              />
              <Button onClick={handleSave} size="sm" className="w-full">
                <Check className="w-4 h-4 mr-2" />
                Speichern
              </Button>
            </div>
          ) : (
            <>{step.notes && <p className="text-xs text-muted-foreground italic">{step.notes}</p>}</>
          )}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setIsEditing(!isEditing)} variant="ghost" size="icon" className="flex-shrink-0">
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button
            onClick={onDelete}
            variant="ghost"
            size="icon"
            className="flex-shrink-0 text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
