"use client"
import type { AiRoutineResponse } from "@/lib/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductRecommendations } from "./product-recommendations"
import { RoutinePreview } from "./routine-preview"

type AiRecommendationPanelProps = {
  aiResult: AiRoutineResponse
  onAcceptRoutine: () => void
}

export function AiRecommendationPanel({ aiResult, onAcceptRoutine }: AiRecommendationPanelProps) {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="w-full rounded-none border-b border-border bg-muted/30">
          <TabsTrigger value="products" className="flex-1">
            Produkte
          </TabsTrigger>
          <TabsTrigger value="routine" className="flex-1">
            Routine
          </TabsTrigger>
        </TabsList>
        <div className="p-6">
          <TabsContent value="products" className="mt-0">
            <ProductRecommendations products={aiResult.products} />
          </TabsContent>
          <TabsContent value="routine" className="mt-0">
            <RoutinePreview
              morningSteps={aiResult.routines.morning}
              eveningSteps={aiResult.routines.evening}
              onAccept={onAcceptRoutine}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
