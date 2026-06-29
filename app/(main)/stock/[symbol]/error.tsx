'use client'

import { TriangleAlertIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorProps {
  error: Error
  reset: () => void
}

export default function StockError({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 px-6 text-center" dir="rtl">
      <TriangleAlertIcon className="size-10 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-lg font-semibold text-zinc-800">
          {error.message || 'سهم پیدا نشد'}
        </p>
        <p className="text-sm text-muted-foreground">
          امکان بارگذاری اطلاعات این نماد وجود ندارد. ممکن است نامعتبر یا در دسترس نباشد.
        </p>
      </div>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        تلاش مجدد
      </Button>
    </div>
  )
}
