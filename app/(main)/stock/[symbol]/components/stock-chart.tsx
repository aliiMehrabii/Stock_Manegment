'use client'

import { memo, useRef } from 'react'
import { useTradingViewWidget } from '@/hooks/use-tradingview-widget'

interface StockChartProps {
  symbol: string
}

function StockChartInner({ symbol }: StockChartProps) {
  const ref = useRef<HTMLDivElement>(null)

  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js', {
    symbol,
    interval: 'D',
    timezone: 'UTC',
    theme: 'light',
    style: '1',
    locale: 'fa',
    backgroundColor: 'rgba(0,0,0,0)',
    gridColor: 'rgba(0,0,0,0.04)',
    allow_symbol_change: false,
    save_image: false,
    calendar: false,
    width: '100%',
    height: 520,
  })

  return (
    <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden">
      <div ref={ref} style={{ height: 520 }} />
    </div>
  )
}

export const StockChart = memo(StockChartInner)
