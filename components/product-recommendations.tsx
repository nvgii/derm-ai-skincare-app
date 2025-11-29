import type { Product } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Sunrise, Sunset } from "lucide-react"

type ProductRecommendationsProps = {
  products: Product[]
}

export function ProductRecommendations({ products }: ProductRecommendationsProps) {
  const morningProducts = products.filter((p) => p.routineSlot === "morning" || p.routineSlot === "both")
  const eveningProducts = products.filter((p) => p.routineSlot === "evening" || p.routineSlot === "both")

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="bg-muted/30 rounded-xl p-4 space-y-3 hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="font-semibold text-sm mb-1">{product.name}</h4>
          <Badge variant="outline" className="text-xs mb-2">
            {product.category}
          </Badge>
        </div>
        {product.priceHint && <span className="text-xs text-muted-foreground">{product.priceHint}</span>}
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{product.reason}</p>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sunrise className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Morgenroutine</h3>
        </div>
        <div className="grid gap-3">
          {morningProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sunset className="w-5 h-5 text-accent" />
          <h3 className="font-semibold">Abendroutine</h3>
        </div>
        <div className="grid gap-3">
          {eveningProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
