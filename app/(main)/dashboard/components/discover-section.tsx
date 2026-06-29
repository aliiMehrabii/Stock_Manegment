'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { StarIcon, TrendingUpIcon, TrendingDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { addFavourite } from '@/server/actions/favourites.actions'
import type { StockQuote } from '@/lib/types'

interface DiscoverStock {
  symbol: string
  companyName: string
  quote: StockQuote
}

interface DiscoverSectionProps {
  stocks: DiscoverStock[]
  favouriteTickers: string[]
}

export function DiscoverSection({ stocks, favouriteTickers: initial }: DiscoverSectionProps) {
  const [added, setAdded] = useState<Set<string>>(new Set(initial))
  const [, startTransition] = useTransition()

  function handleAdd(symbol: string, companyName: string) {
    setAdded((prev) => new Set(prev).add(symbol))
    startTransition(async () => {
      await addFavourite(symbol, companyName)
    })
  }

  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-zinc-800">کشف</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stocks.map((stock) => {
          const isPositive = stock.quote.changePercent >= 0
          const isFav = added.has(stock.symbol)
          return (
            <Card key={stock.symbol} className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="py-4">
                <div className="flex items-center justify-between gap-2">
                  <Link href={`/stock/${stock.symbol}`} className="flex-1 min-w-0 cursor-pointer">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-bold text-sm text-zinc-800">{stock.symbol}</span>
                      <span className="text-xs text-muted-foreground truncate">{stock.companyName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold">${stock.quote.price.toFixed(2)}</span>
                      <span className={`flex items-center gap-0.5 text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                        {isPositive ? <TrendingUpIcon className="size-3" /> : <TrendingDownIcon className="size-3" />}
                        {isPositive ? '+' : ''}{stock.quote.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => !isFav && handleAdd(stock.symbol, stock.companyName)}
                    disabled={isFav}
                    className={`cursor-pointer shrink-0 hover:bg-transparent transition-colors ${isFav ? 'text-amber-400' : 'text-zinc-300 hover:text-amber-400'}`}
                    aria-label={isFav ? `${stock.symbol} در علاقه‌مندی‌هاست` : `افزودن ${stock.symbol} به علاقه‌مندی‌ها`}
                  >
                    <StarIcon className={`size-5 ${isFav ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}