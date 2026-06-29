'use client'

import { RefObject, useEffect } from 'react'

interface TradingViewWidgetOptions {
  [key: string]: unknown
}

export function useTradingViewWidget(
  containerRef: RefObject<HTMLDivElement | null>,
  scriptSrc: string,
  options: TradingViewWidgetOptions
) {
  useEffect(() => {
    const container = containerRef.current
    if (!container || container.dataset.loaded) return

    const script = document.createElement('script')
    script.src = scriptSrc
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify(options)
    container.dataset.loaded = 'true'
    container.appendChild(script)

    return () => {
      container.dataset.loaded = ''
      container.innerHTML = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}