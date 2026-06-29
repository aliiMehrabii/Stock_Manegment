import { Separator } from '@/components/ui/separator'
import { getFavourites } from '@/server/actions/favourites.actions'
import { getMarketNews, getStockProfile, getAnalystRecommendations } from '@/server/actions/finnhub.actions'
import { NewsFeed } from '../dashboard/components/news-feed'
import { FavouritesTickerTape } from './components/favourites-ticker-tape'
import { FavouritesManager } from './components/favourites-manager'
import { AnalystRecommendations } from './components/analyst-recommendations'

export default async function FavouritesPage() {
  const favourites = await getFavourites()
  const tickers = favourites.map((f) => f.ticker)

  const [articles, profiles, recommendations] = await Promise.all([
    tickers.length > 0 ? getMarketNews(tickers) : Promise.resolve([]),
    tickers.length > 0 ? Promise.all(tickers.map((t) => getStockProfile(t))) : Promise.resolve([]),
    tickers.length > 0 ? Promise.all(tickers.map((t) => getAnalystRecommendations(t))) : Promise.resolve([]),
  ])

  const tickerTapeStocks = profiles
    .filter((p) => p !== null && p.exchange)
    .map((p) => ({ ticker: p!.symbol, exchange: p!.exchange }))

  const profileMap = new Map(profiles.filter(Boolean).map((p) => [p!.symbol, p!]))

  const analystItems = recommendations
    .filter(Boolean)
    .map((rec) => {
      const profile = profileMap.get(rec!.symbol)
      if (!profile) return null
      return { recommendation: rec!, profile }
    })
    .filter(Boolean) as Array<{ recommendation: NonNullable<typeof recommendations[0]>; profile: NonNullable<typeof profiles[0]> }>

  const showBottomSection = favourites.length > 0

  return (
    <div className="animate-fade-in">
      {tickerTapeStocks.length > 0 && <FavouritesTickerTape stocks={tickerTapeStocks} />}

      <div className="px-6 py-6 space-y-8 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold text-zinc-800">علاقه‌مندی‌ها</h1>
          <p className="text-sm text-muted-foreground mt-1">سهام مورد نظر را جستجو کنید و به علاقه‌مندی‌های خود اضافه کنید.</p>
        </div>

        <FavouritesManager initialFavourites={favourites} />

        {showBottomSection && (
          <>
            <Separator />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <NewsFeed articles={articles} />
              </div>
              <div className="xl:col-span-1">
                <AnalystRecommendations items={analystItems} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}