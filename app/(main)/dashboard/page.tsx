import { getMarketIndices, getMarketNews, getPopularStocksWithQuotes, getStockQuote } from '@/server/actions/finnhub.actions'
import { getFavourites } from '@/server/actions/favourites.actions'
import { POPULAR_SYMBOLS } from '@/lib/constants'
import { TickerTape } from './components/ticker-tape'
import { MarketIndices } from './components/market-indices'
import { FavouritesSection } from './components/favourites-section'
import { DiscoverSection } from './components/discover-section'
import { NewsFeed } from './components/news-feed'

export default async function DashboardPage() {
  const [indices, favourites, popular] = await Promise.all([
    getMarketIndices(),
    getFavourites(),
    getPopularStocksWithQuotes(),
  ])

  const favouriteTickers = new Set(favourites.map((f) => f.ticker))

  const favouritesWithQuotes = await Promise.all(
    favourites.map(async (fav) => {
      try {
        const quote = await getStockQuote(fav.ticker)
        return { ...fav, quote }
      } catch {
        return { ...fav, quote: null }
      }
    })
  )

  const discoverStocks = popular
    .filter((s) => !favouriteTickers.has(s.symbol))
    .slice(0, 8)

  const newsSymbols = favourites.length > 0 ? favourites.map((f) => f.ticker) : undefined
  const articles = await getMarketNews(newsSymbols)

  return (
    <div className="animate-fade-in">
      <TickerTape />

      <div className="px-6 py-6 space-y-8 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-zinc-800">داشبورد</h1>

        <MarketIndices indices={indices} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <FavouritesSection favourites={favouritesWithQuotes} />
            <DiscoverSection
              stocks={discoverStocks}
              favouriteTickers={Array.from(favouriteTickers)}
            />
          </div>

          <div className="xl:col-span-1">
            <NewsFeed articles={articles} />
          </div>
        </div>
      </div>
    </div>
  )
}