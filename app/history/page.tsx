"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { BottomNav } from "@/components/bottom-nav"
import { HistoryCard } from "@/components/history-card"
import { useDermStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import type { AnalysisHistoryItem } from "@/lib/types"
import Link from "next/link"
import { ScanFace, X } from "lucide-react"
import { AnalysisSummary } from "@/components/analysis-summary"
import { format } from "date-fns"
import { de } from "date-fns/locale"

export default function HistoryPage() {
  const { history } = useDermStore()
  const [selectedItem, setSelectedItem] = useState<AnalysisHistoryItem | null>(null)

  if (history.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pb-20 md:pb-8 flex items-center justify-center">
          <div className="text-center px-4 max-w-md">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <ScanFace className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Noch keine Analysen</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Noch keine Analysen gespeichert. Starte mit deiner ersten Hautanalyse.
            </p>
            <Link href="/analyze">
              <Button size="lg">Analyse starten</Button>
            </Link>
          </div>
        </main>
        <BottomNav />
      </div>
    )
  }

  if (selectedItem) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pb-20 md:pb-8">
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Analyse Details</h1>
              <Button onClick={() => setSelectedItem(null)} variant="ghost" size="icon">
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden border border-border">
              <img
                src={selectedItem.imageDataUrl || "/placeholder.svg"}
                alt="Analyse"
                className="w-full max-h-96 object-cover"
              />
            </div>

            <div className="text-sm text-muted-foreground">
              {format(new Date(selectedItem.createdAt), "dd. MMMM yyyy, HH:mm", { locale: de })} Uhr
            </div>

            <AnalysisSummary analysis={selectedItem.analysis} />
          </div>
        </main>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Deine Hautreise</h1>
            <p className="text-muted-foreground">Sieh dir an, wie sich deine Haut über die Zeit verändert.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item) => (
              <HistoryCard key={item.id} item={item} onClick={() => setSelectedItem(item)} />
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
