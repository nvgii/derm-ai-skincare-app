"use client"

import type { AnalysisHistoryItem } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { de } from "date-fns/locale"

type HistoryCardProps = {
  item: AnalysisHistoryItem
  onClick: () => void
}

export function HistoryCard({ item, onClick }: HistoryCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800"
    if (score >= 60) return "bg-yellow-100 text-yellow-800"
    return "bg-orange-100 text-orange-800"
  }

  return (
    <div
      onClick={onClick}
      className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all cursor-pointer group"
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={item.imageDataUrl || "/placeholder.svg"}
          alt="Hautanalyse"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          {format(new Date(item.createdAt), "dd. MMMM yyyy", { locale: de })}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="capitalize">
            {item.analysis.skinType}
          </Badge>
          {item.analysis.concerns.slice(0, 2).map((concern) => (
            <Badge key={concern} variant="outline" className="text-xs">
              {concern}
            </Badge>
          ))}
        </div>
        <Badge className={getScoreColor(item.analysis.score)}>Score: {item.analysis.score}/100</Badge>
      </div>
    </div>
  )
}
