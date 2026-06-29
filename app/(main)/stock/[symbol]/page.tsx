import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRightIcon,
  BuildingIcon,
  LandmarkIcon,
  DollarSignIcon,
  GlobeIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ExternalLinkIcon,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { getStockPageProfile, getStockQuote, getCompanyNews, getAnalystRecommendations } from '@/server/actions/finnhub.actions'
import { getFavourites } from '@/server/actions/favourites.actions'
import { NewsFeed } from '../../dashboard/components/news-feed'
import { AnalystRecommendations } from '../../favourites/components/analyst-recommendations'
import { StockChart } from './components/stock-chart'
import { StockTechnicalAnalysis } from './components/stock-technical-analysis'
import { FavouriteToggle } from './components/favourite-toggle'

function formatMarketCap(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}t`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}b`
  return `$${Math.round(value)}M`
}

interface StockPageProps {
  params: Promise<{ symbol: string }>
}

export default async function StockPage({ params }: StockPageProps) {
  const { symbol: rawSymbol } = await params
  const symbol = rawSymbol.toUpperCase()

  const profile = await getStockPageProfile(symbol)

  const [quote, articles, favourites, recommendation] = await Promise.all([
    getStockQuote(symbol).catch(() => null),
    getCompanyNews(symbol),
    getFavourites(),
    getAnalystRecommendations(symbol),
  ])

  const isFavourited = favourites.some((f) => f.ticker === symbol)

  const analystItems =
    recommendation
      ? [{
          recommendation,
          profile: {
            symbol: profile.symbol,
            companyName: profile.companyName,
            exchange: profile.exchange,
            logo: profile.logo,
            type: profile.industry,
          },
        }]
      : []

  const isPositive = quote ? quote.change >= 0 : false

  return (
    <div className="animate-fade-in" dir="rtl">
      <div className="px-6 py-6 space-y-8 max-w-7xl mx-auto">

        {/* سربرگ */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <Button variant="ghost" size="sm" className="cursor-pointer -mr-2 text-muted-foreground" asChild>
              <Link href="/dashboard">
                <ArrowRightIcon className="size-4" />
                داشبورد
              </Link>
            </Button>

            <div className="space-y-1.5">
              <div className="flex items-center gap-3 flex-wrap">
                {profile.logo && (
                  <div className="size-10 rounded-lg border border-black/5 bg-white flex items-center justify-center overflow-hidden shrink-0">
                    <Image
                      src={profile.logo}
                      alt={profile.companyName}
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                )}
                <h1 className="text-2xl font-bold text-zinc-800">{profile.companyName}</h1>
                <Badge variant="secondary">{symbol}</Badge>
                {profile.exchange && <Badge variant="outline">{profile.exchange}</Badge>}
              </div>
              {profile.industry && (
                <p className="text-sm text-muted-foreground">{profile.industry}</p>
              )}
            </div>
          </div>

          <div className="shrink-0 pt-8">
            <FavouriteToggle
              symbol={symbol}
              companyName={profile.companyName}
              isFavourited={isFavourited}
            />
          </div>
        </div>

        {/* کارت‌های قیمت */}
        {quote && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="col-span-2 lg:col-span-1 border-black/5 shadow-sm">
              <CardContent className="py-4 space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">قیمت</p>
                <p className="text-3xl font-bold text-zinc-900">${quote.price.toFixed(2)}</p>
                <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                  {isPositive
                    ? <TrendingUpIcon className="size-4" />
                    : <TrendingDownIcon className="size-4" />}
                  <span>{isPositive ? '+' : ''}{quote.change.toFixed(2)}</span>
                  <span>({isPositive ? '+' : ''}{quote.changePercent.toFixed(2)}%)</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm">
              <CardContent className="py-4 space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">افتتاحیه</p>
                <p className="text-xl font-semibold text-zinc-800">${quote.open.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">بسته قبلی ${quote.previousClose.toFixed(2)}</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm">
              <CardContent className="py-4 space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">محدوده روز</p>
                <p className="text-xl font-semibold text-zinc-800">${quote.low.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">سقف ${quote.high.toFixed(2)}</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm">
              <CardContent className="py-4 space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">ارزش بازار</p>
                <p className="text-xl font-semibold text-zinc-800">{formatMarketCap(profile.marketCap)}</p>
                {profile.currency && (
                  <p className="text-xs text-muted-foreground">{profile.currency}</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* گرید اصلی */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

          {/* ستون چپ */}
          <div className="xl:col-span-2 space-y-6">
            <StockChart symbol={symbol} />
            <StockTechnicalAnalysis symbol={symbol} />

            {/* اطلاعات شرکت */}
            <Card className="border-black/5 shadow-sm">
              <CardContent className="py-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">اطلاعات شرکت</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { icon: BuildingIcon, label: 'صنعت', value: profile.industry },
                    { icon: LandmarkIcon, label: 'بورس', value: profile.exchange },
                    { icon: DollarSignIcon, label: 'تاریخ IPO', value: profile.ipo },
                    { icon: GlobeIcon, label: 'کشور', value: profile.country },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <Icon className="size-4 text-muted-foreground shrink-0" />
                      <span className="text-sm text-muted-foreground w-20 shrink-0">{label}</span>
                      <span className="text-sm text-zinc-700 font-medium mr-auto text-left">{value || '—'}</span>
                    </div>
                  ))}
                </div>
                {profile.website && (
                  <>
                    <Separator />
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline cursor-pointer w-fit"
                    >
                      <ExternalLinkIcon className="size-3.5" />
                      {profile.website}
                    </a>
                  </>
                )}
              </CardContent>
            </Card>

            {analystItems.length > 0 && (
              <AnalystRecommendations items={analystItems} />
            )}
          </div>

          {/* ستون راست */}
          <div className="xl:col-span-1">
            <NewsFeed articles={articles} title={`اخبار ${symbol}`} />
          </div>
        </div>
      </div>
    </div>
  )
}
