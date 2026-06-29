'use server'

import { POPULAR_SYMBOLS, MARKET_INDICES } from '@/lib/constants'
import type { StockQuote, MarketIndex, NewsArticle, SearchResult, AnalystRecommendation, StockProfileFull, StockPageProfile } from '@/lib/types'

const BASE_URL = 'https://finnhub.io/api/v1'

function apiKey() {
  return process.env.FINNHUB_API_KEY!
}

async function finnhubFetch<T>(path: string, revalidate: number): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}&token=${apiKey()}`, {
    next: { revalidate },
  })
  if (!res.ok) throw new Error(`Finnhub request failed: ${res.status}`)
  return res.json() as Promise<T>
}

export async function getStockQuote(symbol: string): Promise<StockQuote> {
  try {
    const s = symbol.toUpperCase()
    const data = await finnhubFetch<{
      c: number; d: number; dp: number; o: number; pc: number; h: number; l: number
    }>(`/quote?symbol=${s}`, 60)

    return {
      symbol: s,
      price: data.c,
      change: data.d,
      changePercent: data.dp,
      open: data.o,
      previousClose: data.pc,
      high: data.h,
      low: data.l,
    }
  } catch (error) {
    console.error(`[getStockQuote] ${symbol}:`, error)
    throw new Error('Unable to load stock quote. Please try again.')
  }
}

export async function getMarketIndices(): Promise<MarketIndex[]> {
  try {
    const results = await Promise.all(
      MARKET_INDICES.map(async (index) => ({
        name: index.name,
        symbol: index.symbol,
        quote: await getStockQuote(index.symbol),
      }))
    )
    return results
  } catch (error) {
    console.error('[getMarketIndices]:', error)
    throw new Error('Unable to load market indices. Please try again.')
  }
}

export async function getMarketNews(symbols?: string[]): Promise<NewsArticle[]> {
  try {
    const today = new Date()
    const from = new Date(today)
    from.setDate(from.getDate() - 7)
    const fromStr = from.toISOString().split('T')[0]
    const toStr = today.toISOString().split('T')[0]

    if (symbols && symbols.length > 0) {
      const perSymbol = Math.ceil(6 / symbols.length)
      const allArticles = await Promise.all(
        symbols.map(async (sym) => {
          try {
            const data = await finnhubFetch<NewsArticle[]>(
              `/company-news?symbol=${sym.toUpperCase()}&from=${fromStr}&to=${toStr}`,
              300
            )
            return data.slice(0, perSymbol).map((a) => ({ ...a, ticker: sym.toUpperCase() }))
          } catch {
            return []
          }
        })
      )

      const interleaved: NewsArticle[] = []
      const cols = allArticles.filter((arr) => arr.length > 0)
      let i = 0
      while (interleaved.length < 6 && cols.some((c) => i < c.length)) {
        for (const col of cols) {
          if (i < col.length && interleaved.length < 6) interleaved.push(col[i])
        }
        i++
      }

      if (interleaved.length > 0) return interleaved
    }

    const data = await finnhubFetch<NewsArticle[]>(`/news?category=general`, 300)
    return data.slice(0, 6)
  } catch (error) {
    console.error('[getMarketNews]:', error)
    throw new Error('Unable to load market news. Please try again.')
  }
}

export async function searchStocks(query: string): Promise<SearchResult[]> {
  try {
    if (!query.trim()) {
      const profiles = await Promise.all(
        POPULAR_SYMBOLS.slice(0, 8).map(async (sym) => {
          try {
            const data = await finnhubFetch<{ name: string; exchange: string; type: string }>(
              `/stock/profile2?symbol=${sym}`,
              3600
            )
            return { symbol: sym, companyName: data.name, exchange: data.exchange, type: data.type }
          } catch {
            return null
          }
        })
      )
      return profiles.filter(Boolean) as SearchResult[]
    }

    const data = await finnhubFetch<{ result: Array<{ symbol: string; description: string; primaryExchange: string; type: string }> }>(
      `/search?q=${encodeURIComponent(query)}`,
      300
    )

    return (data.result ?? []).slice(0, 10).map((r) => ({
      symbol: r.symbol.toUpperCase(),
      companyName: r.description,
      exchange: r.primaryExchange,
      type: r.type,
    }))
  } catch (error) {
    console.error('[searchStocks]:', error)
    throw new Error('Unable to search stocks. Please try again.')
  }
}

export async function getPopularStocksWithQuotes(): Promise<Array<{ symbol: string; companyName: string; quote: StockQuote }>> {
  try {
    const profiles = await Promise.all(
      POPULAR_SYMBOLS.map(async (sym) => {
        try {
          const [profile, quote] = await Promise.all([
            finnhubFetch<{ name: string }>(`/stock/profile2?symbol=${sym}`, 3600),
            getStockQuote(sym),
          ])
          return { symbol: sym, companyName: profile.name || sym, quote }
        } catch {
          return null
        }
      })
    )
    return profiles.filter(Boolean) as Array<{ symbol: string; companyName: string; quote: StockQuote }>
  } catch (error) {
    console.error('[getPopularStocksWithQuotes]:', error)
    throw new Error('Unable to load popular stocks. Please try again.')
  }
}

export async function getStockProfile(symbol: string): Promise<StockProfileFull | null> {
  try {
    const s = symbol.toUpperCase()
    const data = await finnhubFetch<{ name: string; exchange: string; logo: string; finnhubIndustry: string }>(
      `/stock/profile2?symbol=${s}`,
      3600
    )
    return {
      symbol: s,
      companyName: data.name,
      exchange: data.exchange,
      logo: data.logo,
      type: data.finnhubIndustry,
    }
  } catch (error) {
    console.error(`[getStockProfile] ${symbol}:`, error)
    return null
  }
}

export async function getStockPageProfile(symbol: string): Promise<StockPageProfile> {
  const s = symbol.toUpperCase()
  let res: Response
  try {
    res = await fetch(`${BASE_URL}/stock/profile2?symbol=${s}&token=${apiKey()}`, {
      next: { revalidate: 3600 },
    })
  } catch (error) {
    console.error(`[getStockPageProfile] ${symbol}:`, error)
    throw new Error('Failed to load stock data. Please try again.')
  }

  if (res.status === 403) throw new Error('This stock is not available on your current plan.')
  if (!res.ok) throw new Error('Failed to load stock data. Please try again.')

  const data = await res.json() as {
    name: string; exchange: string; logo: string; finnhubIndustry: string;
    ipo: string; country: string; weburl: string; marketCapitalization: number; currency: string
  }

  if (!data.name) throw new Error('Stock not found.')

  return {
    symbol: s,
    companyName: data.name,
    exchange: data.exchange ?? '',
    logo: data.logo ?? '',
    industry: data.finnhubIndustry ?? '',
    ipo: data.ipo ?? '',
    country: data.country ?? '',
    website: data.weburl ?? '',
    marketCap: data.marketCapitalization ?? 0,
    currency: data.currency ?? '',
  }
}

export async function getCompanyNews(symbol: string): Promise<NewsArticle[]> {
  try {
    const s = symbol.toUpperCase()
    const today = new Date()
    const from = new Date(today)
    from.setDate(from.getDate() - 14)
    const fromStr = from.toISOString().split('T')[0]
    const toStr = today.toISOString().split('T')[0]

    const data = await finnhubFetch<NewsArticle[]>(
      `/company-news?symbol=${s}&from=${fromStr}&to=${toStr}`,
      300
    )
    return data.slice(0, 8).map((a) => ({ ...a, ticker: s }))
  } catch (error) {
    console.error(`[getCompanyNews] ${symbol}:`, error)
    return []
  }
}

export async function getAnalystRecommendations(symbol: string): Promise<AnalystRecommendation | null> {
  try {
    const s = symbol.toUpperCase()
    const data = await finnhubFetch<Array<{
      period: string; strongBuy: number; buy: number; hold: number; sell: number; strongSell: number
    }>>(`/stock/recommendation?symbol=${s}`, 3600)

    if (!data || data.length === 0) return null
    const latest = data[0]
    return {
      symbol: s,
      period: latest.period,
      strongBuy: latest.strongBuy,
      buy: latest.buy,
      hold: latest.hold,
      sell: latest.sell,
      strongSell: latest.strongSell,
    }
  } catch (error) {
    console.error(`[getAnalystRecommendations] ${symbol}:`, error)
    return null
  }
}