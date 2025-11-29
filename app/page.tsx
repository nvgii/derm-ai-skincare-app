import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, History, CalendarDays } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { BottomNav } from "@/components/bottom-nav"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-8">
        {/* Hero Section */}
        <section className="px-4 py-16 md:py-24 max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            KI-gestützte Hautanalyse
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance leading-tight">
            Deine Haut. Deine Analyse. Deine Routine.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            Lade ein Foto hoch und erhalte eine KI-gestützte Hautanalyse in Sekunden. Personalisierte
            Produktempfehlungen und Pflegeroutinen für deine individuellen Bedürfnisse.
          </p>
          <Link href="/analyze">
            <Button size="lg" className="text-base px-8">
              Analyse starten
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </section>

        {/* Features */}
        <section className="px-4 py-16 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Wie derm.ai funktioniert</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">1. Foto hochladen</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Lade ein Foto deines Gesichts hoch und lass unsere KI deine Haut analysieren.
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <CalendarDays className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">2. Analyse erhalten</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Erfahre mehr über deinen Hauttyp, Problembereiche und erhalte einen Haut-Score.
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <History className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">3. Routine erstellen</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Erhalte personalisierte Produkt-Empfehlungen und eine maßgeschneiderte Pflegeroutine.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Bereit für deine erste Analyse?</h2>
          <p className="text-muted-foreground mb-8">Starte jetzt und entdecke, was deine Haut wirklich braucht.</p>
          <Link href="/analyze">
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
              Jetzt starten
            </Button>
          </Link>
        </section>
      </main>
      <BottomNav />
    </div>
  )
}
