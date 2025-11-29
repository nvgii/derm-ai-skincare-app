import type { SkinAnalysis } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

type AnalysisSummaryProps = {
  analysis: SkinAnalysis
}

export function AnalysisSummary({ analysis }: AnalysisSummaryProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-orange-600"
  }

  return (
    <div className="bg-card rounded-2xl p-6 space-y-6 border border-border shadow-sm">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Hauttyp</h3>
        <Badge variant="secondary" className="text-base capitalize">
          {analysis.skinType}
        </Badge>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Erkannte Hautprobleme</h3>
        <div className="flex flex-wrap gap-2">
          {analysis.concerns.map((concern) => (
            <Badge key={concern} variant="outline">
              {concern}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Fokusbereiche</h3>
        <div className="flex flex-wrap gap-2">
          {analysis.focusAreas.map((area) => (
            <Badge key={area} className="bg-accent text-accent-foreground">
              {area}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Haut-Score</h3>
          <span className={`text-2xl font-bold ${getScoreColor(analysis.score)}`}>{analysis.score}/100</span>
        </div>
        <Progress value={analysis.score} className="h-3" />
      </div>
    </div>
  )
}
