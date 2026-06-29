import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { AnalystRecommendation, StockProfileFull } from '@/lib/types'

interface RecommendationWithProfile {
  recommendation: AnalystRecommendation
  profile: StockProfileFull
}

interface AnalystRecommendationsProps {
  items: RecommendationWithProfile[]
}

const SEGMENTS = [
  { key: 'strongBuy', label: 'خرید قوی', color: 'bg-emerald-500' },
  { key: 'buy', label: 'خرید', color: 'bg-emerald-300' },
  { key: 'hold', label: 'نگهداری', color: 'bg-amber-400' },
  { key: 'sell', label: 'فروش', color: 'bg-red-300' },
  { key: 'strongSell', label: 'فروش قوی', color: 'bg-red-500' },
] as const

const DOT_COLORS: Record<string, string> = {
  strongBuy: 'bg-emerald-500',
  buy: 'bg-emerald-300',
  hold: 'bg-amber-400',
  sell: 'bg-red-300',
  strongSell: 'bg-red-500',
}

export function AnalystRecommendations({ items }: AnalystRecommendationsProps) {
  if (items.length === 0) return null

  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-zinc-800">توصیه‌های تحلیلگران</h2>
      <div className="space-y-3">
        {items.map(({ recommendation: rec, profile }) => {
          const total = rec.strongBuy + rec.buy + rec.hold + rec.sell + rec.strongSell
          return (
            <Card key={rec.symbol} className="border-black/5 shadow-sm">
              <CardContent className="py-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {profile.logo && (
                      <Image
                        src={profile.logo}
                        alt={profile.companyName}
                        width={28}
                        height={28}
                        className="rounded-md object-contain"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm truncate">{profile.companyName}</span>
                        <Badge variant="secondary" className="text-xs shrink-0">{rec.symbol}</Badge>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{rec.period}</span>
                </div>

                {total > 0 && (
                  <div className="flex w-full h-2 rounded-full overflow-hidden gap-px">
                    {SEGMENTS.map(({ key, color }) => {
                      const count = rec[key]
                      if (count === 0) return null
                      return (
                        <div
                          key={key}
                          className={`${color} h-full`}
                          style={{ width: `${(count / total) * 100}%` }}
                        />
                      )
                    })}
                  </div>
                )}

                <div className="grid grid-cols-5 gap-1">
                  {SEGMENTS.map(({ key, label }) => (
                    <div key={key} className="flex flex-col items-center gap-0.5">
                      <div className={`size-2 rounded-full ${DOT_COLORS[key]}`} />
                      <span className="text-sm font-bold text-zinc-800">{rec[key]}</span>
                      <span className="text-[10px] text-muted-foreground text-center leading-tight">{label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}