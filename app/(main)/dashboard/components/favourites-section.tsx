'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { StarIcon, TrendingUpIcon, TrendingDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { addFavourite, removeFavourite } from '@/server/actions/favourites.actions'
import type { Favourite, StockQuote } from '@/lib/types'

interface FavouriteWithQuote extends Favourite {
  quote: StockQuote | null
}

interface FavouritesSectionProps {
  favourites: FavouriteWithQuote[]
}

export function FavouritesSection({ favourites: initial }: FavouritesSectionProps) {
  const [favourites, setFavourites] = useState(initial)
  const [, startTransition] = useTransition()

  function handleRemove(ticker: string) {
    setFavourites((prev) => prev.filter((f) => f.ticker !== ticker))
    startTransition(async () => {
      await removeFavourite(ticker)
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-800">علاقه‌مندی‌ها</h2>
        <Button variant="ghost" size="sm" asChild className="cursor-pointer text-muted-foreground">
          <Link href="/favourites">مدیریت ←</Link>
        </Button>
      </div>

      {favourites.length === 0 ? (
        <Card className="border-black/5 shadow-sm">
          <CardContent className="flex flex-col items-center gap-3 py-10">
            <StarIcon className="size-10 text-zinc-200" />
            <p className="text-sm text-muted-foreground">هنوز علاقه‌مندی‌ای ندارید.</p>
            <Button variant="outline" size="sm" asChild className="cursor-pointer">
              <Link href="/favourites">مرور سهام</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {favourites.map((fav) => {
            const isPositive = (fav.quote?.changePercent ?? 0) >= 0
            return (
              <Card key={fav.ticker} className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between gap-2">
                    <Link href={`/stock/${fav.ticker}`} className="flex-1 min-w-0 cursor-pointer">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-bold text-sm text-zinc-800">{fav.ticker}</span>
                        <span className="text-xs text-muted-foreground truncate">{fav.companyName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-semibold">
                          {fav.quote ? `$${fav.quote.price.toFixed(2)}` : '—'}
                        </span>
                        {fav.quote && (
                          <span className={`flex items-center gap-0.5 text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                            {isPositive ? <TrendingUpIcon className="size-3" /> : <TrendingDownIcon className="size-3" />}
                            {isPositive ? '+' : ''}{fav.quote.changePercent.toFixed(2)}%
                          </span>
                        )}
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemove(fav.ticker)}
                      className="cursor-pointer text-amber-400 hover:text-amber-500 hover:bg-transparent shrink-0"
                      aria-label={`حذف ${fav.ticker} از علاقه‌مندی‌ها`}
                    >
                      <StarIcon className="size-5 fill-current" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}