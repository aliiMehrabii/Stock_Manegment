import { ExternalLinkIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { NewsArticle } from '@/lib/types'

interface NewsFeedProps {
  articles: NewsArticle[]
  title?: string
}

function timeAgo(unix: number): string {
  const diff = Math.floor((Date.now() / 1000) - unix)
  if (diff < 3600) return `${Math.floor(diff / 60)} دقیقه پیش`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ساعت پیش`
  return `${Math.floor(diff / 86400)} روز پیش`
}

export function NewsFeed({ articles, title = 'اخبار بازار' }: NewsFeedProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-zinc-800">{title}</h2>
      <div className="space-y-3">
        {articles.map((article, i) => (
          <a
            key={`${article.id}-${i}`}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block cursor-pointer"
          >
            <Card className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="py-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-zinc-800 line-clamp-2 leading-snug">
                    {article.headline}
                  </p>
                  <ExternalLinkIcon className="size-3.5 text-muted-foreground shrink-0 mt-0.5" />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {article.ticker && (
                    <Badge variant="secondary" className="text-xs">{article.ticker}</Badge>
                  )}
                  <span className="text-xs text-muted-foreground">{article.source}</span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">{timeAgo(article.datetime)}</span>
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}