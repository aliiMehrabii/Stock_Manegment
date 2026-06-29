'use client'

import { memo, useRef } from 'react'
import Image from 'next/image'
import { useTradingViewWidget } from '@/hooks/use-tradingview-widget'

function TickerTape() {
  const ref = useRef<HTMLDivElement>(null)
  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js', {
    symbols: [
      { proName: 'FOREXCOM:SPXUSD', title: 'S&P 500' },
      { proName: 'FOREXCOM:NSXUSD', title: 'Nasdaq 100' },
      { proName: 'FOREXCOM:DJI', title: 'Dow Jones' },
      { proName: 'NASDAQ:AAPL', title: 'Apple' },
      { proName: 'NASDAQ:NVDA', title: 'NVIDIA' },
      { proName: 'NASDAQ:TSLA', title: 'Tesla' },
      { proName: 'BITSTAMP:BTCUSD', title: 'Bitcoin' },
    ],
    showSymbolLogo: true,
    isTransparent: true,
    displayMode: 'adaptive',
    colorTheme: 'light',
    locale: 'fa',
  })
  return <div ref={ref} className="w-full" />
}

function MarketOverviewWidget() {
  const ref = useRef<HTMLDivElement>(null)
  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js', {
    symbols: [
      ['S&P 500', 'FOREXCOM:SPXUSD|1D'],
      ['Nasdaq 100', 'FOREXCOM:NSXUSD|1D'],
      ['Dow Jones', 'FOREXCOM:DJI|1D'],
    ],
    chartOnly: false,
    width: '100%',
    height: 400,
    locale: 'fa',
    colorTheme: 'light',
    autosize: false,
    showVolume: false,
    showMA: false,
    hideDateRanges: false,
    hideMarketStatus: false,
    hideSymbolLogo: false,
    scalePosition: 'right',
    scaleMode: 'Normal',
    fontFamily: '-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif',
    fontSize: '10',
    noTimeScale: false,
    valuesTracking: '1',
    changeMode: 'price-and-percent',
    chartType: 'area',
    lineType: 0,
    dateRanges: ['1d|1', '1m|30', '3m|60', '12m|1D', '60m|1W', 'all|1M'],
    lineWidth: 2,
    lineStyle: 0,
    gridLineColor: 'rgba(240, 243, 250, 0)',
    backgroundColor: 'rgba(255, 255, 255, 1)',
  })
  return <div ref={ref} className="w-full" style={{ height: 400 }} />
}

function HeatmapWidget() {
  const ref = useRef<HTMLDivElement>(null)
  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js', {
    exchanges: [],
    dataSource: 'SPX500',
    grouping: 'sector',
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    locale: 'fa',
    symbolUrl: '',
    colorTheme: 'light',
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: 400,
  })
  return <div ref={ref} className="w-full" style={{ height: 400 }} />
}

function BrandingPanelInner() {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <div className="shrink-0 w-full">
        <TickerTape />
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10">
        <div className="space-y-4">
          <Image src="/assets/logo.svg" alt="بورسیار" width={64} height={64} />
          <h1 className="text-4xl font-bold text-zinc-800 leading-tight">
            بازار شما،<br />همه در یک جا.
          </h1>
          <p className="text-zinc-500 text-base leading-relaxed">
            قیمت‌های لحظه‌ای، نمودارهای حرفه‌ای و اخبار روز بازار — همه آنچه برای پیشرو بودن نیاز دارید.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">نمای کلی بازار</p>
          <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden bg-white">
            <MarketOverviewWidget />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">نقشه حرارتی S&P 500</p>
          <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden bg-white">
            <HeatmapWidget />
          </div>
        </div>
      </div>
    </div>
  )
}

export const BrandingPanel = memo(BrandingPanelInner)