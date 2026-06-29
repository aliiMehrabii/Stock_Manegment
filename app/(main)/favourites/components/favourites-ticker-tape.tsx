'use client'

import { memo, useRef } from 'react'
import { useTradingViewWidget } from '@/hooks/use-tradingview-widget'

interface FavouritesTickerTapeProps {
  stocks: Array<{ ticker: string; exchange: string }>
}

function normalizeExchange(exchange: string): string {
  return exchange.toUpperCase().split(' ')[0]
}

function FavouritesTickerTapeInner({ stocks }: FavouritesTickerTapeProps) {
  const ref = useRef<HTMLDivElement>(null)

  const symbols = stocks.map(({ ticker, exchange }) => ({
    proName: `${normalizeExchange(exchange)}:${ticker.toUpperCase()}`,
    title: ticker.toUpperCase(),
  }))

  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js', {
    symbols,
    showSymbolLogo: true,
    isTransparent: true,
    displayMode: 'adaptive',
    colorTheme: 'light',
    locale: 'fa',
  })

  return <div ref={ref} className="w-full" />
}

export const FavouritesTickerTape = memo(FavouritesTickerTapeInner)