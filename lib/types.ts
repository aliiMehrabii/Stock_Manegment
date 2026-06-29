export interface StockQuote {
  symbol: string
  price: number
  change: number
  changePercent: number
  open: number
  previousClose: number
  high: number
  low: number
}

export interface MarketIndex {
  name: string
  symbol: string
  quote: StockQuote
}

export interface NewsArticle {
  id: number
  headline: string
  source: string
  url: string
  datetime: number
  ticker?: string
}

export interface SearchResult {
  symbol: string
  companyName: string
  exchange: string
  type: string
}

export interface StockProfile {
  symbol: string
  companyName: string
  exchange: string
  type: string
}

export interface AnalystRecommendation {
  symbol: string
  period: string
  strongBuy: number
  buy: number
  hold: number
  sell: number
  strongSell: number
}

export interface StockProfileFull {
  symbol: string
  companyName: string
  exchange: string
  logo: string
  type: string
}

export interface StockPageProfile {
  symbol: string
  companyName: string
  exchange: string
  logo: string
  industry: string
  ipo: string
  country: string
  website: string
  marketCap: number
  currency: string
}

export interface Favourite {
  id: string
  userId: string
  ticker: string
  companyName: string
  createdAt: Date
}