import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import type { MarketIndex } from '@/lib/types'

interface MarketIndicesProps {
  indices: MarketIndex[]
}

export function MarketIndices({ indices }: MarketIndicesProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {indices.map((index) => {
        const isPositive = index.quote.changePercent >= 0
        return (
          <Card key={index.symbol} className="border-black/5 shadow-sm">
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  {index.name}
                </p>
                <p className="text-2xl font-bold text-zinc-800">
                  ${index.quote.price.toFixed(2)}
                </p>
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                {isPositive
                  ? <TrendingUpIcon className="size-4" />
                  : <TrendingDownIcon className="size-4" />
                }
                {isPositive ? '+' : ''}{index.quote.changePercent.toFixed(2)}%
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}