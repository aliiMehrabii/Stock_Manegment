'use client'

import { memo, useRef } from 'react'
import { useTradingViewWidget } from '@/hooks/use-tradingview-widget'

function TickerTapeInner() {
  const ref = useRef<HTMLDivElement>(null)
  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js', {
    symbols: [
      { proName: 'FOREXCOM:SPXUSD', title: 'S&P 500' },
      { proName: 'FOREXCOM:NSXUSD', title: 'Nasdaq 100' },
      { proName: 'FOREXCOM:DJI', title: 'Dow Jones' },
      { proName: 'NASDAQ:AAPL', title: 'Apple' },
      { proName: 'NASDAQ:NVDA', title: 'NVIDIA' },
      { proName: 'NASDAQ:TSLA', title: 'Tesla' },
      { proName: 'NASDAQ:MSFT', title: 'Microsoft' },
      { proName: 'NASDAQ:AMZN', title: 'Amazon' },
      { proName: 'NASDAQ:META', title: 'Meta' },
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

export const TickerTape = memo(TickerTapeInner)