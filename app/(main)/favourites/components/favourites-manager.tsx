'use client'

import { useState, useEffect, useRef, useCallback, useTransition } from 'react'
import Link from 'next/link'
import { SearchIcon, Loader2Icon, XIcon, StarIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { searchStocks } from '@/server/actions/finnhub.actions'
import { addFavourite, removeFavourite } from '@/server/actions/favourites.actions'
import type { Favourite, SearchResult } from '@/lib/types'

interface FavouritesManagerProps {
  initialFavourites: Favourite[]
}

export function FavouritesManager({ initialFavourites }: FavouritesManagerProps) {
  const [favourites, setFavourites] = useState(initialFavourites)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [addingTickers, setAddingTickers] = useState<Set<string>>(new Set())
  const [removingTickers, setRemovingTickers] = useState<Set<string>>(new Set())
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [, startTransition] = useTransition()

  const favouriteTickers = new Set(favourites.map((f) => f.ticker))

  const runSearch = useCallback(async (q: string) => {
    setIsSearching(true)
    try {
      const res = await searchStocks(q)
      setResults(res)
    } catch {
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => runSearch(query), 400)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, runSearch])

  async function handleAdd(result: SearchResult) {
    if (favouriteTickers.has(result.symbol)) return
    setAddingTickers((prev) => new Set(prev).add(result.symbol))
    setFavourites((prev) => [...prev, {
      id: result.symbol,
      userId: '',
      ticker: result.symbol,
      companyName: result.companyName,
      createdAt: new Date(),
    }])
    startTransition(async () => {
      await addFavourite(result.symbol, result.companyName)
      setAddingTickers((prev) => { const s = new Set(prev); s.delete(result.symbol); return s })
    })
  }

  async function handleRemove(ticker: string) {
    setRemovingTickers((prev) => new Set(prev).add(ticker))
    setFavourites((prev) => prev.filter((f) => f.ticker !== ticker))
    startTransition(async () => {
      await removeFavourite(ticker)
      setRemovingTickers((prev) => { const s = new Set(prev); s.delete(ticker); return s })
    })
  }

  const showResults = results.length > 0
  const showSeparator = showResults && favourites.length > 0

  return (
    <div className="space-y-6">
      <div className="relative max-w-lg">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی سهام، مثال: AAPL، Tesla..."
          className="pl-9 pr-9"
        />
        {isSearching && (
          <Loader2Icon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground animate-spin" />
        )}
      </div>

      {showResults && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">نتایج</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {results.map((r) => {
              const isFav = favouriteTickers.has(r.symbol)
              const isAdding = addingTickers.has(r.symbol)
              return (
                <Card key={r.symbol} className="border-black/5 shadow-sm">
                  <CardContent className="py-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="font-bold text-sm">{r.symbol}</span>
                        <Badge variant="secondary" className="text-xs">{r.exchange}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{r.companyName}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={isFav || isAdding}
                      onClick={() => handleAdd(r)}
                      className={`cursor-pointer shrink-0 hover:bg-transparent transition-colors ${isFav ? 'text-amber-400' : 'text-zinc-300 hover:text-amber-400'}`}
                      aria-label={isFav ? `${r.symbol} در علاقه‌مندی‌هاست` : `افزودن ${r.symbol}`}
                    >
                      {isAdding
                        ? <Loader2Icon className="size-4 animate-spin" />
                        : <StarIcon className={`size-4 ${isFav ? 'fill-current' : ''}`} />
                      }
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {showSeparator && <Separator />}

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          ذخیره شده ({favourites.length})
        </p>
        {favourites.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            هنوز علاقه‌مندی‌ای ندارید. برای افزودن، سهام مورد نظر را جستجو کنید.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favourites.map((fav) => {
              const isRemoving = removingTickers.has(fav.ticker)
              return (
                <Card key={fav.ticker} className="border-black/5 shadow-sm">
                  <CardContent className="py-4 flex items-center justify-between gap-2">
                    <Link
                      href={`/stock/${fav.ticker}`}
                      className="flex-1 min-w-0 cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      <p className="font-bold text-sm">{fav.ticker}</p>
                      <p className="text-xs text-muted-foreground truncate">{fav.companyName}</p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemove(fav.ticker)}
                      disabled={isRemoving}
                      className="cursor-pointer shrink-0 text-muted-foreground hover:text-destructive hover:bg-transparent transition-colors"
                      aria-label={`حذف ${fav.ticker}`}
                    >
                      {isRemoving
                        ? <Loader2Icon className="size-4 animate-spin" />
                        : <XIcon className="size-4" />
                      }
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}