'use client'

import { memo, useRef } from 'react'
import { useTradingViewWidget } from '@/hooks/use-tradingview-widget'

interface StockTechnicalAnalysisProps {
  symbol: string
}

function StockTechnicalAnalysisInner({ symbol }: StockTechnicalAnalysisProps) {
  const ref = useRef<HTMLDivElement>(null)

  useTradingViewWidget(ref, 'https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js', {
    symbol,
    interval: '1D',
    theme: 'light',
    isTransparent: true,
    showIntervalTabs: true,
    locale: 'fa',
    width: '100%',
    height: 425,
  })

  return (
    <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden">
      <div ref={ref} style={{ height: 425 }} />
    </div>
  )
}

export const StockTechnicalAnalysis = memo(StockTechnicalAnalysisInner)